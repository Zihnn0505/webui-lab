# W05 學習紀錄

## 1. 本週 Project Goal
- 完成商品、訂單與賣家頁面互動。
- 練習 JavaScript DOM 操作與事件處理。
- 建立可追蹤的流程：`Event → Function → DOM Update`。

## 2. 本週完成

- [x] 完成 `commodity.html`、`order.html` 與 `seller.html` 的 HTML／CSS。
- [x] 調整 Sidebar 與 Topbar 的版面配置。
- [x] 使用 JavaScript 為頁面綁定互動事件。
- [x] 主要互動程式位於 [js](../js/)。
- [ ] 補一條完整互動流程的 debugging 與螢幕驗證紀錄。

## 3. 問 AI 的三個重要問題

### Q1：什麼是 DOM？
- **Prompt：** 以瀏覽器為例解釋 Document Object Model。
- **AI 建議摘要：** DOM 是瀏覽器將 HTML 建立成的節點樹；JavaScript 可讀取或修改節點。
- **我原本不知道什麼：** HTML 是來源文件，DOM 是瀏覽器執行後可操作的物件結構。
- **驗證方法：** 使用 DevTools Elements 與 Console 查看元素及文字是否更新。
- **最後採用／修改／拒絕：** 使用 `querySelector()`、`textContent` 與事件監聽建立互動。

### Q2：事件監聽應放在程式的哪個位置？
- **Prompt：** 請不要一次寫完整專案，拆解初始化、render 與 event binding。
- **AI 建議摘要：** DOM 建立後綁定事件；資料載入與畫面渲染分成小函式。
- **驗證方法：** 在瀏覽器操作按鈕，確認 callback 是否執行。
- **最後採用／修改／拒絕：** 依功能拆成不同 [js](../js/) 檔案。

### Q3：DOM 更新失敗時如何除錯？
- **Prompt：** 若元素存在但畫面沒有更新，應依序檢查什麼？
- **AI 建議摘要：** 檢查事件是否觸發、函式是否執行、選取器是否正確、資料是否更新。
- **驗證方法：** 使用斷點或 `console.log()` 驗證每一層流程。
- **最後採用／修改／拒絕：** 不只看錯誤訊息；對照 Elements 與 Network 兩種實際結果。

## 4. Web Concept of the Week

DOM 是瀏覽器提供的樹狀物件結構。

本週核心模型：

```text
使用者操作
  → addEventListener
  → JavaScript function
  → 修改 text / class / attribute / element
  → DOM 更新
  → 瀏覽器畫面更新
```

常見操作包括 `querySelector()`、`textContent`、`classList`、`createElement()` 與 `append()`。

## 5. Debugging Record

### Problem
頁面結構調整後，部分 DOM 操作或 Sidebar 狀態未依預期呈現。

### Error / symptom
按鈕點擊後沒有畫面變化，或顯示錯誤資料。

### Root cause
可能來自選取器錯誤、元素尚未載入、事件重複綁定或資料格式不一致。

### How I found it
依序檢查 Console、Elements、事件是否觸發及 function 傳入資料。

### Fix
將 Sidebar 與頁面邏輯拆成獨立 JS，並用實際頁面驗證元素 ID 與事件。

## 6. Security Check

- 顯示使用者輸入時優先使用 `textContent`，避免直接把不可信字串放進 `innerHTML`。
- 前端隱藏按鈕不等於後端授權；賣家與訂單操作仍需伺服器驗證。
- DOM 操作不應洩漏密鑰或伺服器內部資料。

## 7. Reflection

- **AI 最有幫助的地方：** 協助把互動拆成事件、函式與 DOM 更新。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI 產出的程式可能選錯元素或忽略初始化時機。
- **如果下次自己做，我會：** 先確定元素何時存在，再綁定事件並逐層驗證 DOM。

## 8. Git 與驗證證據

- `931bd53 w05commit1-add commodity.html`
- `e4b3f18 w05commit2-commodity ui adjustment`
- `ae334e9 w05commit3-adjustment:commodity css`
- `717092a 2026-10-10 adjustment:UI of sidebar and topbar`
- 建議保留未來功能的小型 commit，而非一次大量提交。

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 每個按鈕與互動需列出實際預期／實際結果。 |
| HTML／CSS／JS 基礎 | 已建立 DOM 事件與頁面檔案；需補關鍵程式逐行解釋。 |
| Web concepts | 已理解 event、function、DOM 與瀏覽器繪製。 |
| Code readability | JS 已依功能拆檔；需確認重複函式與命名。 |
| Git discipline | 有多次 W05 commit，但 commit 訊息部分不完整。 |
| Debugging evidence | 需補 Console／Elements 實際輸出。 |
| Security awareness | 已注意 XSS 與前端權限限制。 |
| AI literacy | 已要求 AI 分解流程並以實際 DOM 驗證。 |
| Technical explanation | 能說明一條完整互動流程。 |
