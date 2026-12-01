# W09 AI 協作紀錄

## 本週使用 AI 做了什麼
- 比較 Authentication、Authorization、OAuth、OIDC、Session與JWT。
- 請 AI說明個人資料保護法與資料最小化。
- 檔查本專案實際使用Session，而不是誤以為使用JWT。

## 重要 Prompt
```text
請比較登入成功後使用Session與JWT維持狀態的差異。
再檔查我的專案是否真的使用JWT，不要只看功能名稱。
```

## AI 建議與我的處理
- **採用：** Google登入包含OAuth 2.0與OIDC身分資訊。
- **採用：** Express Session與HttpOnly Cookie維持目前登入。
- **採用：** 賣家操作同時檔查Authentication與Authorization。
- **拒絕：** 不把JWT的概念直接當成本專案實作；程式沒有以JWT維持Session。
- **調整：** 個資保存以必要資料為主，並要求正式環境增加驗證與刪除流程。

## 我學到的概念
- 登入成功不代表擁有所有權限。
- 401代表未登入或憑證無效；403代表已登入但無權限。
- JWT Payload不是加密，不能放密碼或不必要個資。
