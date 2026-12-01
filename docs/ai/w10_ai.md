# W10 AI 協作紀錄

## 本週使用 AI 做了什麼
- 比較 Cookie、LocalStorage與SessionStorage。
- 設計 Cookie屬性、跨子網域風險與CSRF防護。
- 診斷切換帳號後前端偶爾偵測不到登入狀態的問題。

## 重要 Prompt
```text
首頁登入後切換帳號會登出，再登入後購買或加入購物車偵測不到登入。
請找前端同步問題，不要只修改伺服器。
請說明Cookie、LocalStorage和SessionStorage各自的風險。
```

## AI 建議與我的處理
- **採用：** 診斷登入狀態由前端異步覆蓋而非伺服器Session本身。
- **修正：** [auth.js](../js/auth.js)加入請求版本檔查，較早回傳不再覆蓋新登入狀態。
- **修正：** 商品頁初始化時同步 `window.authState`。
- **採用：** 收件預設資訊使用localStorage；Session憑證只由Cookie保存。

## 我學到的概念
- Cookie可自動附帶HTTP request；LocalStorage不可。
- HttpOnly不能阻止伺服器收到Cookie，只能降低JavaScript直接讀取。
- 登出應讓伺服器Session失效，而不只是隱藏登入按鈕。
