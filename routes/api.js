import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import express from "express";

export function registerApiRoutes(app, dependencies) {
    const {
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
    } = dependencies;

    app.get("/api/auth/me", async (req, res) => {
        res.set("Cache-Control", "no-store");

        if (!req.session.userId) {
            return res.json({ user: null });
        }

        const user = await findUserById(req.session.userId);
        if (!user) {
            await destroySession(req);
            res.clearCookie("webui.sid", { httpOnly: true, sameSite: "lax", secure: sessionCookieSecure });
            return res.json({ user: null });
        }

        return res.json({ user: publicUser(user) });
    });

    app.patch("/api/auth/profile", async (req, res) => {
        const username = normalizeUsername(req.body?.name);
        if (!username) {
            return res.status(400).json({ error: "使用者名稱需為 2 到 30 個字元，只能包含中英文、數字、底線、句點或連字號。" });
        }
        if (!req.session.userId) {
            return res.status(401).json({ error: "請先登入再修改個人資料。" });
        }

        const user = await updateUsers(users => {
            const currentUser = users.find(candidate => candidate.id === req.session.userId);
            if (!currentUser) {
                throw Object.assign(new Error("登入狀態已失效，請重新登入。"), { status: 401 });
            }

            if (!currentUser.usernameKey) {
                const legacyUsername = normalizeUsername(currentUser.username ?? currentUser.name);
                if (legacyUsername) {
                    currentUser.username = legacyUsername.username;
                    currentUser.usernameKey = legacyUsername.usernameKey;
                }
            }
            currentUser.name = username.username;
            return currentUser;
        });

        res.set("Cache-Control", "no-store");
        return res.json({ user: publicUser(user) });
    });

    app.get("/api/auth/google", async (req, res) => {
        const clientId = process.env.GOOGLE_CLIENT_ID;
        const redirectUri = process.env.GOOGLE_REDIRECT_URI;
        if (!clientId || !process.env.GOOGLE_CLIENT_SECRET || !redirectUri) {
            return redirectToGoogleAppPage(res, true);
        }

        const state = randomBytes(32).toString("base64url");
        const verifier = randomBytes(32).toString("base64url");
        const challenge = createHash("sha256").update(verifier).digest("base64url");
        req.session.googleOAuth = { state, verifier };
        await saveSession(req);

        const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
        authorizationUrl.search = new URLSearchParams({
            client_id: clientId,
            redirect_uri: redirectUri,
            response_type: "code",
            scope: "openid email profile",
            state,
            code_challenge: challenge,
            code_challenge_method: "S256"
        }).toString();
        return res.redirect(authorizationUrl.toString());
    });

    app.get("/api/auth/google/callback", async (req, res) => {
        const pendingAuth = req.session.googleOAuth;
        delete req.session.googleOAuth;
        if (!pendingAuth || typeof req.query.state !== "string" || req.query.state !== pendingAuth.state) {
            await saveSession(req);
            return redirectToGoogleAppPage(res, true);
        }
        if (typeof req.query.error === "string" || typeof req.query.code !== "string") {
            await saveSession(req);
            return redirectToGoogleAppPage(res, true);
        }
        await saveSession(req);

        try {
            const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                    code: req.query.code,
                    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
                    client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
                    redirect_uri: process.env.GOOGLE_REDIRECT_URI ?? "",
                    grant_type: "authorization_code",
                    code_verifier: pendingAuth.verifier
                }),
                signal: AbortSignal.timeout(10000)
            });
            if (!tokenResponse.ok) {
                throw new Error(`Google token exchange failed (${tokenResponse.status}).`);
            }
            const token = await tokenResponse.json();
            if (typeof token.access_token !== "string") {
                throw new Error("Google token response did not include an access token.");
            }

            const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
                headers: { Authorization: `Bearer ${token.access_token}` },
                signal: AbortSignal.timeout(10000)
            });
            if (!profileResponse.ok) {
                throw new Error(`Google user profile request failed (${profileResponse.status}).`);
            }
            const profile = await profileResponse.json();
            const email = normalizeEmail(profile.email);
            if (typeof profile.sub !== "string" || !profile.sub || profile.email_verified !== true || !email) {
                throw new Error("Google account must have a verified email address.");
            }

            const user = await updateUsers(users => {
                let existing = users.find(candidate => candidate.googleId === profile.sub);
                if (!existing) {
                    existing = users.find(candidate => candidate.emailKey === email.emailKey);
                    if (existing?.googleId && existing.googleId !== profile.sub) {
                        throw Object.assign(new Error("這個電子郵件已連結其他 Google 帳戶。"), { status: 409 });
                    }
                    if (existing) {
                        existing.googleId = profile.sub;
                    } else {
                        const username = googleUsername(users, email.email);
                        existing = {
                            id: randomUUID(),
                            email: email.email,
                            emailKey: email.emailKey,
                            username: username.username,
                            usernameKey: username.usernameKey,
                            name: typeof profile.name === "string" && profile.name.trim()
                                ? profile.name.trim().slice(0, 100)
                                : username.username,
                            passwordSalt: randomBytes(16).toString("hex"),
                            passwordHash: randomBytes(passwordLength).toString("hex"),
                            googleId: profile.sub,
                            role: "buyer",
                            sellerStatus: "none",
                            createdAt: new Date().toISOString()
                        };
                        users.push(existing);
                    }
                }
                return existing;
            });

            await startSession(req, user);
            return redirectToGoogleAppPage(res);
        } catch (error) {
            console.error("Google sign-in failed:", error);
            return redirectToGoogleAppPage(res, true);
        }
    });

    app.post("/api/auth/register", async (req, res) => {
        const email = normalizeEmail(req.body?.email);
        if (!email) {
            return res.status(400).json({ error: invalidEmailError().message });
        }
        const username = normalizeUsername(req.body?.username);
        if (!username) {
            return res.status(400).json({ error: "使用者名稱需為 2 到 30 個字元，只能包含中英文、數字、底線、句點或連字號。" });
        }
        if (!validatePassword(req.body?.password)) {
            return res.status(400).json({ error: passwordError().message });
        }

        const passwordSalt = randomBytes(16).toString("hex");
        const passwordHash = (await scrypt(req.body.password, passwordSalt, passwordLength)).toString("hex");
        const user = await updateUsers(users => {
            if (users.some(candidate => candidate.emailKey === email.emailKey)) {
                throw Object.assign(new Error("這個電子郵件已註冊，請直接登入。"), { status: 409 });
            }
            if (users.some(candidate => (candidate.usernameKey ?? candidate.name?.trim().toLowerCase()) === username.usernameKey)) {
                throw Object.assign(new Error("這個使用者名稱已有人使用，請換一個名稱。"), { status: 409 });
            }

            const createdUser = {
                id: randomUUID(),
                email: email.email,
                emailKey: email.emailKey,
                username: username.username,
                usernameKey: username.usernameKey,
                name: username.username,
                passwordSalt,
                passwordHash,
                role: "buyer",
                sellerStatus: "none",
                createdAt: new Date().toISOString()
            };
            users.push(createdUser);
            return createdUser;
        });

        await startSession(req, user);
        res.set("Cache-Control", "no-store");
        return res.json({ user: publicUser(user) });
    });

    app.post("/api/auth/login", async (req, res) => {
        const loginValue = req.body?.identifier ?? req.body?.email;
        const identifier = typeof loginValue === "string" ? loginValue.trim() : "";
        const email = normalizeEmail(identifier);
        const username = email ? null : normalizeUsername(identifier);
        if (!email && !username) {
            return res.status(400).json({ error: invalidLoginIdentifierError().message });
        }
        if (!validatePassword(req.body?.password)) {
            return res.status(400).json({ error: passwordError().message });
        }

        const users = await readUsers();
        const user = users.find(candidate => email
            ? candidate.emailKey === email.emailKey
            : (candidate.usernameKey ?? candidate.name?.trim().toLowerCase()) === username.usernameKey) ?? null;
        const passwordSalt = user?.passwordSalt ?? dummyPasswordSalt;
        const expectedHash = user ? Buffer.from(user.passwordHash, "hex") : dummyPasswordHash;
        const actualHash = await scrypt(req.body.password, passwordSalt, passwordLength);
        const passwordMatches = timingSafeEqual(actualHash, expectedHash);

        if (!user || !passwordMatches) {
            return res.status(401).json({ error: "帳號或密碼不正確。" });
        }

        await startSession(req, user);
        res.set("Cache-Control", "no-store");
        return res.json({ user: publicUser(user) });
    });

    app.post("/api/auth/logout", async (req, res) => {
        await destroySession(req);
        res.clearCookie("webui.sid", { httpOnly: true, sameSite: "lax", secure: sessionCookieSecure });
        return res.status(204).end();
    });

    app.get("/seller.html", async (req, res) => {
        const user = await getRequestUser(req);
        if (!user || !isSellerAllowed(user)) {
            return res.redirect("/index.html");
        }
        return res.sendFile(path.join(projectDirectory, "html", "seller.html"));
    });

    app.get("/api/group-buys", async (_req, res) => {
        res.set("Cache-Control", "no-store");
        const groupBuys = await readGroupBuys();
        return res.json({
            groupBuys: groupBuys
                .map(groupBuyWithComputedFields)
        });
    });

    app.post("/api/orders", async (req, res) => {
        const user = await getRequestUser(req);
        if (!user) {
            return res.status(401).json({ error: "請先登入再確認付款。" });
        }

        const requestedItems = req.body?.items;
        if (!Array.isArray(requestedItems) || requestedItems.length === 0 || requestedItems.length > 50) {
            return res.status(400).json({ error: "訂單商品資料格式不正確。" });
        }

        const quantities = new Map();
        for (const item of requestedItems) {
            if (!item || typeof item.groupBuyId !== "string" || !item.groupBuyId
                || typeof item.variantName !== "string" || item.variantName.length > 50
                || /[\u0000-\u001F\u007F]/.test(item.variantName)
                || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
                return res.status(400).json({ error: "訂單商品或購買數量無效。" });
            }
            const key = JSON.stringify([item.groupBuyId, item.variantName]);
            quantities.set(key, (quantities.get(key) || 0) + item.quantity);
        }

        const requestedRecipient = req.body?.recipient;
        const recipientFields = ["buyerName", "name", "email", "phone", "method", "address"];
        const recipientMaxLengths = { buyerName: 80, name: 80, email: 254, phone: 15, method: 40, address: 200 };
        if (!requestedRecipient || typeof requestedRecipient !== "object"
            || recipientFields.some(field => typeof requestedRecipient[field] !== "string"
                || !requestedRecipient[field].trim()
                || requestedRecipient[field].length > recipientMaxLengths[field])) {
            return res.status(400).json({ error: "收件資訊不完整或格式不正確。" });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestedRecipient.email)) {
            return res.status(400).json({ error: "請輸入有效的 Email。" });
        }
        if (!/^\d{8,15}$/.test(requestedRecipient.phone)) {
            return res.status(400).json({ error: "聯絡電話需為 8 至 15 位數字。" });
        }
        if (!["7-ELEVEN 店到店", "宅配到府"].includes(requestedRecipient.method)) {
            return res.status(400).json({ error: "請選擇有效的取貨方式。" });
        }

        const paymentMethods = {
            card: "信用卡（示範）",
            transfer: "ATM 轉帳（示範）"
        };
        const paymentMethod = Object.hasOwn(paymentMethods, req.body?.paymentMethod)
            ? paymentMethods[req.body.paymentMethod]
            : null;
        if (!paymentMethod) {
            return res.status(400).json({ error: "請選擇有效的付款方式。" });
        }

        const existingOrders = await readOrders();
        const existingVariantSold = new Map();
        const existingBuyerQuantities = new Map();
        for (const existingOrder of existingOrders) {
            for (const item of existingOrder.items ?? []) {
                if (typeof item.groupBuyId !== "string" || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
                    continue;
                }
                const variantKey = JSON.stringify([item.groupBuyId, item.spec ?? ""]);
                existingVariantSold.set(variantKey, (existingVariantSold.get(variantKey) ?? 0) + item.quantity);
                if (existingOrder.buyerId === user.id) {
                    existingBuyerQuantities.set(item.groupBuyId, (existingBuyerQuantities.get(item.groupBuyId) ?? 0) + item.quantity);
                }
            }
        }

        const paidGroupBuys = await updateGroupBuys(groupBuys => {
            const updatesByGroup = new Map();
            for (const [key, quantity] of quantities) {
                const [groupBuyId, variantName] = JSON.parse(key);
                const groupBuy = groupBuys.find(item => item.id === groupBuyId);
                if (!groupBuy) {
                    throw Object.assign(new Error("找不到訂單中的團購商品。"), { status: 404 });
                }
                const variant = groupBuy.variants.find(item => item.name === variantName);
                if (!variant) {
                    throw Object.assign(new Error(`「${groupBuy.title}」的商品規格已不存在，請更新購物車後再試。`), { status: 409 });
                }
                const soldQuantity = Math.max(
                    Number.isSafeInteger(variant.soldQuantity) ? variant.soldQuantity : 0,
                    existingVariantSold.get(key) ?? 0
                );
                if (soldQuantity + quantity > variant.stock) {
                    throw Object.assign(new Error(`「${groupBuy.title}」的規格庫存不足。`), { status: 409 });
                }

                const update = updatesByGroup.get(groupBuy.id) ?? { groupBuy, quantity: 0 };
                update.quantity += quantity;
                updatesByGroup.set(groupBuy.id, update);
            }

            for (const { groupBuy, quantity } of updatesByGroup.values()) {
                const remainingQuantity = groupBuy.inventory - groupBuy.paidQuantity - groupBuy.reservedQuantity;
                if (groupBuyStatus(groupBuy) === "ended" || remainingQuantity < quantity) {
                    throw Object.assign(new Error(`「${groupBuy.title}」剩餘名額不足或已截止，請更新購物車後再試。`), { status: 409 });
                }
                if (groupBuy.limitPerBuyer !== null && groupBuy.limitPerBuyer !== undefined) {
                    const buyerQuantities = groupBuy.buyerQuantities && typeof groupBuy.buyerQuantities === "object"
                        ? groupBuy.buyerQuantities
                        : {};
                    const previouslyBought = Math.max(
                        Number.isSafeInteger(buyerQuantities[user.id]) ? buyerQuantities[user.id] : 0,
                        existingBuyerQuantities.get(groupBuy.id) ?? 0
                    );
                    if (previouslyBought + quantity > groupBuy.limitPerBuyer) {
                        throw Object.assign(new Error(`「${groupBuy.title}」已達每人限購數量。`), { status: 409 });
                    }
                }
                groupBuy.paidQuantity += quantity;
                if (!groupBuy.buyerQuantities || typeof groupBuy.buyerQuantities !== "object") {
                    groupBuy.buyerQuantities = {};
                }
                const previousBuyerQuantity = Math.max(
                    Number.isSafeInteger(groupBuy.buyerQuantities[user.id]) ? groupBuy.buyerQuantities[user.id] : 0,
                    existingBuyerQuantities.get(groupBuy.id) ?? 0
                );
                groupBuy.buyerQuantities[user.id] = previousBuyerQuantity + quantity;
            }

            for (const [key, quantity] of quantities) {
                const [groupBuyId, variantName] = JSON.parse(key);
                const groupBuy = groupBuys.find(item => item.id === groupBuyId);
                const variant = groupBuy.variants.find(item => item.name === variantName);
                const soldQuantity = Math.max(
                    Number.isSafeInteger(variant.soldQuantity) ? variant.soldQuantity : 0,
                    existingVariantSold.get(key) ?? 0
                );
                variant.soldQuantity = soldQuantity + quantity;
            }
            return Array.from(updatesByGroup.values(), ({ groupBuy }) => groupBuyWithComputedFields(groupBuy));
        });

        const paidGroupBuysById = new Map(paidGroupBuys.map(groupBuy => [groupBuy.id, groupBuy]));
        const createdAt = new Date().toISOString();
        const order = {
            id: `D-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 8).toUpperCase()}`,
            buyerId: user.id,
            buyerName: requestedRecipient.buyerName.trim(),
            createdAt,
            paymentMethod,
            recipient: Object.fromEntries(recipientFields.map(field => [field, requestedRecipient[field].trim()])),
            items: requestedItems.map(item => {
                const groupBuy = paidGroupBuysById.get(item.groupBuyId);
                const variant = groupBuy.variants.find(candidate => candidate.name === item.variantName);
                return {
                    groupBuyId: groupBuy.id,
                    sellerId: groupBuy.sellerId,
                    name: groupBuy.title,
                    spec: variant.name || "一般規格",
                    quantity: item.quantity,
                    price: variant.price * item.quantity,
                    tone: "",
                    groupBuy: {
                        id: groupBuy.id,
                        paid: groupBuy.paidQuantity,
                        minimum: groupBuy.minimumQuantity,
                        deadline: groupBuy.deadline
                    },
                    shippedAt: ""
                };
            }),
            completedAt: ""
        };
        order.total = order.items.reduce((total, item) => total + item.price, 0);
        if (order.items.every(item => item.groupBuy.paid >= item.groupBuy.minimum)) {
            order.groupReachedAt = createdAt;
            order.preparingAt = createdAt;
        }

        try {
            await updateOrders(orders => {
                orders.unshift(order);
            });
        } catch (error) {
            const quantitiesByGroup = new Map();
            for (const item of order.items) {
                quantitiesByGroup.set(item.groupBuyId, (quantitiesByGroup.get(item.groupBuyId) || 0) + item.quantity);
            }
            await updateGroupBuys(groupBuys => {
                for (const [groupBuyId, quantity] of quantitiesByGroup) {
                    const groupBuy = groupBuys.find(item => item.id === groupBuyId);
                    if (groupBuy) {
                        groupBuy.paidQuantity = Math.max(0, groupBuy.paidQuantity - quantity);
                        if (groupBuy.buyerQuantities && typeof groupBuy.buyerQuantities === "object") {
                            groupBuy.buyerQuantities[user.id] = Math.max(
                                0,
                                (Number.isSafeInteger(groupBuy.buyerQuantities[user.id]) ? groupBuy.buyerQuantities[user.id] : 0) - quantity
                            );
                        }
                    }
                }
                for (const [key, quantity] of quantities) {
                    const [groupBuyId, variantName] = JSON.parse(key);
                    const groupBuy = groupBuys.find(item => item.id === groupBuyId);
                    const variant = groupBuy?.variants.find(item => item.name === variantName);
                    if (variant) {
                        variant.soldQuantity = Math.max(
                            0,
                            (Number.isSafeInteger(variant.soldQuantity) ? variant.soldQuantity : 0) - quantity
                        );
                    }
                }
            });
            throw error;
        }

        const currentGroupBuys = await readGroupBuys();
        res.set("Cache-Control", "no-store");
        return res.status(201).json({ order: orderWithCurrentStatus(order, currentGroupBuys) });
    });

    app.get("/api/orders/mine", async (req, res) => {
        const user = await getRequestUser(req);
        if (!user) {
            return res.status(401).json({ error: "請先登入查看訂單。" });
        }

        const [orders, groupBuys] = await Promise.all([readOrders(), readGroupBuys()]);
        res.set("Cache-Control", "no-store");
        return res.json({
            orders: orders
                .filter(order => order.buyerId === user.id)
                .map(order => orderWithCurrentStatus(order, groupBuys))
        });
    });

    app.get("/api/orders/seller", requireSellerAccess, async (req, res) => {
        const [orders, groupBuys] = await Promise.all([readOrders(), readGroupBuys()]);
        const sellerOrders = orders
            .map(order => orderWithCurrentStatus(order, groupBuys))
            .map(order => ({
                ...order,
                items: order.items.filter(item => item.sellerId === req.sellerUser.id
                    && item.groupBuy.paid >= item.groupBuy.minimum)
            }))
            .filter(order => order.items.length > 0);

        res.set("Cache-Control", "no-store");
        return res.json({ orders: sellerOrders });
    });

    app.patch("/api/orders/:orderId/shipment", requireSellerAccess, async (req, res) => {
        const groupBuyId = req.body?.groupBuyId;
        if (typeof groupBuyId !== "string" || !groupBuyId) {
            return res.status(400).json({ error: "找不到要出貨的團購商品。" });
        }

        const groupBuys = await readGroupBuys();
        const groupBuy = groupBuys.find(item => item.id === groupBuyId
            && item.sellerId === req.sellerUser.id);
        if (!groupBuy) {
            return res.status(404).json({ error: "找不到你管理的團購商品。" });
        }
        if (groupBuy.paidQuantity < groupBuy.minimumQuantity) {
            return res.status(409).json({ error: "此團購尚未達標，暫時不能出貨。" });
        }

        const shippedAt = new Date().toISOString();
        const updatedOrder = await updateOrders(orders => {
            const order = orders.find(item => item.id === req.params.orderId);
            if (!order || order.items.some(item => item.groupBuyId === groupBuyId
                && item.sellerId === req.sellerUser.id) === false) {
                throw Object.assign(new Error("找不到這筆訂單。"), { status: 404 });
            }
            order.items.forEach(item => {
                if (item.groupBuyId === groupBuyId && item.sellerId === req.sellerUser.id && !item.shippedAt) {
                    item.shippedAt = shippedAt;
                }
            });
            return order;
        });

        res.set("Cache-Control", "no-store");
        return res.json({ order: orderWithCurrentStatus(updatedOrder, groupBuys) });
    });

    app.post("/api/orders/:orderId/complete", async (req, res) => {
        const user = await getRequestUser(req);
        if (!user) {
            return res.status(401).json({ error: "請先登入查看訂單。" });
        }

        const groupBuys = await readGroupBuys();
        const completedAt = new Date().toISOString();
        const updatedOrder = await updateOrders(orders => {
            const order = orders.find(item => item.id === req.params.orderId && item.buyerId === user.id);
            if (!order) {
                throw Object.assign(new Error("找不到這筆訂單。"), { status: 404 });
            }
            if (orderWithCurrentStatus(order, groupBuys).status !== "shipped") {
                throw Object.assign(new Error("訂單出貨後才能確認收貨。"), { status: 409 });
            }
            order.completedAt = completedAt;
            return order;
        });

        res.set("Cache-Control", "no-store");
        return res.json({ order: orderWithCurrentStatus(updatedOrder, groupBuys) });
    });

    app.get("/api/group-buys/mine", requireSellerAccess, async (req, res) => {
        res.set("Cache-Control", "no-store");
        const groupBuys = await readGroupBuys();
        return res.json({
            groupBuys: groupBuys
                .filter(groupBuy => groupBuy.sellerId === req.sellerUser.id)
                .map(groupBuyWithComputedFields)
        });
    });

    app.post("/api/group-buys", requireSellerAccess, async (req, res) => {
        const user = req.sellerUser;
        const details = await validateGroupBuy(req.body, user);
        const createdAt = new Date().toISOString();
        const groupBuy = {
            id: randomUUID(),
            groupNumber: `GB-${createdAt.slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 8).toUpperCase()}`,
            ...details,
            createdAt,
            paidQuantity: 0,
            reservedQuantity: 0
        };
        const savedGroupBuy = await updateGroupBuys(groupBuys => {
            groupBuys.push(groupBuy);
            return groupBuy;
        });

        return res.status(201).json({ groupBuy: groupBuyWithComputedFields(savedGroupBuy) });
    });

    app.put("/api/group-buys/:groupId", requireSellerAccess, async (req, res) => {
        const user = req.sellerUser;
        const groupBuys = await readGroupBuys();
        const existingGroupBuy = groupBuys.find(groupBuy => groupBuy.id === req.params.groupId && groupBuy.sellerId === user.id);
        if (!existingGroupBuy) {
            return res.status(404).json({ error: "找不到這筆團購。" });
        }

        const details = await validateGroupBuy(req.body, user);
        const updatedGroupBuy = await updateGroupBuys(records => {
            const index = records.findIndex(groupBuy => groupBuy.id === existingGroupBuy.id && groupBuy.sellerId === user.id);
            if (index < 0) {
                throw Object.assign(new Error("找不到這筆團購。"), { status: 404 });
            }

            const current = records[index];
            if (new Date(details.deadline).getTime() < new Date(current.deadline).getTime()) {
                throw Object.assign(new Error("團購截止時間只能延後，不能提前。"), { status: 400 });
            }

            const hasOrders = current.paidQuantity > 0 || current.reservedQuantity > 0;
            if (hasOrders) {
                const buyerTermsChanged = details.title !== current.title
                    || details.category !== current.category
                    || details.minimumQuantity !== current.minimumQuantity
                    || details.limitPerBuyer !== current.limitPerBuyer
                    || details.shippingFee !== current.shippingFee
                    || details.shippingMethod !== current.shippingMethod;
                if (buyerTermsChanged) {
                    throw Object.assign(new Error("已有訂單後，商品名稱、分類、成團門檻、限購與配送條件不可修改。"), { status: 400 });
                }

                const editedVariants = new Map(details.variants.map(variant => [variant.name, variant]));
                for (const variant of current.variants) {
                    const editedVariant = editedVariants.get(variant.name);
                    if (!editedVariant || editedVariant.price !== variant.price || editedVariant.stock < variant.stock) {
                        throw Object.assign(new Error("已有訂單後不可更改規格名稱、單價或刪除規格，庫存只能增加。"), { status: 400 });
                    }
                }
            }

            const updated = {
                ...current,
                ...details,
                id: current.id,
                groupNumber: current.groupNumber,
                sellerId: current.sellerId,
                createdAt: current.createdAt,
                paidQuantity: current.paidQuantity,
                reservedQuantity: current.reservedQuantity
            };
            records[index] = updated;
            return updated;
        });

        return res.json({ groupBuy: groupBuyWithComputedFields(updatedGroupBuy) });
    });

    app.delete("/api/group-buys/:groupId", requireSellerAccess, async (req, res) => {
        const user = req.sellerUser;
        const deletedGroupBuy = await updateGroupBuys(groupBuys => {
            const index = groupBuys.findIndex(groupBuy =>
                groupBuy.id === req.params.groupId && groupBuy.sellerId === user.id);
            if (index < 0) {
                throw Object.assign(new Error("找不到這筆團購。"), { status: 404 });
            }

            const groupBuy = groupBuys[index];
            if (groupBuyStatus(groupBuy) !== "ended") {
                throw Object.assign(new Error("只有未成團的團購可以刪除。"), { status: 409 });
            }
            if (groupBuy.paidQuantity > 0 || groupBuy.reservedQuantity > 0) {
                throw Object.assign(new Error("此團購已有付款或預扣訂單，為保留訂單紀錄無法刪除。"), { status: 409 });
            }

            groupBuys.splice(index, 1);
            return { id: groupBuy.id, groupNumber: groupBuy.groupNumber };
        });

        return res.json({ groupBuy: deletedGroupBuy });
    });

    app.post(
        "/api/group-buys/images",
        requireSellerAccess,
        express.raw({ type: ["image/jpeg", "image/png", "image/webp"], limit: "5mb" }),
        async (req, res) => {
            const user = req.sellerUser;
            if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
                return res.status(400).json({ error: "請選擇要上傳的圖片。" });
            }

            let extension;
            let mimeType;
            if (req.body.length >= 3 && req.body[0] === 0xff && req.body[1] === 0xd8 && req.body[2] === 0xff) {
                extension = "jpg";
                mimeType = "image/jpeg";
            } else if (req.body.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
                extension = "png";
                mimeType = "image/png";
            } else if (
                req.body.length >= 12
                && req.body.toString("ascii", 0, 4) === "RIFF"
                && req.body.toString("ascii", 8, 12) === "WEBP"
            ) {
                extension = "webp";
                mimeType = "image/webp";
            } else {
                return res.status(400).json({ error: "圖片內容必須是 JPG、PNG 或 WebP 格式。" });
            }

            const imageName = `${user.id}-${randomUUID()}.${extension}`;
            await fs.mkdir(groupBuyImagesDirectory, { recursive: true });
            await fs.writeFile(path.join(groupBuyImagesDirectory, imageName), req.body, { flag: "wx" });
            return res.status(201).json({
                image: {
                    url: `api/group-buys/images/${imageName}`,
                    mimeType,
                    size: req.body.length
                }
            });
        }
    );

    app.get("/api/group-buys/images/:imageName", async (req, res) => {
        const imageName = req.params.imageName;
        const ownedImagePattern = /^[0-9a-f-]{36}-[0-9a-f-]{36}\.(jpg|png|webp)$/i;
        if (!ownedImagePattern.test(imageName)) {
            return res.status(404).json({ error: "找不到商品圖片。" });
        }

        const groupBuys = await readGroupBuys();
        const imageUrl = `api/group-buys/images/${imageName}`;
        if (!groupBuys.some(groupBuy => groupBuy.images.includes(imageUrl))) {
            return res.status(404).json({ error: "找不到商品圖片。" });
        }

        let image;
        try {
            image = await fs.readFile(path.join(groupBuyImagesDirectory, imageName));
        } catch (error) {
            if (error.code === "ENOENT") {
                return res.status(404).json({ error: "找不到商品圖片。" });
            }
            throw error;
        }

        const extension = path.extname(imageName).toLowerCase();
        const mimeType = extension === ".jpg" ? "image/jpeg" : extension === ".png" ? "image/png" : "image/webp";
        return res
            .set("Content-Type", mimeType)
            .set("Cache-Control", "private, max-age=3600")
            .send(image);
    });
}
