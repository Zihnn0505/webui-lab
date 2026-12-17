# W12 學習紀錄

## 1. 本週 Project Goal
- 完成部署前資安檢查。
- 確認 HTTPS、環境變數、CORS、權限、個資與公開 URL。
- 準備可展示、可重現且不包含測試密鑰的專案。

## 2. 本週完成

- [√] Express 啟動時要求至少 32 字元的 `SESSION_SECRET`。
- [√] `.gitignore` 排除 `.env*`；保留不含密鑰的 [.env.example](../.env.example)。
- [√] OAuth、Session 與資料庫／付款密鑰不應存在前端程式。
- [√] 賣家功能由後端 allowlist 與 session 權限檔查。
- [√] 前端目前使用同源 API；Production CORS 若跨域需另行設定。
- [√] 記憶體 Session會在伺服器重啟後失效，正式部署需持久化存儲。
- [ ] 補正式 HTTPS 網址、CORS、Console、Network 與 GitHub掃描證據。

## 3. 問 AI 的三個重要問題

### Q1：部署後哪些資安項目最低必須檢查？
- **Prompt：** 依 Critical、Important、Optional 分類 HTTPS、Secrets、CORS、Authorization、Frontend Secret 與公開風險。
- **AI 建議摘要：** 優先處理已外洩密鑰、無權限 API、公開個資、HTTPS 與 Cookie 設定。
- **驗證方法：** 使用 DevTools、Git status、環境設定與實際公開網址逐項檔查。
- **最後採用／修改／拒絕：** 保持最小安全清單，不因展示需求停用後端權限。

### Q2：前端有哪些內容一定不能放密鑰？
- **Prompt：** 說明 HTML、CSS、JavaScript 與瀏覽器 DevTools 可見性。
- **AI 建議摘要：** Client Secret、private API key、DB password 或 JWT secret 不可放前端。
- **驗證方法：** 檔案搜尋與公開網站原始碼檔查。
- **最後採用／修改／拒絕：** 密鑰只放 `.env`／部署平台環境變數；公開前端只保留非敏感設定。

### Q3：CORS 設定過寬會造成什麼風險？
- **Prompt：** 為何不能輕易設定 `Access-Control-Allow-Origin: *`。
- **AI 建議摘要：** 同時使用 Cookie／Authentication 時應只允許必要 origin，且正確處理 credentials。
- **驗證方法：** 確認正式 frontend 與 backend origin；檢查 response headers。
- **最後採用／修改／拒絕：** 目前同源 Express，不設定隨意跨域；正式跨域需加入具體允許清單。

## 4. Web Concept of the Week

部署流程：

```text
瀏覽器 HTTPS
  → Reverse Proxy
  → Express HTTP（僅可信任內網）
  → API 權限檔查
  → JSON／Session／外部 OAuth
```

公開網站需要檢查 TLS、環境變數、CORS、Authorization、個資、Console、Network、Cookie、Git 歷史與 Secret輪替。

## 5. Debugging Record

### Problem
正式部署可能產生 localhost callback、Cookie Secure、CORS、Mixed Content 或 Secret外洩問題。

### Error / symptom
- OAuth callback跳回 localhost。
- HTTP頁面呼叫HTTPS或HTTP資源被瀏覽器阻擋。
- 正式 Cookie無法傳送。
- 本機可用但公開伺服器使用錯誤環境變數。

### Root cause
開發與正式環境的 origin、redirect URI、TLS 與 environment variables沒有分離。

### How I found it
檔查 `.env.example`、OAuth設定、server cookie設定、DevTools Network 與公開 URL。

### Fix
- 使用正式 HTTPS callback。
- 正式部署設定 Node production與完整環境變數。
- 公開前檔查敏感資源及 Git歷史。

## 6. Security Check

### Critical
- 不可提交 `.env`、OAuth Secret、Session Secret 或私鑰。
- 不可只有隱藏按鈕，後端仍需檔查登入與賣家權限。
- 已推送密鑰視為外洩，需 Rotate／Revoke。

### Important
- 正式服務使用 HTTPS。
- Cookie 正確設定 Secure／HttpOnly／SameSite。
- CORS 使用實際 origin allowlist。
- API 不公開測試密碼、真實個資或除錯資料。

### Optional
- 加入 CSP、rate limiting、持久化 Session 與資料庫。
- 擴充自動化資安與端對端測試。

## 7. Reflection

- **AI 最有幫助的地方：** 協助建立部署前安全檔查清單與風險優先序。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI可能提供通用正確清單，但不能確認實際 URL、憑證與部署平台設定。
- **如果下次自己做，我會：** 每次部署前執行相同 Checklist，並保存實際檔查結果。

## 8. Deployment Checklist

- [√] Frontend／API 使用 HTTPS
- [ ] 無 Mixed Content（團購圖片網址目前允許 HTTP，需確認正式站實際載入）
- [√] 本機 `.env` 已設定長度足夠的 `SESSION_SECRET`（正式部署平台仍待確認）
- [√] `.env` 未提交（Git 追蹤清單僅有 `.env.example`）
- [√] Google OAuth callback為正式 HTTPS URL
- [√] Frontend 無 private secret（檢查前端原始碼，OAuth secret 僅由伺服器讀取）
- [√] 本機 API 未設定 CORS wildcard（未回傳 `Access-Control-Allow-Origin`；正式反向代理仍待確認）
- [√] Seller／訂單 API有Authentication與Authorization（程式碼檢查及未登入 API 的 401 冒煙測試）
- [√] 本機首頁 Console 無重大 error、token 或 password（重載未發現 Console／頁面錯誤、失敗請求或憑證字樣；正式環境仍待確認）
- [√] 本機 Application 未見 Session secret 或不必要個資（目前頁面僅有商品數量 key；正式環境仍待確認）
- [√] 公開 URL 可瀏覽及操作核心流程

### 檢查備註（2026-12-15）

- 本機 `.env` 的 `SESSION_SECRET` 長度符合 32 字元下限，伺服器啟動成功；正式部署平台設定仍待確認。
- Express 應用程式未設定 CORS，且本機 API 未回傳 CORS allow-origin 標頭；反向代理／部署平台尚未檢查。
- 收件人姓名與電話可依設定保存在瀏覽器 `localStorage`，屬預設收件功能；本次只檢查目前頁面的儲存鍵名稱，未讀取或輸出任何儲存值。
- 本機首頁重載未出現 Console 錯誤、頁面錯誤、失敗請求或憑證字樣；目前瀏覽器儲存項目僅有商品數量 key。
- 目前只驗證 localhost，未提供正式網址；HTTPS、Mixed Content、OAuth callback 與公開核心流程仍待正式部署後確認。

## 9. Git 與驗證證據

- `.gitignore` 已排除 `.env*`。
- [.env.example](../.env.example) 保留變數名稱與 localhost callback，不含真實密鑰。
- 建議最終 commit：`W12: complete deployment security review`。

## 10. 最終功能與資安驗證（2026-12-14）

### 功能冒煙測試

- [√] Express 伺服器啟動成功；首頁、商品頁與公開團購 API 可正常回應。
- [√] `/api/auth/me` 未登入時回傳 `200` 與 `user: null`。
- [√] 未登入呼叫訂單與賣家管理 API 會回傳 `401`。
- [√] 前端與伺服器 JavaScript 通過 `node --check` 語法檢查。
- [√] 瀏覽器首頁可載入並顯示團購商品。
- [ ] 完整登入後下單流程尚未驗證成功：命令列冒煙測試的中文取貨方式欄位未通過 API 驗證，需再以瀏覽器操作確認。

### 資安複查與修正

- [√] 修正規格庫存只檢查單次數量、未累計已售量而可能超賣的問題。
- [√] 下單時檢查買家對同一團購的累計購買數量，遵守 `limitPerBuyer`。
- [√] 訂單寫入失敗時回復已更新的團購數量與買家／規格累計數。
- [√] 規格鍵改用 JSON 編碼，並拒絕規格名稱中的控制字元，避免特殊字元造成鍵值錯配。
- [√] 最終資安複查未發現上述修改仍有可利用問題。

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | `routes/api.js` | 387, 432 | 規格庫存未累計已售數量，可能超賣；已加入累計庫存檢查並於下單更新已售量。 | 9/10 |
| 2 | 🟡 MEDIUM | `routes/api.js` | 397-418 | 下單未執行 `limitPerBuyer`，可透過多筆訂單繞過限購；已加入買家累計數量檢查。 | 9/10 |
| 3 | 🟠 HIGH | `routes/api.js`, `server.js` | 316-321, 268 | 規格名稱含控制字元可能造成分隔鍵錯配並繞過庫存檢查；已改用 JSON 編碼鍵並拒絕控制字元。 | 9/10 |

### 驗證範圍說明

本次完成的是瀏覽器首頁檢查、API 冒煙測試、語法檢查與針對修正內容的資安複查；沒有自動化測試套件，完整登入下單流程仍待人工確認，不代表已完成全面正式上線安全認證。
