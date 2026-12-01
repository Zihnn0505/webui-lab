# W12 AI 協作紀錄

## 本週使用 AI 做了什麼
- 建立部署前HTTPS、Secrets、CORS、權限與公開風險清單。
- 檔查前端是否包含private secret。
- 檔查OAuth、Session、Cookie與正式部署設定。

## 重要 Prompt
```text
我要公開部署這個團購專案。
請不要增加新功能，只依Critical、Important、Optional檔查：
HTTPS、Environment Variables、CORS、Authentication、Authorization、
Frontend secret、Console、Network與公開資料風險。
```

## AI 建議與我的處理
- **採用：** 建立 [.env.example](../.env.example)但不放真正secret。
- **採用：** 啟動伺服器必須設定至少32字元的Session secret。
- **採用：** 正式環境Cookie設定Secure，公開使用HTTPS。
- **採用：** 保持賣家權限由後端檔查，不只隱藏前端按鈕。
- **待完成：** 正式網址、CORS response、Mixed Content與GitHub secret掃描需實際部著後檔查。

## 部署前拒絕項目
- 不接受把Google Client Secret或Session Secret放進HTML／JavaScript。
- 不接受把真實個資與測試密碼放進公開JSON或repository。
- 不接受 `Access-Control-Allow-Origin: *`套用到有登入憑證的正式API。
