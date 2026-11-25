# W03 學習紀錄

## 1. 本週工作與討論

### 1.1 將本機開發環境公開
- 使用 Python 讓作品上線，並透過 `https://xxxxx:7777` 對外公開存取。

### 1.2 專案功能與使用體驗
- 決定暫不加入邀請碼折扣功能。
- 討論資料庫儲存方式，並考慮使用熟悉的 MariaDB 與 HeidiSQL。
- 討論改善 UX 的細節，包括 Sidebar 分類、商品頁顯示內容，以及登入後可查看的分類權限。

## 2. 問題與解決方式

### Q1. Uvicorn 在這個專案中的角色是什麼？
Uvicorn 是 Python 的 ASGI Web Server，主要用來啟動 FastAPI 或其他 ASGI 應用程式。它負責接收 HTTP 請求、交由 Python 程式處理，再回傳回應；簡單來說，就像 Python 後端的伺服器引擎。

不過，這個專案實際上使用 Node.js 與 Express 提供網站和 API，並不是透過 Uvicorn 執行後端。因此，Uvicorn 並非本專案主要使用的伺服器；若改為 FastAPI 專案，Uvicorn 就會是重要的執行元件。

### Q2. HTTP 和 HTTPS 有什麼差異？
HTTP 是超文本傳輸協定，傳輸的資料不會加密；HTTPS 則是在 HTTP 上加入 TLS/SSL 加密，降低資料遭攔截或竄改的風險。

主要差異如下：
- 安全性：HTTP 不加密；HTTPS 會加密傳輸資料。
- 通訊埠：HTTP 預設使用 80；HTTPS 預設使用 443。
- 身分驗證：HTTPS 使用數位憑證確認網站身分；HTTP 不提供這項驗證。
- 使用情境：登入、付款及個人資料傳輸等情境應使用 HTTPS；公開資訊網站也可使用 HTTPS。

正式網站通常採用 HTTPS，以保護使用者資料及重要資訊。

## 3. 學習心得
- 了解 Uvicorn 如何讓 Python 網站成為可公開存取的服務，也釐清它與本專案所使用技術的差異。
- 了解 HTTP 與 HTTPS 的差異，以及安全性在網站開發中的重要性。
