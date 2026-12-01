# W03 AI 協作紀錄

## 本週使用 AI 做了什麼
- 釐清 Uvicorn、ASGI、FastAPI、Node.js與Express的差異。
- 請 AI比較 HTTP 與 HTTPS。
- 依實際專案判斷伺服器啟動方式與公開部署方式。

## 重要 Prompt
```text
請比較Uvicorn、FastAPI與Express；不要假設我的專案一定使用Python。
再說明HTTP與HTTPS如何影響部署與登入資料。
```

## AI 建議與我的處理
- **採用：** 本專案使用 Node.js與Express，啟動方式為 `npm run dev`／`npm start`。
- **採用：** 正式公開應使用 HTTPS，並區分 Browser、Reverse Proxy與Backend。
- **拒絕：** 不依照 FastAPI範例直接套用 Uvicorn指令。
- **自行驗證：** 檢查 [server.js](../server.js)、[package.json](../package.json)與瀏覽器Network。

## 除錯與學到的概念
- 404、502、503代表不同失敗層級，不能只看瀏覽器畫面。
- 部署時需確認 port、公開路徑、callback URL與實際伺服器進程。
- HTTP request、server routing與HTTP response是公開網站的基本資料流。
