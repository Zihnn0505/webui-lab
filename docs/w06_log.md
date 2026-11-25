# W06 學習紀錄

## 1. 本週工作與討論

### 1.1 登入系統
- 使用 JSON 儲存使用者資料。
- 提供以使用者名稱、Email 與密碼註冊的功能。
- 支援使用使用者名稱或 Email 登入。

## 2. 問題與解決方式

### 問題一：不太理解 MD 中 Google 登入的串接方式
**解決方式：** 同時詢問 GPT 與 Copilot，透過說明釐清串接方式。

### 問題二：首次展示互動時，登入後被導向 `localhost:7777`，而不是展示網站
**解決方式：** 重新建立 API 憑證，並將所有允許使用的 URL 加入設定。

### 問題三：`async`／`await` 是什麼？
`async` 和 `await` 是 JavaScript 用來撰寫非同步程式的語法。`async` 用來宣告非同步函式，呼叫該函式時會回傳 `Promise`；`await` 則可在 `async` 函式中等待 `Promise` 完成，再繼續執行後續程式。等待期間不會阻塞整個頁面，瀏覽器仍可處理其他工作。

例如，使用 `fetch()` 取得資料時，可以用 `await` 依序等待伺服器回應及 JSON 資料解析完成：

```js
async function loadUser() {
    const response = await fetch('/api/auth/me');
    const user = await response.json();
    return user;
}
```

使用 `try...catch` 可以處理非同步操作中發生的錯誤。

## 3. 學習心得
- 將 `fetch`、API 與 JSON 的流程加入 interaction 架構，並了解如何更新 DOM。
- 了解常見的 HTTP 狀態碼。
- 首次展示互動後，重新理解 API 的請求方法。
- 了解`async`跟`await`的作用。