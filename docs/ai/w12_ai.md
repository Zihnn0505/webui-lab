# W12 AI 協作紀錄

> 目前沒有可查到的 W12 專屬逐字聊天紀錄；以下問題依 `web.md` 部署前資安清單與專案設定整理。

## 本週使用 AI 協助的主題

- 整理公開部署前的 HTTPS、Secrets、CORS 與權限檢查。
- 區分前端可公開資訊與伺服器端機密。
- 盤點展示環境與正式服務的限制。

## 問題與解答

### Q1：公開部署前，哪些設定應先檢查？

**整理後的提問：**
部署網站前，如何檢查 HTTPS、環境變數、Cookie、API 權限與公開資料？

**解答：**
確認對外網站與 API 使用 HTTPS，密鑰透過環境變數設定，Cookie 依正式環境設定安全屬性，敏感 API 在伺服器端驗證身分與權限，並確認沒有公開測試帳密或個資。部署後還需實際檢查 Console、Network 與 Application 面板。

### Q2：哪些資訊不能放在前端程式？

**整理後的提問：**
HTML、CSS 與 JavaScript 會公開給瀏覽器，哪些設定應只保留在伺服器？

**解答：**
Client Secret、私有 API key、Session Secret、資料庫密碼與私鑰不能放在前端。應由伺服器從環境變數或部署平台的 Secret 設定讀取，並確認 `.env` 未提交到 Git；`.env.example` 只能放變數名稱與非敏感範例值。

### Q3：什麼時候需要 CORS？為什麼不應一律允許所有來源？

**整理後的提問：**
前端與 API 部署在不同 Origin 時，如何設定 CORS 才不會過度開放？

**解答：**
跨 Origin 的瀏覽器請求需符合伺服器的 CORS 回應設定。正式環境應只允許必要的前端 Origin，尤其是使用 Cookie 或認證資訊時，不應直接對所有來源開放。若前後端同源，則不需要為了形式額外放寬 CORS。

## 我採用的做法與學到的事

- [server.js](../../server.js) 要求 `SESSION_SECRET` 至少 32 個字元；正式環境另需確認 HTTPS 與 Secure Cookie。
- `.env.example` 不含真實密鑰；正式 OAuth callback 必須使用正確的公開 HTTPS 網址。
- 賣家權限由後端檢查，不只依賴前端隱藏按鈕。
- 正式部署 URL、CORS、Mixed Content 與 Secret 掃描仍需在部署環境實測；未驗證前不宣稱檢查完成。
