# W08 AI 協作紀錄

## 本週使用 AI 做了什麼
- 請 AI協助建立表單與前端驗證。
- 檔查 XSS風險及不安全的 `innerHTML`用法。
- 檔查前端驗證與後端驗證的責任差異。

## 重要 Prompt
```text
檢查會員、團購與設定表單有哪些欄位需要驗證。
請指出XSS風險，並建議使用textContent或安全DOM建立方式。
不要只依前端驗證來聲稱後端安全。
```

## AI 建議與我的處理
- **採用：** submit時使用 `preventDefault()`，驗證成功後再呼叫API。
- **採用：** 顯示使用者輸入時使用 `textContent`。
- **採用：** 團購名稱、規格、庫存、價格、圖片與截止時間由前後端共同驗證。
- **驗證：** 嘗試不合法欄位、繞過HTML validation及直接呼叫API的情境。

## 我學到的概念
- 前端驗證改善使用者體驗，但不能阻止DevTools、curl或Postman繞過。
- `innerHTML`會解析字串為HTML；不可信字串應使用純文字或sanitizer。
- 後端仍必須驗證資料、身分與權限。
