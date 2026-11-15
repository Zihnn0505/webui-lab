const pickupMethods = new Set(["711", "shopee", "home"]);

export function getRecipientDefaultsKey(userId) {
    return `webui-demo-recipient-default:${userId}`;
}

export function readRecipientDefaults(userId) {
    let storedDefaults;
    try {
        storedDefaults = localStorage.getItem(getRecipientDefaultsKey(userId));
    } catch (error) {
        throw new Error(`無法讀取預設收件資訊：${error.message}`);
    }
    if (!storedDefaults) {
        return null;
    }

    let defaults;
    try {
        defaults = JSON.parse(storedDefaults);
    } catch {
        throw new Error("預設收件資訊格式錯誤，請到設定頁重新儲存。");
    }
    if (
        !defaults ||
        typeof defaults.recipientName !== "string" ||
        typeof defaults.phone !== "string" ||
        !pickupMethods.has(defaults.pickupMethod)
    ) {
        throw new Error("預設收件資訊格式錯誤，請到設定頁重新儲存。");
    }

    return defaults;
}
