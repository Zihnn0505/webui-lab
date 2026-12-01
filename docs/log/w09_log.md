# W09 學習紀錄

## 1. 本週 Project Goal
- 理解 Authentication 與 Authorization 的差異。
- 說明 Google OAuth 2.0／OIDC 登入流程。
- 確認本專案採用 Session，而不是 JWT。
- 列出登入、個資與權限相關的資安風險與限制。

## 2. 本週完成

- [x] 實作一般註冊／登入與 Google 登入。
- [x] 使用 Express Session 維持登入狀態。
- [x] 登入後取得目前使用者資料的 `/api/auth/me`。
- [x] 登出可終止目前 Session。
- [x] 賣家權限依 allowlist 與伺服器授權檢查限制。
- [x] 說明密碼雜湊、Cookie 與個資保存方式。
- [ ] 補完整 401／403、Cookie 屬性與登出失效驗證紀錄。

## 3. 問 AI 的三個重要問題

### Q1：Authentication 與 Authorization 有什麼差？
- **Prompt：** 區分「確認你是誰」與「確認你能做什麼」。
- **AI 建議摘要：** Authentication 是身分驗證；Authorization 是權限判斷。
- **我原本不知道什麼：** 登入成功不代表可以管理賣家商品或所有訂單。
- **驗證方法：** 未登入、一般 buyer、賣家 allowlist 帳號分別呼叫賣家 API。
- **最後採用／修改／拒絕：** API 同時檢查登入與賣家權限。

### Q2：OAuth、OIDC、Session 與 JWT 哪裡不同？
- **Prompt：** 請比較 Google 登入協定與登入狀態儲存方式。
- **AI 建議摘要：** OAuth 2.0 管理授權；OIDC 提供身分資訊；Session 與 JWT 是維持或攜帶登入狀態的方式。
- **我原本不知道什麼：** Google 登入不等於本專案直接使用 Google 的 JWT。
- **驗證方法：** 追蹤 Google callback、伺服器建立 Session 與後續 API request。
- **最後採用／修改／拒絕：** 本專案採用 Express Session，未實作直接使用 JWT 的登入機制。

### Q3：Token 是否等於加密？
- **Prompt：** JWT、Signature、Payload 與 Encryption 有何差異？
- **AI 建議摘要：** JWT 常包含簽章，能驗證是否遭竄改，但預設 Payload 不一定加密。
- **我原本不知道什麼：** 有簽章不代表資訊不可讀；也不應把密碼放入 token。
- **驗證方法：** 檢查實際專案是否發行或解析 JWT；目前只需驗證結果為 Session。
- **最後採用／修改／拒絕：** 明確區分此專案的 Session 與教學概念中的 JWT，不混用名詞。

## 4. Web Concept of the Week

本專案 Google 登入流程：

```text
使用者點擊 Google 登入
  → 導向 Google 授權
  → Google callback 至 Express
  → 驗證 OAuth 回傳與 Email
  → 建立或連結使用者
  → 建立 Express Session
  → HttpOnly SameSite Cookie
  → 後續 API 查詢目前登入者與權限
```

本專案重點：

| 名稱 | 本專案實作 |
|---|---|
| Authentication | 一般密碼登入、Google OAuth、`/api/auth/me` |
| Authorization | buyer／賣家 allowlist、伺服器管理團購與賣家頁面 |
| Session | Express Session 儲存登入資訊 |
| Token | 使用教學概念比較 JWT；本專案未以 JWT 維持登入 |
| Cookie | HttpOnly、SameSite=Lax |

## 5. Debugging Record

### Problem
登入成功後前端可能仍顯示未登入，或錯誤環境的 OAuth callback 無法連回網站。

### Error / symptom
- `/api/auth/me` 回傳目前使用者或未登入。
- OAuth callback 被導向 localhost 或未授權 redirect URI。
- Cookie 未送達或前端無法讀取。

### Root cause
可能來自回傳欄位、Session 儲存、redirect URI、Port 或 Cookie 設定不一致。

### How I found it
- 檢查 DevTools Application／Cookies。
- 檢查 Network 的 `/api/auth/me` request與 response。
- 檢查 Google Console 與伺服器環境變數。

### Fix
- 修正登入狀態偵測；使 OAuth callback 與實際部署網址一致。
- 登出時清除／註銷 Session。

## 6. Security Check

- 密碼使用 `scrypt` 雜湊，不以明文保存。
- Session Cookie 使用 `HttpOnly`；前端 JavaScript 不可讀取 Session Cookie。
- Demo Session 儲存在記憶體，伺服器重啟後失效。
- JWT 若未來使用，需設定簽章密鑰、exp、撤銷機制與最小化 payload。
- Seller API 與頁面需由伺服器檢查權限。
- 個資資料應最小化蒐集，並對姓名、Email、電話與地址提供告知、查詢、更正與刪除流程。
- 正式上線應使用 HTTPS、持久化 Session／資料庫、Email 驗證與安全金鑰管理。
- 不要把密碼、OAuth Secret、Session Secret 或個人資料 commit 到 Git。

## 7. Reflection

- **AI 最有幫助的地方：** 協助區分 OAuth、OIDC、Session、JWT 與身分／權限概念。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 有時會把第三方登入與本機 Session 實作混為一談；實際程式與流程需逐步確認。
- **如果下次自己做，我會：** 先畫 OAuth callback 與 Session 生命週期，再寫程式並逐一驗證 401、403、登出與 Cookie。

## 8. Git 與驗證證據

- `001034f 2026-10-16 add:login system`
- `b0a7431 2026-10-16 add:login system`
- `5487da6 2026-10-27 adjust:access permission`
- `5f5422b 2026-10-27 add:sign in with google`
- `7b867b7 2026-11-30 fix:login status detect`

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需補一般登入、Google 登入、登出與權限拒絕測試。 |
| HTML／CSS／JS 基礎 | 登入表單與按鈕已有 DOM／fetch 實作。 |
| Web concepts | 已理解 OAuth、OIDC、Session、JWT、401／403 與 Cookie。 |
| Code readability | 登入與權限邏輯集中於 server／API；需補關鍵函式說明。 |
| Git discipline | 已有 login／OAuth／permission commit；需補規範化週次訊息。 |
| Debugging evidence | 需補 OAuth callback、Cookie 與 `/api/auth/me` Network 證據。 |
| Security awareness | 已實作密碼雜湊、HttpOnly Cookie、權限檢查與密鑰排除。 |
| AI literacy | 能辨識 Session 與 JWT 差異並拒絕不符合專案的建議。 |
| Technical explanation | 能完整說明登入後的身分與授權流程。 |
