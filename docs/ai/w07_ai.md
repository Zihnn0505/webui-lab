# W07 AI 協作紀錄

> OAuth redirect 問題依 W07–W08 週誌回填，並非保存的逐字聊天；fetch 流程問答則依課程主題整理。

## 本週使用 AI 協助的主題

- 熟悉 `Event → Function → fetch() → HTTP/API → JSON → DOM`。
- 排查 Google OAuth 回到錯誤網址的設定問題。

## 問題與解答

### Q1：Google 登入為什麼從展示網址跳到 `localhost:7777`？

**週誌記錄的問題：**
課堂展示時，點擊 Google 登入後網站由 `demo.wke` 跳轉到 `localhost:7777`，應如何處理？

**解答摘要：**
OAuth 的授權網域與 redirect URI 必須符合實際部署網址。應檢查 Google OAuth 憑證設定及伺服器的 `GOOGLE_REDIRECT_URI`，確認 callback 路徑和網域一致；正式環境使用 HTTPS。Client Secret 只放在伺服器環境變數，不放在前端。

### Q2：`fetch()` 取得 JSON 後，如何確認頁面真的更新？

**整理後的提問：**
如何逐步確認事件、API request、JSON 回應與 DOM 更新都正常？

**解答：**
先在 DevTools Network 確認 request URL、HTTP method、status 與 response，再於 Console 檢查程式錯誤，最後在 Elements 確認 DOM 是否更新。`fetch()` 有回應不代表 HTTP 狀態成功，仍應檢查 `response.ok`。

## 我採用的做法與學到的事

- 不直接複製 localhost OAuth 範例到展示環境；先核對實際部署 URI。
- 遇到資料未顯示時，從事件、函式、Network、JSON 到 DOM 逐層排查。
- 本週 OAuth 問題與修正方式來自週誌記錄；沒有保存更完整的對話逐字稿。
