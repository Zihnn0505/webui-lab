# W04 AI 協作紀錄

## 本週使用 AI 做了什麼
- 請 AI比較 Grid、Flexbox、position與RWD斷點。
- 討論 sidebar、topbar、主內容與卡片的版面責任。
- 請 AI協助手機版與桌面版版面調整。

## 重要 Prompt
```text
請依mobile-first設計團購平台版面。
不要重寫整份頁面，只針對sidebar、topbar、main和卡片提出最小修改。
```

## AI 建議與我的處理
- **採用：** Grid負責頁面區塊；Flexbox負責按鈕、文字與一維排列；gap處理間距。
- **採用：** 不只看桌面版，縮放視窗並檔查手機與平板狀態。
- **調整：** 將 Sidebar拆成獨立檔案並由JavaScript載入。
- **修正：** 發現手機版 Sidebar無法正常使用後，調整顯示／隱藏與版面尺寸。

## 我學到的概念
- RWD不是用固定寬度拼版面，而是讓版面依內容與裝置寬度調整。
- CSS共用樣式可提高一致性，但還需實機測試文字長度與溢出。
