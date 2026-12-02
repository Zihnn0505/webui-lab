# W06 AI 協作紀錄

> `async / await` 的追問可由先前聊天紀錄查得；其他內容依 W06 週誌及專案實作整理。

## 本週使用 AI 協助的主題

- 了解 `async`、`await`、Promise 與 `fetch()`。
- 串接註冊、登入與登入狀態 API。
- 確認 HTTP status、JSON 解析與錯誤處理。

## 問題與解答

### Q1：`async` 和 `await` 是什麼？

**先前聊天中的追問：**「問題三是什麼」；接著要求「幫我補上解答」。

**當時釐清的題目：** W06 週誌中的問題三是「`async / await` 是什麼？」

**解答：**
`async` 用來宣告非同步函式，呼叫後會回傳 Promise；`await` 可在 `async` 函式中等待 Promise 完成，再繼續執行後續程式。以 `fetch()` 為例，通常先等待 HTTP response，再等待 `response.json()` 完成。仍須檢查 `response.ok`，並處理網路或解析錯誤。

### Q2：前端如何把 API 回傳資料更新到頁面？

**整理後的提問：**
請用 `Event → Function → fetch → HTTP → JSON → DOM` 說明資料從使用者操作到畫面更新的流程。

**解答：**
使用者事件觸發函式，函式透過 `fetch()` 發送 HTTP request；取得 response 後先檢查 status，再解析 JSON，最後依資料更新 DOM。每一步都可能失敗，因此需顯示可理解的錯誤，而不是假設請求必定成功。

## 我採用的做法與學到的事

- 使用 async／await 處理 API 呼叫，並檢查 HTTP 狀態與錯誤訊息。
- 登入狀態由伺服器 Session 維持；前端透過 `/api/auth/me` 取得目前使用者。
- W06 週誌另記錄 Google 登入曾回到錯誤 localhost 網址；這類 callback 問題需依實際部署環境核對 URI，詳見 [w07_ai.md](./w07_ai.md)。
