# W06 AI 協作紀錄

## 本週使用 AI 做了什麼
- 請 AI解釋 `async`／`await`、Promise與`fetch()`。
- 釐清 HTTP status、JSON、CORS、OAuth與Session。
- 協助完成註冊、登入、登出與登入狀態查詢。

## 重要 Prompt
```text
請以Event → Function → fetch → HTTP → JSON → DOM建立完整流程。
說明async、await、response.ok與response.json，但不要直接產生整個專案。
```

## AI 建議與我的處理
- **採用：** 使用 async／await呼叫Express API並更新DOM。
- **採用：** 檔查 HTTP response status與可讀錯誤訊息。
- **修正：** 展示環境登入後跳到localhost時，重新檔查Google redirect URI與公開網址。
- **修正：** 登入狀態偵測錯誤後補齣 `/api/auth/me`與前端同步邏輯。

## 除錯與資安
- 密碼不能明文保存，採用 Node.js `scrypt`雜湊。
- OAuth Secret、Session Secret與API key不得放入前端或Git。
- Browser端只透過Session Cookie維持登入，不直接保存密碼。
