# W05 AI 協作紀錄

## 本週使用 AI 做了什麼
- 請 AI解釋 DOM、事件監聽與UI更新。
- 請 AI將互動拆成啟動、資料載入、render、UI state與event binding。
- 協助完成商品、訂單與賣家頁面的互動邏輯。

## 重要 Prompt
```text
請不要一次寫完整頁面。
請拆解Event、Function、DOM update與UI state。
並給我逐步測試方法。
```

## AI 建議與我的處理
- **採用：** `Event → Function → DOM`作為互動基本模型。
- **採用：** 使用 `querySelector()`、`textContent`、`classList`與事件監聽。
- **驗證：** 使用 DevTools Elements確認畫面是否真的更新。
- **修正：** 版面與Sidebar調整後重新檔查元素選取器與載入時機。

## 除錯經驗
畫面沒有更新時，依序檔查：
1. 事件是否發生；
2. function是否執行；
3. selector是否選到正確元素；
4. DOM是否真的修改；
5. CSS是否遮蔽或覆蓋結果。
