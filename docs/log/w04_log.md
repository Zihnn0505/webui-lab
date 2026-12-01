# W04 學習紀錄

## 1. 本週 Project Goal
- 完成首頁及主要版面配置。
- 使用 CSS 自訂版面，並分離 Sidebar、Topbar 與主要內容。
- 依 mobile-first 思想檢查手機、平板與桌機版面。

## 2. 本週完成

- [x] 完成首頁 HTML 結構與共用 CSS。
- [x] 將 Sidebar 與 Topbar 整合進主要版面。
- [x] 後續頁面沿用共同側邊欄與內容版面。
- [x] CSS 分散於 [css/style.css](../css/style.css) 等頁面與元件樣式。
- [ ] 補手機、平板、桌機三種斷點截圖與測試紀錄。

## 3. 問 AI 的三個重要問題

### Q1：Grid、Flexbox 與 position 各自負責什麼？
- **Prompt：** 為產品頁面配置 sidebar、topbar、卡片與按鈕，請比較版面工具。
- **AI 建議摘要：** Grid 管理二維頁面；Flexbox 管理一維排列；gap 與 position 用於細部間距或定位。
- **驗證方法：** 在瀏覽器縮放視窗並觀察版面是否維持可讀性。
- **最後採用／修改／拒絕：** 優先使用語意結構加 Grid／Flexbox，避免用固定 margin 拼版面。

### Q2：如何控制專案範圍？
- **Prompt：** 一學期內哪些功能最重要？
- **AI 建議摘要：** 先做 MVP，將完整支付與大規模資料庫納入未來開發。
- **驗證方法：** 對照實際頁面與使用者流程。
- **最後採用／修改／拒絕：** 暫不串接支付閘道，資料暫存在 JSON。

### Q3：如何讓版面保持一致？
- **Prompt：** 如何建立可重用的間距、顏色與卡片樣式？
- **AI 建議摘要：** 可使用 CSS class 與 CSS custom properties。
- **驗證方法：** 修改共同樣式後檢查多頁面的視覺一致性。
- **最後採用／修改／拒絕：** 使用共用 CSS 與有語意的 class 名稱。

## 4. Web Concept of the Week

- CSS Box Model：元素大小由 content、padding、border 與 margin 共同構成。
- Flexbox 適合按鈕列、導覽列與卡片內部的一維排列。
- Grid 適合 sidebar＋main、卡片牆等二維版面。
- RWD 不只是縮小；mobile-first 先確保窄螢幕可操作，再依斷點加入桌面配置。

## 5. Debugging Record

### Problem
Sidebar 原本無法在手機與桌面版面中都保持可操作。

### Error / symptom
部分寬度下 Sidebar 會遮住內容或無法正確切換。

### Root cause
版面尺寸與元素顯示／隱藏規則需要依視窗寬度統一管理。

### How I found it
使用瀏覽器縮放與 responsive device mode 驗證版面。

### Fix
調整 CSS 分支、內容寬度與 Sidebar 切換邏輯；commit 中可找到 `fix:sidebar couldnt work on phone ui`。

## 6. Security Check

- CSS 與圖片不應載入來路不明或無法控管的外部資源。
- 圖片來源與連結需在後端限制檔案類型及大小。
- 前端隱藏或縮排不是權限控制；賣家頁面與 API 仍需伺服器驗證。

## 7. Reflection

- **AI 最有幫助的地方：** 協助比較版面布局與不同螢幕的設計取捨。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI 建議的布局若沒有實機驗證，可能忽略文字長度與瀏覽器差異。
- **如果下次自己做，我會：** 先畫 mobile wireframe，再逐層加入 CSS 與斷點。

## 8. Git 與驗證證據

- 可查 commit：`d4ac579 2026-09-29 independent sidebar and ui adjustment`。
- 可查 commit：`071dc41 2026-09-28 W03_Home_Css`。
- 建議補 W04 commit，例如：`W04: add responsive group-buy layout`。

## 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需補三種裝置的實際測試畫面。 |
| HTML／CSS／JS 基礎 | 已有 Grid／Flexbox／RWD 樣式；需指出關鍵 CSS 驗證。 |
| Web concepts | 已理解 mobile-first、RWD 與版面責任劃分。 |
| Code readability | 樣式已拆檔；需確認 class 命名一致。 |
| Git discipline | 已有相關 commit；需補 `W04: ...` 格式。 |
| Debugging evidence | 已記錄手機 Sidebar 問題與修正方向。 |
| Security awareness | 已注意前端隱藏不等於權限控制。 |
| AI literacy | 已比較 AI 建議與實機版面，不直接接受全套產物。 |
| Technical explanation | 能解釋主要 CSS 版面工具與斷點取捨。 |
