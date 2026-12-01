# W12 學習紀錄

## 1. 本週 Project Goal
- 完成部署前資安檢查。
- 確認 HTTPS、環境變數、CORS、權限、個資與公開 URL。
- 準備可展示、可重現且不包含測試密鑰的專案。

## 2. 本週完成

- [x] Express 啟動時要求至少 32 字元的 `SESSION_SECRET`。
- [x] `.gitignore` 排除 `.env*`；保留不含密鑰的 [.env.example](../.env.example)。
- [x] OAuth、Session 與資料庫／付款密鑰不應存在前端程式。
- [x] 賣家功能由後端 allowlist 與 session 權限檔查。
- [x] 前端目前使用同源 API；Production CORS 若跨域需另行設定。
- [x] 記憶體 Session會在伺服器重啟後失效，正式部署需持久化存儲。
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

- [ ] Frontend／API 使用 HTTPS
- [ ] 無 Mixed Content
- [ ] `SESSION_SECRET` 於部署平台設定且長度足夠
- [ ] `.env` 未提交
- [ ] Google OAuth callback為正式 HTTPS URL
- [ ] Frontend 無 private secret
- [ ] Production CORS無不必要 `*`
- [ ] Seller／訂單 API有Authentication與Authorization
- [ ] Console 無重大 error、token 或 password
- [ ] Application 無Session secret或不必要個資
- [ ] 公開 URL 可瀏覽及操作核心流程

## 9. Git 與驗證證據

- `.gitignore` 已排除 `.env*`。
- [.env.example](../.env.example) 保留變數名稱與 localhost callback，不含真實密鑰。
- 建議最終 commit：`W12: complete deployment security review`。
