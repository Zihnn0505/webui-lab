# W03 AI 協作紀錄

> 以下問題與回答整理自 W03 週誌；現有聊天資料沒有保存完整逐字對話。

## 本週使用 AI 協助的主題

- 釐清 Uvicorn、FastAPI、Node.js 與 Express 的差異。
- 了解 HTTP／HTTPS 與網站公開部署。
- 排查公開網址、資源路徑及伺服器執行問題。

## 問題與解答

### Q1：Uvicorn 在這個專案中的角色是什麼？

**整理後的提問：**
Uvicorn 是什麼？目前專案使用 Node.js／Express，是否需要用 Uvicorn 啟動？

**解答：**
Uvicorn 是 Python ASGI Web Server，常用來執行 FastAPI 等 ASGI 應用程式。此專案使用 Node.js 與 Express 提供網站和 API，因此不需要用 Uvicorn 啟動；應依照 `package.json` 的 scripts 執行。

### Q2：HTTP 和 HTTPS 有什麼差異？

**整理後的提問：**
HTTP 與 HTTPS 在傳輸保護及正式網站用途上有什麼不同？

**解答：**
HTTP 不會加密傳輸內容；HTTPS 使用 TLS 保護瀏覽器與伺服器之間的傳輸，並協助驗證伺服器身分。正式環境傳送登入或個人資料時應使用 HTTPS。HTTPS 不會取代伺服器端的輸入驗證、權限檢查或密鑰管理。

### Q3：部署時遇到 404、502 或 503，應先檢查什麼？

**整理後的提問：**
網站或資源無法載入時，如何判斷是路徑錯誤還是伺服器／代理服務問題？

**解答：**
先確認伺服器是否啟動、port 是否正確，再用 DevTools Network 查看請求 URL、status 與回應。404 常與路徑或資源不存在有關；502／503 則常見於反向代理或上游服務不可用，但仍應依伺服器日誌確認原因。

## 我採用的做法與學到的事

- 以 [server.js](../../server.js) 與 [package.json](../../package.json) 確認實際技術棧及啟動方式。
- 不將 FastAPI／Uvicorn 的範例直接套用到 Express 專案。
- 用 Network 與伺服器輸出共同定位部署問題，不只憑瀏覽器錯誤畫面判斷。
