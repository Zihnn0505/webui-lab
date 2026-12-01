# W10 學習紀錄

## 1. 本週 Project Goal
- 理解 Cookie、LocalStorage 與 SessionStorage 的差異。
- 完成本專案的瀏覽器狀態與伺服器 Session 流程。
- 分析 Cookie、跨子網域與 CSRF 的風險。

## 2. 本週完成

- [x] Express Session 使用 `webui.sid` 保存登入狀態。
- [x] Session Cookie 設定 `HttpOnly=true`、`SameSite=Lax`、最大存活時間一日。
- [x] 正式環境可由 `NODE_ENV=production` 將 Cookie 設為 `Secure`。
- [x] 登入資訊由 `/api/auth/me` 回傳，不把 Session ID 顯示在頁面。
- [x] 設定頁的收件資訊存於瀏覽器 `localStorage`，並以使用者 ID 區分。
- [x] 登出會呼叫伺服器銷毀 Session，而非只刪除畫面。
- [ ] 補 Application／Network 中 Cookie 傳送與登出失效的截圖。

## 3. 問 AI 的三個重要問題

### Q1：Cookie、LocalStorage 與 SessionStorage 有何差異？
- **Prompt：** 比較保存位置、容量、分頁行為、自動隨 request 傳送及常見用途。
- **AI 建議摘要：** Cookie 可自動附帶 HTTP request；LocalStorage／SessionStorage 需 JavaScript 讀寫且不會自動送出。
- **驗證方法：** 在 DevTools Application 查看資料，並觀察 Network 的 Cookie 與 API request。
- **最後採用／修改／拒絕：** Session 用 Cookie 維持；收件預設值使用 localStorage；暫不使用 SessionStorage 保存登入資料。

### Q2：為何 Cookie 要設定 HttpOnly、SameSite 與 Secure？
- **Prompt：** 解釋三個屬性的用途與限制。
- **AI 建議摘要：** HttpOnly 降低 JavaScript 直接讀取 Cookie 的風險；SameSite 限制跨站附帶；Secure 限制 HTTPS 傳送。
- **驗證方法：** 檢查 [server.js](../server.js) 的 session cookie 設定與瀏覽器 Application。
- **最後採用／修改／拒絕：** 採用 HttpOnly 與 SameSite=Lax；正式部署才啟用 Secure。

### Q3：CSRF 如何利用已登入的瀏覽器？
- **Prompt：** 為什麼攻擊網站可能誘使瀏覽器送出帶 Cookie 的請求？
- **AI 建議摘要：** Cookie 可由瀏覽器自動附帶；伺服器若只靠 Cookie 判斷身分，可能執行非使用者本意的操作。
- **驗證方法：** 分析修改資料 API 是否為 POST／PATCH／PUT／DELETE，並確認來源與授權。
- **最後採用／修改／拒絕：** 使用 SameSite=Lax；若未來跨站架構擴大，再加入 CSRF Token 與 Origin 檢查。

## 4. Web Concept of the Week

HTTP 本身是無狀態協定。Session ID Cookie讓伺服器找到之前建立的登入 Session；LocalStorage 則只保存瀏覽器資料，不會被瀏覽器自動帶到 API。

Cookie Domain 決定哪些主機可收到 Cookie；Path 決定哪些網址可送出；HttpOnly 不能防止伺服器收到 Cookie。

本專案使用：

```text
Login
  → server 建立 Session
  → Set-Cookie: webui.sid
  → 瀏覽器自動附帶 Cookie
  → /api/auth/me 取得登入者
  → localStorage 保存收件預設值
```

## 5. Debugging Record

### Problem
切換帳號或登入後，部分頁面偶爾把使用者判定為未登入。

### Error / symptom
商品加入購物車或下單時無法偵測新的登入狀態。

### Root cause
前端較早發出的 `/api/auth/me`請求結果可能覆蓋較晚登入產生的狀態；部分頁面只監聽事件而沒有讀取初始化狀態。

### How I found it
檢查 [js/auth.js](../js/auth.js) 與商品頁初始化順序，並追蹤 `authStateVersion` 與 `auth:user-changed`。

### Fix
加入過期請求防護，並讓商品頁初始化時同步目前 `window.authState`；相關修復記錄於 commit `7b867b7 fix:login status detect`。

## 6. Security Check

- Session Cookie 不應設定過廣的 Domain；目前使用預設 host-only範圍。
- LocalStorage 不適合保存密碼、Session ID、JWT 或 API secret。
- 登出要由伺服器失效 Session，不能只清除前端畫面。
- 修改資料 API 需要驗證登入與操作權限。
- 公用電腦應主動登出，並清除瀏覽器工作階段。

## 7. Reflection

- **AI 最有幫助的地方：** 協助理解 Cookie、自動附帶、Domain、LocalStorage 與 CSRF 的資料流。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 曾需要自行修正前端狀態同步問題，不能只信任伺服器 Session 正確就認為前端一定正確。
- **如果下次自己做，我會：** 同時追蹤 server session、browser cookie 與前端 state 的三層同步。

## 8. Git 與驗證證據

- `286a3a2 adjust:setting&json data`
- `7b867b7 fix:login status detect`
- 建議新增：`W10: verify cookie and session state`。

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | Cookie與登入同步需補實際 DevTools 證據。 |
| HTML／CSS／JS 基礎 | 已使用 localStorage、Cookie 與 DOM 狀態。 |
| Web concepts | 已理解 HTTP 無狀態、Session、Cookie 與 storage。 |
| Code readability | 登入狀態邏輯集中於 auth.js／server.js。 |
| Git discipline | 修復已有 commit，需補規範化週次訊息。 |
| Debugging evidence | 已記錄異步狀態覆蓋的根因與修正。 |
| Security awareness | 已檢查 HttpOnly、SameSite、Secure 與 CSRF風險。 |
| AI literacy | 已區分 AI 建議與實際程式中的三層狀態。 |
| Technical explanation | 能說明登入、Cookie、Session 與瀏覽器 storage 的流程。 |
