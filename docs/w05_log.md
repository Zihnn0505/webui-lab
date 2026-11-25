# W05 學習紀錄

## 1. 本週工作與討論

### 1.1 完成其他頁面
- 完成 `commodity.html`、`order.html` 與 `seller.html` 的 HTML 結構及 CSS 樣式。

### 1.2 調整 Sidebar 與 Topbar
- 調整前：Topbar 僅位於主要內容區上方。
- 調整後：Topbar 橫跨 Sidebar 與主要內容區上方。

調整原因：
- 遵循常見的網站版面配置。
- 提升使用者體驗。

### 1.3 確認功能與資訊呈現方式
- 確認各頁面的功能內容與顯示方式。
- 調整頁面結構，讓使用者更容易理解資訊並進行操作。

## 2. 問題與解決方式

### Q1. 什麼是 JavaScript DOM？
JavaScript DOM（Document Object Model，文件物件模型）是瀏覽器將 HTML 文件轉換成的樹狀物件結構，讓 JavaScript 可以讀取、修改、新增或刪除網頁元素。

簡單來說，DOM 是網頁結構的物件化表示方式。每個標籤（例如 `div`、`button`、`img`）都會成為一個節點，JavaScript 可以透過這些節點操作頁面內容、樣式與互動。

常見操作包括：
- 取得元素：`document.getElementById()`
- 選取元素：`document.querySelector()`
- 修改文字：`element.textContent = ...`
- 修改樣式：`element.style.color = 'red'`
- 新增元素：`document.createElement()`

透過 DOM，網站便能回應使用者操作、更新資料或切換頁面內容，而不只是呈現靜態畫面。

## 3. 學習心得
- 受到 WiseLing 的 UI 風格啟發，並結合使用者情境，重新調整 Sidebar 與 Topbar 的版面配置。
- 了解 JavaScript 函式的運作流程，以及如何透過 DOM 操作網頁元素。
- 對前端頁面結構與互動邏輯有更清楚的理解。
- 透過 [web_presentation.md](web_presentation.md) 中的 interaction 架構，了解互動流程中 function 與 DOM 的運作順序。
