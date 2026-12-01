# W06 學習紀錄

## 1. 本週 Project Goal
- 實作註冊、登入、登出與目前登入者查詢。
- 理解瀏覽器、`fetch()`、HTTP、API、JSON 與 DOM 的連接方式。
- 使用 JSON 儲存展示用帳號資料，並正確區分儲存與驗證責任。

## 2. 本週完成

- [x] 實作一般帳號註冊與登入。
- [x] 支援使用 Email 或使用者名稱登入。
- [x] 前端透過 [js/auth.js](../js/auth.js) 呼叫登入／登出 API。
- [x] 後端登入 API 位於 [routes/api.js](../routes/api.js) 與 [server.js](../server.js)。
- [x] 使用 Express Session Cookie 維持登入狀態。
- [ ] 補完整的 Network、status code 與錯誤畫面驗證紀錄。

## 3. 問 AI 的三個重要問題

### Q1：`async`／`await` 與 `fetch()` 如何運作？
- **Prompt：** 解釋 Promise、`await`、response 與 JSON parsing。
- **AI 建議摘要：** `async` 函式可等待 Promise；`await fetch()` 取得 response，再等待 `.json()` 取得資料。
- **我原本不知道什麼：** `await` 不會讓瀏覽器停止處理所有工作，只會暫停目前 async 函式的後續程式。
- **驗證方法：** 在 Network 檢查 request、status、response；在 DevTools 檢查 DOM 更新。
- **最後採用／修改／拒絕：** 使用 async／await，但要檢查 HTTP 狀態並處理失敗。

### Q2：瀏覽器的 API 資料如何更新 DOM？
- **Prompt：** 以 `Event → Function → fetch → HTTP → JSON → DOM` 整理流程。
- **AI 建議摘要：** 事件觸發函式；fetch 送出 request；解析 JSON；檢查資料後更新畫面。
- **驗證方法：** 分別觀察 Network 與 Elements。
- **最後採用／修改／拒絕：** 登入成功、登出成功與使用者資訊都依此更新。

### Q3：HTTP 狀態碼有哪些用途？
- **Prompt：** 區分 400、401、403、404、409 與 500。
- **AI 建議摘要：** 400 表示請求格式／內容錯誤；401 是未驗證；403 是無權限；409 是資源衝突；500 是伺服器錯誤。
- **驗證方法：** 測試錯誤密碼、重複帳號與未登入賣家操作。
- **最後採用／修改／拒絕：** 前端不只看「fetch 是否成功」，還要依 response 與狀態顯示訊息。

## 4. Web Concept of the Week

`fetch()` 是瀏覽器發出 HTTP request 的 API。典型流程：

```text
submit/click
  → async function
  → fetch("/api/auth/...")
  → HTTP status + JSON
  → 驗證 response
  → 更新 DOM / 導覽列 / 登入狀態
```

Session Cookie 由伺服器建立登入狀態；瀏覽器只需攜帶 Cookie，之後的 API request 不必重複輸入密碼。

## 5. Debugging Record

### Problem
埠號、OAuth redirect URL 或登入狀態判斷可能導致展示環境登入失敗。

### Error / symptom
登入後被導向錯誤的 localhost，或前端誤認使用者仍未登入。

### Root cause
瀏覽器 callback URL 與實際部署網址不一致；前端登入狀態也可能讀取錯誤欄位。

### How I found it
檢查 OAuth Console、`GOOGLE_REDIRECT_URI`、Network request 與登入 API 回傳。

### Fix
加入實際 callback URL，並修正登入狀態偵測；相關 commit 為 `7b867b7 fix:login status detect`。

## 6. Security Check

- 密碼應使用不可逆雜湊保存；本專案使用 Node.js `scrypt`，不能以明文寫入 JSON。
- Session Cookie 設定需檢查 `HttpOnly`、`SameSite`、HTTPS 與期限。
- 前後端都要驗證輸入；前端驗證不能取代後端驗證。
- API key、OAuth Secret 與 Session Secret 必須放在 `.env`，並排除 Git。
- JSON 帳號儲存只適合展示，不適合作為正式資料庫與權限系統。

## 7. Reflection

- **AI 最有幫助的地方：** 協助理解 async／await、OAuth callback 與登入狀態。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI 提供的 callback 可能是範例 localhost，沒有依實際公開網域設定。
- **如果下次自己做，我會：** 先列出所有 redirect URL，再檢查 Network 中實際 request／response。

## 8. Git 與驗證證據

- `001034f 2026-10-16 add:login system`
- `b0a7431 2026-10-16 add:login system`
- `ae666f0 2026-10-28 fix:login gmail form&image size display`
- `5f5422b 2026-10-27 add:sign in with google`
- `7b867b7 2026-11-30 fix:login status detect`

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需保存註冊、登入、登出、錯誤密碼等測試結果。 |
| HTML／CSS／JS 基礎 | 已使用 fetch、DOM 與表單事件；需補關鍵函式說明。 |
| Web concepts | 已理解 HTTP、status、JSON、Cookie 與 Session。 |
| Code readability | 前後端程式已有分檔；需確認錯誤處理一致。 |
| Git discipline | 有多次 commit；需補規範化週次訊息。 |
| Debugging evidence | 已記錄 redirect 與登入狀態問題；需補 Network 截圖。 |
| Security awareness | 已實作密碼雜湊、Cookie、環境變數與權限檢查意識。 |
| AI literacy | 已檢查 AI 建議是否符合實際 callback 與專案架構。 |
| Technical explanation | 能說明登入狀態在瀏覽器與伺服器之間如何維持。 |
