# W05 AI 協作紀錄

> 以下問答依 W05 週誌與 `web_presentation.md` 整理；當時完整聊天逐字稿未保存。

## 本週使用 AI 協助的主題

- 了解 JavaScript DOM 與事件處理。
- 整理商品、訂單及賣家頁面的互動流程。
- 以小步驟測試事件是否真的更新畫面。

## 問題與解答

### Q1：什麼是 JavaScript DOM？

**整理後的提問：**
瀏覽器中的 DOM 是什麼？JavaScript 如何透過 DOM 改變頁面？

**解答：**
瀏覽器會把 HTML 文件建立成樹狀的物件結構，也就是 DOM。JavaScript 可以透過 `querySelector()` 等方法取得節點，再修改文字、屬性、class，或建立與移除元素，讓頁面能回應使用者操作。

### Q2：一次互動中的 Event、Function 與 DOM 更新如何連接？

**整理後的提問：**
點擊商品或按鈕之後，如何追蹤事件是否觸發、函式是否執行，以及 DOM 是否真的改變？

**解答：**
常見流程是 `Event → Listener → Function → DOM Update`。除錯時可依序確認 listener 綁定的元素、事件是否發生、函式有沒有執行、選取器是否正確，以及更新後的 DOM 是否被 CSS 隱藏或覆蓋。

## 我採用的做法與學到的事

- 依功能將 JavaScript 拆分到不同模組，降低單一檔案的複雜度。
- 使用 DevTools Elements 和 Console 驗證實際行為，不只閱讀程式碼推測結果。
- 顯示動態文字時優先使用 `textContent`，不直接將不可信內容當 HTML 插入。
