# W07 AI 協作紀錄

## 本週使用 AI 做了什麼
- 熟悉 `Event → Function → fetch() → HTTP/API → JSON → DOM`。
- 檔查 API資料載入後如何更新導覽、卡片與頁面內容。
- 協助準備期中展示及 Google 登入流程。

## 重要 Prompt
```text
請以小步驟說明fetch如何取得JSON，檔查HTTP status，
並將資料更新到DOM，不要一次重寫整個前端。
```

## AI 建議與我的處理
- **採用：** 先檔查事件觸發，再檔查fetch、response、JSON與DOM。
- **採用：** 使用 async／await處理API回應。
- **驗證：** 在DevTools Network檔查request與status，在Elements檔查畫面更新。
- **修正：** 展示環境跳轉localhost時，檔查OAuth callback與實際公開網址。

## 我學到的概念
- AJAX 不需要重新載入整個頁面。
- fetch成功不等於業務操作成功；仍需檔查 `response.ok`與後端回傳。
- 401、403、404與500代表不同的請求失敗原因。
