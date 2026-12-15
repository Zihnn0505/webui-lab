import "dotenv/config";

import { randomBytes, randomUUID, scrypt as nodeScrypt } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import session from "express-session";
import { promisify } from "node:util";
import { registerApiRoutes } from "./routes/api.js";
import { createJsonArrayStore } from "./lib/json-array-store.js";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));
const dataDirectory = path.join(projectDirectory, "data");
const usersFile = path.join(dataDirectory, "users.json");
const groupBuysFile = path.join(dataDirectory, "group-buys.json");
const ordersFile = path.join(dataDirectory, "orders.json");
const configFile = path.join(projectDirectory, "config", "config.json");
const groupBuyImagesDirectory = path.join(dataDirectory, "group-buy-images");
const sessionSecret = process.env.SESSION_SECRET ?? "";
const sessionCookieSecure = process.env.NODE_ENV === "production";
const port = Number.parseInt(process.env.PORT ?? "7777", 10);
const passwordLength = 64;
const scrypt = promisify(nodeScrypt);

if (sessionSecret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters. Copy .env.example to .env and set a secure secret.");
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}

const app = express();
const { read: readUsers, update: updateUsers } = createJsonArrayStore(usersFile, "data/users.json");
const { read: readGroupBuys, update: updateGroupBuys } = createJsonArrayStore(groupBuysFile, "data/group-buys.json");
const { read: readOrders, update: updateOrders } = createJsonArrayStore(ordersFile, "data/orders.json");
const dummyPasswordSalt = randomBytes(16).toString("hex");
const dummyPasswordHash = await scrypt("not-a-real-password", dummyPasswordSalt, passwordLength);
let sellerAccessEmails;

app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));
app.use(session({
    name: "webui.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: sessionCookieSecure,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

function publicUser(user) {
    const { id, email, name, role, sellerStatus } = user;
    return { id, email, name, role, sellerStatus, isSeller: isSellerAllowed(user) };
}

function normalizeEmail(value) {
    if (typeof value !== "string") {
        return null;
    }

    const email = value.trim().toLowerCase();
    const match = /^([a-z0-9.!#$%&'*+/=?^_`{|}~-]+)@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)$/.exec(email);
    if (!match || email.length > 254 || match[1].length > 64) {
        return null;
    }

    let emailKey = email;
    if (match[2] === "gmail.com") {
        const canonicalLocalPart = match[1].split("+", 1)[0].replaceAll(".", "");
        if (!canonicalLocalPart) {
            return null;
        }
        emailKey = `${canonicalLocalPart}@gmail.com`;
    }

    return { email, emailKey };
}

async function loadSellerAccessConfig() {
    const config = JSON.parse(await fs.readFile(configFile, "utf8"));
    if (!config || typeof config !== "object" || !Array.isArray(config.sellerAccess?.allowedEmails)) {
        throw new Error("config/config.json must define sellerAccess.allowedEmails as an array.");
    }

    return new Set(config.sellerAccess.allowedEmails.map(email => {
        const normalized = normalizeEmail(email);
        if (!normalized) {
            throw new Error(`Invalid seller access email in config/config.json: ${email}`);
        }
        return normalized.emailKey;
    }));
}

function isSellerAllowed(user) {
    const normalized = normalizeEmail(user.email);
    return Boolean(normalized && sellerAccessEmails.has(normalized.emailKey));
}

sellerAccessEmails = await loadSellerAccessConfig();

function normalizeUsername(value) {
    if (typeof value !== "string") {
        return null;
    }

    const username = value.trim();
    if (!/^[\p{L}\p{N}_.-]{2,30}$/u.test(username)) {
        return null;
    }

    return { username, usernameKey: username.toLowerCase() };
}

function googleUsername(users, email) {
    let base = email.split("@", 1)[0].replace(/[^\p{L}\p{N}_.-]/gu, "_").slice(0, 30) || "google";
    if (base.length < 2) {
        base = `${base}_`;
    }

    for (let suffix = 1; ; suffix += 1) {
        const suffixText = suffix === 1 ? "" : `-${suffix}`;
        const username = `${base.slice(0, 30 - suffixText.length)}${suffixText}`;
        const normalized = normalizeUsername(username);
        if (!users.some(user => (user.usernameKey ?? user.name?.trim().toLowerCase()) === normalized.usernameKey)) {
            return normalized;
        }
    }
}

function validatePassword(value) {
    return typeof value === "string" && value.length >= 8 && value.length <= 128;
}

function passwordError() {
    return Object.assign(new Error("密碼長度需為 8 到 128 個字元。"), { status: 400 });
}

function invalidEmailError() {
    return Object.assign(new Error("請輸入有效的電子郵件信箱。"), { status: 400 });
}

function invalidLoginIdentifierError() {
    return Object.assign(new Error("請輸入有效的電子郵件信箱或使用者名稱。"), { status: 400 });
}

async function startSession(req, user) {
    await regenerateSession(req);
    req.session.userId = user.id;
    await saveSession(req);
}

function groupBuyStatus(groupBuy) {
    const remainingQuantity = groupBuy.inventory - groupBuy.paidQuantity - groupBuy.reservedQuantity;
    if (remainingQuantity <= 0) {
        return "full";
    }
    if (groupBuy.paidQuantity >= groupBuy.minimumQuantity) {
        return "done";
    }

    const deadline = new Date(groupBuy.deadline).getTime();
    if (deadline <= Date.now()) {
        return "ended";
    }
    if (deadline - Date.now() <= 24 * 60 * 60 * 1000) {
        return "soon";
    }
    return "open";
}

function groupBuyWithComputedFields(groupBuy) {
    return {
        ...groupBuy,
        remainingQuantity: groupBuy.inventory - groupBuy.paidQuantity - groupBuy.reservedQuantity,
        status: groupBuyStatus(groupBuy)
    };
}

function orderWithCurrentStatus(order, groupBuys) {
    const groupBuysById = new Map(groupBuys.map(groupBuy => [groupBuy.id, groupBuy]));
    const items = order.items.map(item => {
        const groupBuy = groupBuysById.get(item.groupBuyId);
        const paid = Number(groupBuy?.paidQuantity ?? item.groupBuy?.paid ?? 0);
        const minimum = Number(groupBuy?.minimumQuantity ?? item.groupBuy?.minimum ?? 0);
        return {
            ...item,
            sellerId: groupBuy?.sellerId ?? item.sellerId,
            status: item.shippedAt ? "shipped" : paid >= minimum ? "preparing" : "waiting",
            groupBuy: {
                id: item.groupBuyId,
                paid,
                minimum,
                deadline: groupBuy?.deadline ?? item.groupBuy?.deadline ?? ""
            }
        };
    });
    const groupGoalReached = items.every(item => item.groupBuy.paid >= item.groupBuy.minimum);
    const allItemsShipped = items.every(item => item.shippedAt);
    const status = order.completedAt
        ? "done"
        : !groupGoalReached
            ? "waiting"
            : allItemsShipped
                ? "shipped"
                : "preparing";
    const firstUnmetGroup = items.find(item => item.groupBuy.paid < item.groupBuy.minimum);
    const progressItem = firstUnmetGroup ?? items[0];
    const latestShipment = items
        .map(item => item.shippedAt)
        .filter(Boolean)
        .sort()
        .at(-1);

    return {
        ...order,
        items,
        status,
        groupBuy: progressItem?.groupBuy ?? null,
        shipment: allItemsShipped ? { shippedAt: latestShipment } : null,
        timeline: [
            { label: "建立訂單", complete: true, at: order.createdAt },
            { label: "示範付款完成", complete: true, at: order.createdAt },
            { label: "達成成團門檻", complete: groupGoalReached, at: order.groupReachedAt ?? "" },
            { label: "賣家備貨", complete: groupGoalReached, at: order.preparingAt ?? "" },
            { label: "出貨", complete: allItemsShipped, at: allItemsShipped ? latestShipment : "" },
            { label: "完成", complete: Boolean(order.completedAt), at: order.completedAt ?? "" }
        ]
    };
}

async function validateGroupBuy(body, user) {
    const invalid = message => {
        throw Object.assign(new Error(message), { status: 400 });
    };
    const parseNumber = value => {
        if (typeof value !== "number" && (typeof value !== "string" || value.trim() === "")) {
            return NaN;
        }
        return Number(value);
    };
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    if (title.length < 1 || title.length > 100) {
        invalid("商品名稱為必填，最多 100 個字元。");
    }

    const categories = ["食品飲料", "生活用品", "服飾配件", "3C家電", "美妝保養", "其他"];
    if (!categories.includes(body.category)) {
        invalid("請選擇有效的商品分類。");
    }

    const variants = body.variants;
    if (!Array.isArray(variants) || variants.length < 1 || variants.length > 20) {
        invalid("至少新增一種規格，最多 20 種。");
    }

    const normalizedVariants = [];
    const variantNames = new Set();
    for (const variant of variants) {
        const name = typeof variant?.name === "string" ? variant.name.trim() : "";
        const price = parseNumber(variant?.price);
        const stock = parseNumber(variant?.stock);
        if (!name || name.length > 50 || /[\u0000-\u001F\u007F]/.test(name)) {
            invalid("規格名稱為必填，最多 50 個字元。");
        }
        const nameKey = name.toLocaleLowerCase("zh-Hant-TW");
        if (variantNames.has(nameKey)) {
            invalid("同一個商品的規格名稱不能重複。");
        }
        variantNames.add(nameKey);

        if (!Number.isFinite(price) || price <= 0 || price > 100000000) {
            invalid("單價必須大於 0。");
        }
        if (!Number.isSafeInteger(stock) || stock <= 0) {
            invalid("每種規格的庫存數量必須是正整數。");
        }
        normalizedVariants.push({ name, price, stock, soldQuantity: 0 });
    }

    const inventory = normalizedVariants.reduce((total, variant) => total + variant.stock, 0);
    if (!Number.isSafeInteger(inventory)) {
        invalid("庫存合計超出可接受範圍。");
    }
    if (normalizedVariants.some(variant => variant.price !== normalizedVariants[0].price)) {
        invalid("同一商品的各規格必須使用相同單價。");
    }
    const minimumQuantity = parseNumber(body.minimumQuantity);
    if (!Number.isSafeInteger(minimumQuantity) || minimumQuantity <= 0) {
        invalid("成團最低數量必須是正整數。");
    }
    if (minimumQuantity > inventory) {
        invalid("成團最低數量不能大於庫存合計。");
    }

    const deadline = typeof body.deadline === "string" ? new Date(body.deadline) : new Date(NaN);
    if (Number.isNaN(deadline.getTime()) || deadline.getTime() <= Date.now()) {
        invalid("截止時間必須晚於現在。");
    }

    const images = body.images;
    if (!Array.isArray(images) || images.length < 1 || images.length > 5) {
        invalid("商品圖片至少 1 張，最多 5 張。");
    }
    for (const image of images) {
        if (typeof image !== "string" || image.length > 2048) {
            invalid("商品圖片連結格式不正確。");
        }

        if (image.startsWith("api/group-buys/images/")) {
            const imageName = image.slice("api/group-buys/images/".length);
            const ownedImagePattern = new RegExp(`^${user.id}-[0-9a-f-]{36}\\.(jpg|png|webp)$`, "i");
            if (!ownedImagePattern.test(imageName)) {
                invalid("上傳的商品圖片無效。");
            }
            try {
                await fs.access(path.join(groupBuyImagesDirectory, imageName));
            } catch (error) {
                if (error.code === "ENOENT") {
                    invalid("上傳的商品圖片不存在，請重新上傳。");
                }
                throw error;
            }
        } else {
            let imageUrl;
            try {
                imageUrl = new URL(image);
            } catch {
                invalid("請輸入有效的商品圖片連結。");
            }
            if (!["http:", "https:"].includes(imageUrl.protocol)) {
                invalid("商品圖片連結必須使用 HTTP 或 HTTPS。");
            }
        }
    }

    if (body.description !== undefined && body.description !== null && typeof body.description !== "string") {
        invalid("商品描述格式不正確。");
    }
    const description = typeof body.description === "string" ? body.description.trim() : "";
    if (description.length > 2000) {
        invalid("商品描述最多 2000 個字元。");
    }

    const estimatedShipDate = body.estimatedShipDate === undefined || body.estimatedShipDate === null || body.estimatedShipDate === ""
        ? null
        : body.estimatedShipDate;
    if (estimatedShipDate) {
        const parsedShipDate = new Date(estimatedShipDate);
        if (
            typeof estimatedShipDate !== "string"
            || !/^\d{4}-\d{2}-\d{2}$/.test(estimatedShipDate)
            || Number.isNaN(parsedShipDate.getTime())
            || parsedShipDate.toISOString().slice(0, 10) !== estimatedShipDate
        ) {
            invalid("預計出貨日期格式不正確。");
        }
    }

    let limitPerBuyer = null;
    if (body.limitPerBuyer !== "" && body.limitPerBuyer !== null && body.limitPerBuyer !== undefined) {
        limitPerBuyer = parseNumber(body.limitPerBuyer);
        if (!Number.isSafeInteger(limitPerBuyer) || limitPerBuyer <= 0) {
            invalid("限購數量必須是正整數。");
        }
    }

    let shippingFee = null;
    if (body.shippingFee !== "" && body.shippingFee !== null && body.shippingFee !== undefined) {
        shippingFee = parseNumber(body.shippingFee);
        if (!Number.isFinite(shippingFee) || shippingFee < 0 || shippingFee > 100000000) {
            invalid("運費必須是大於或等於 0 的金額。");
        }
    }

    const shippingMethods = ["home-delivery", "convenience-store", "pickup"];
    const shippingMethod = body.shippingMethod === undefined || body.shippingMethod === null || body.shippingMethod === ""
        ? null
        : body.shippingMethod;
    if (shippingMethod !== null && typeof shippingMethod !== "string") {
        invalid("請選擇有效的配送方式。");
    }
    if (shippingMethod && !shippingMethods.includes(shippingMethod)) {
        invalid("請選擇有效的配送方式。");
    }

    return {
        title,
        category: body.category,
        description,
        images,
        variants: normalizedVariants,
        inventory,
        minimumQuantity,
        deadline: deadline.toISOString(),
        estimatedShipDate,
        limitPerBuyer,
        shippingFee,
        shippingMethod,
        sellerId: user.id
    };
}

async function getRequestUser(req) {
    if (!req.session.userId) {
        return null;
    }
    return findUserById(req.session.userId);
}

async function requireSellerAccess(req, res, next) {
    const user = await getRequestUser(req);
    if (!user) {
        return res.status(401).json({ error: "請先登入再管理賣家中心。" });
    }
    if (!isSellerAllowed(user)) {
        return res.status(403).json({ error: "此帳號沒有賣家中心權限。" });
    }

    req.sellerUser = user;
    return next();
}

function findUserById(id) {
    return readUsers().then(users => users.find(user => user.id === id) ?? null);
}

function saveSession(req) {
    return new Promise((resolve, reject) => {
        req.session.save(error => {
            if (error) {
                reject(error);
                return;
            }

            resolve();
        });
    });
}

function regenerateSession(req) {
    return new Promise((resolve, reject) => {
        req.session.regenerate(error => {
            if (error) {
                reject(error);
                return;
            }

            resolve();
        });
    });
}

function destroySession(req) {
    return new Promise((resolve, reject) => {
        req.session.destroy(error => {
            if (error) {
                reject(error);
                return;
            }

            resolve();
        });
    });
}

function redirectToGoogleAppPage(res, hasAuthError = false) {
    const redirectUri = process.env.GOOGLE_REDIRECT_URI;
    const callbackPath = "/api/auth/google/callback";
    let appBasePath = "";

    if (redirectUri) {
        const redirectPath = new URL(redirectUri).pathname;
        if (!redirectPath.endsWith(callbackPath)) {
            throw new Error(`GOOGLE_REDIRECT_URI path must end with ${callbackPath}.`);
        }
        appBasePath = redirectPath.slice(0, -callbackPath.length).replace(/\/$/, "");
    }

    return res.redirect(`${appBasePath}/${hasAuthError ? "?authError=google" : ""}`);
}

registerApiRoutes(app, {
    destroySession,
    dummyPasswordHash,
    dummyPasswordSalt,
    findUserById,
    getRequestUser,
    groupBuyImagesDirectory,
    groupBuyStatus,
    groupBuyWithComputedFields,
    invalidEmailError,
    invalidLoginIdentifierError,
    isSellerAllowed,
    normalizeEmail,
    normalizeUsername,
    orderWithCurrentStatus,
    passwordError,
    passwordLength,
    projectDirectory,
    publicUser,
    readGroupBuys,
    readOrders,
    readUsers,
    redirectToGoogleAppPage,
    requireSellerAccess,
    saveSession,
    scrypt,
    sessionCookieSecure,
    startSession,
    updateGroupBuys,
    updateOrders,
    updateUsers,
    validateGroupBuy,
    validatePassword
});

app.use("/css", express.static(path.join(projectDirectory, "css")));
app.use("/js", express.static(path.join(projectDirectory, "js"), {
    setHeaders(response, filePath) {
        if (path.basename(filePath) === "service-worker.js") {
            response.setHeader("Service-Worker-Allowed", "/");
        }
    }
}));
app.use("/images", express.static(path.join(projectDirectory, "images")));
app.use(express.static(path.join(projectDirectory, "html")));

app.use((req, res) => {
    res.status(404).json({ error: "找不到此頁面或 API。" });
});

app.use((error, _req, res, next) => {
    console.error("Request failed:", error);

    if (res.headersSent) {
        return next(error);
    }

    const status = Number.isInteger(error.status) ? error.status : 500;
    const message = status >= 400 && status < 500 ? error.message : "伺服器發生錯誤，請稍後再試。";
    return res.status(status).json({ error: message });
});

app.listen(port, () => {
    console.log(`WebUI Lab is running at http://localhost:${port}`);
});
