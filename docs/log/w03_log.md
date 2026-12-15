# W03 學習紀錄

## 1. 本週 Project Goal
- 了解瀏覽器、HTTP／HTTPS、Web Server 與公開部署之間的流程。
- 使用 Node.js／Express 提供網站與 API，而不是混用未安裝或未啟動的伺服器。
- 確認同一個 port 可同時提供靜態頁面與 API。

## 2. 本週完成

- [√] 使用 [server.js](../server.js) 以 Express 提供 HTML、CSS、JavaScript 與 API。
- [√] 使用 [package.json](../package.json) 的 `npm run dev`／`npm start` 啟動服務。
- [√] 確認預設服務埠號為 `7777`。
- [√] 本機開發時可透過 `http://localhost:7777` 查看網站。
- [ ] 補截圖或紀錄實際公開部署網址及驗證結果。

## 3. 問 AI 的三個重要問題

### Q1：Uvicorn 在這個專案中扮演什麼角色？
- **Prompt：** 比較 Uvicorn、FastAPI、Node.js Express 的執行關係。
- **AI 建議摘要：** Uvicorn 是 ASGI server，通常執行 Python FastAPI；Express 則是 Node.js Web Framework。
- **我原本不知道什麼：** 終端機伺服器與網站應用程式是不同層次。
- **驗證方法：** 檢查專案啟動指令與 `server.js`、[server.py](../../python/server.py)。
- **最後採用／修改／拒絕：** 使用 Node.js Express 作為目前可執行的主要服務；若使用 FastAPI，才需要啟動 Uvicorn。

### Q2：HTTP 與 HTTPS 有什麼差異？
- **Prompt：** 為什麼正式網站應使用 HTTPS？
- **AI 建議摘要：** HTTPS 使用 TLS 加密資料與驗證伺服器身分；HTTP 沒有傳輸加密。
- **我原本不知道什麼：** HTTPS 保護傳輸過程，但仍需正確處理密鑰、Cookie 與授權。
- **驗證方法：** 在正式部署環節檢查網址協定、憑證與登入 Cookie。
- **最後採用／修改／拒絕：** 正式環境的 OAuth redirect URI 與密鑰設定應使用 HTTPS；展示環節的 localhost 保留本機例外。

### Q3：為什麼瀏覽器會得到 404、502 或 503？
- **Prompt：** 如何區分靜態資源不存在、上游服務停止與反向代理設定錯誤？
- **AI 建議摘要：** 404 通常代表路徑或檔案找不到；502／503 通常偏向代理或上游服務不可用。
- **我原本不知道什麼：** 狀態碼代表請求鏈中不同階段的失敗。
- **驗證方法：** 使用瀏覽器 DevTools Network 查看請求 URL、status 與 response。
- **最後採用／修改／拒絕：** 驗證時先確認 URL、實際監聽 port 與服務是否正在執行。

## 4. Web Concept of the Week

瀏覽器透過 HTTP request 請求資源；server 接收 request、執行路由或靜態檔案處理，再回傳 HTTP response。

本專案的架構可簡化為：

```text
Browser → http://localhost:7777 → Express → HTML/CSS/JS 或 /api/* → JSON
```

部署服務除了讓程式可從網路存取，也需要處理 HTTPS、路徑前綴、環境變數與反向代理。

## 5. Debugging Record

### Problem
若開啟網站卻看到舊服務、404 或連線失敗，需要判斷是 port、路徑或伺服器程序問題。

### Error / symptom
- 網頁無法載入或一直指向錯誤的 localhost。
- CSS／JavaScript／圖片可能因路徑或公開目錄設定載入失敗。

### Root cause
- 可能由伺服器未啟動、port 被占用、錯誤目錄或部署反向代理設定造成。

### How I found it
- 檢查終端機啟動訊息，並使用瀏覽器 DevTools Network 檢查資源 URL 與 status code。

### Fix
- 使用專案指定的 `npm run dev` 啟動；確認 `7777` 未被其他程序占用。
- 實際公開部署時設定正確的 base path 與 HTTPS callback。

## 6. Security Check

- 不要在公開前端程式或文件中寫入 Session Secret、OAuth Secret 或 API key。
- 正式部署應啟用 HTTPS。
- CORS、Cookie 與 OAuth redirect URI 都要只允許實際需要的來源或網址。
- `.env` 不應提交到 Git；重啟伺服器前應確認環境變數存在且有效。

## 7. Reflection

- **AI 最有幫助的地方：** 協助釐清 HTTP、伺服器、反向代理與部署名詞。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 不應直接把 AI 提到的 Uvicorn 套用到目前的 Express 專案。
- **如果下次自己做，我會：** 先確認執行方式與啟動入口，再比較 status code 與 Network 請求。

## 8. Git 與驗證證據

- `package.json` 提供本地啟動命令，應在終端機執行並記錄成功輸出。
- 建議 commit：`W03: add Express public deployment setup`。
- 公開部署後補公開網址、HTTPS 狀態、瀏覽器載入截圖與本機／正式環境差異。

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需保存實際啟動與瀏覽器載入證據。 |
| HTML／CSS／JS 基礎 | 靜態資源由 Express 提供；需確認各資源在 DevTools 載入成功。 |
| Web concepts | 已能解釋 HTTP、HTTPS、server 與 port。 |
| Code readability | 啟動設定集中於 `package.json` 與 `server.js`。 |
| Git discipline | 需補本週至少三次或規範化 commit。 |
| Debugging evidence | 需記錄實際 404／502／503 與修正。 |
| Security awareness | 已注意密鑰、HTTPS 與部署來源限制。 |
| AI literacy | 已比較 AI 建議與實際技術棧，不盲目套用 FastAPI 指令。 |
| Technical explanation | 能說明瀏覽器到伺服器的資料與 response 流程。 |
