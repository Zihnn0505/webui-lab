import { getRecipientDefaultsKey, readRecipientDefaults } from "./recipient-defaults.js";

const settingsForm = document.querySelector("#profile-settings-form");
const loginRequired = document.querySelector("#settings-login-required");
const loginMessage = document.querySelector("#settings-login-message");
const authLink = document.querySelector("#settings-auth-link");
const settingsStatus = document.querySelector("#profile-settings-status");
const submitButton = settingsForm.querySelector('[type="submit"]');
let currentUser = null;

function showSettingsStatus(message, isError = false) {
    settingsStatus.textContent = message;
    settingsStatus.hidden = message.length === 0;
    settingsStatus.classList.toggle("profile-settings__status--error", isError);
}

function renderSettings(user) {
    currentUser = user;
    settingsForm.hidden = !user;
    loginRequired.hidden = Boolean(user);
    authLink.hidden = Boolean(user);
    loginMessage.textContent = "請先登入後再設定個人資料。";
    showSettingsStatus("");
    if (!user) {
        return;
    }

    settingsForm.elements.namedItem("name").value = user.name ?? "";
    try {
        const defaults = readRecipientDefaults(user.id);
        if (defaults) {
            settingsForm.elements.namedItem("recipientName").value = defaults.recipientName;
            settingsForm.elements.namedItem("phone").value = defaults.phone;
            settingsForm.elements.namedItem("pickupMethod").value = defaults.pickupMethod;
        } else {
            settingsForm.elements.namedItem("recipientName").value = "";
            settingsForm.elements.namedItem("phone").value = "";
            settingsForm.elements.namedItem("pickupMethod").value = "711";
        }
    } catch (error) {
        showSettingsStatus(error.message, true);
    }
}

async function submitSettings(event) {
    event.preventDefault();
    if (!currentUser) {
        showSettingsStatus("請先登入再儲存設定。", true);
        return;
    }

    submitButton.disabled = true;
    showSettingsStatus("正在儲存設定…");
    try {
        const formData = new FormData(settingsForm);
        const name = String(formData.get("name")).trim();
        const response = await fetch("api/auth/profile", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(result.error || `個人資料更新失敗（${response.status}）。`);
        }
        if (!result.user || result.user.id !== currentUser.id) {
            throw new Error("伺服器回傳的使用者資料格式錯誤。");
        }

        const defaults = {
            recipientName: String(formData.get("recipientName")).trim(),
            phone: String(formData.get("phone")).trim(),
            pickupMethod: String(formData.get("pickupMethod"))
        };
        window.authState = { ready: true, user: result.user };
        document.dispatchEvent(new CustomEvent("auth:user-changed", { detail: { user: result.user } }));
        localStorage.setItem(getRecipientDefaultsKey(currentUser.id), JSON.stringify(defaults));
        showSettingsStatus("個人資料與預設收件資訊已儲存。");
    } catch (error) {
        showSettingsStatus(error.message || "儲存設定失敗，請稍後再試。", true);
    } finally {
        submitButton.disabled = false;
    }
}

document.addEventListener("auth:user-changed", event => renderSettings(event.detail.user));
document.addEventListener("auth:load-failed", event => {
    renderSettings(null);
    loginMessage.textContent = `無法確認登入狀態：${event.detail.error}`;
});
settingsForm.addEventListener("submit", submitSettings);

if (window.authState?.ready) {
    renderSettings(window.authState.user);
}
