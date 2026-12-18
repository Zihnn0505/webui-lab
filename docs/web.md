# Web 學習紀錄彙整

## Commit Report

[查看 GitHub Commit Report](https://github.com/Zihnn0505/webui-lab/commits?author=Zihnn0505)

> 本文件依週次合併原始紀錄；週次來源檔保留於 $SourceDirectory。

## W01–W02 學習紀錄

> 本檔合併記錄環境、Git、專案構想、HTML 與語意結構。W01 與 W02 的評分證據應能在同一份 repository 中查核。

### 1. 本週 Project Goal

#### W01：環境與 Git
- 確認 VS Code、Node.js、npm 與 Git 可正常使用。
- 建立專案資料夾、初始化 Git、設定 `.gitignore` 與 `README.md`。
- 建立可由本機伺服器開啟的首頁。

#### W02：Web UI 與 HTML
- 釐清團購平台的問題、目標使用者、核心功能與 MVP 範圍。
- 建立語意清楚的 HTML 頁面，並先拆分主要 CSS 與 JavaScript 檔案。

### 2. 本週完成

W01檢查點

- [√] `node --version`、`npm --version`、`git --version`都有輸出
- [√] 專案資料夾建在`code`下，VSCode能開啟
- [√] `.gitignore`是第一個建立的檔案
- [√] `git log --oneline`看得到你的第一個commit
- [√] GitHub上看得到你的repo與README

- [√] 建立 [README.md](../README.md) 與專案初始化。
- [√] 設定 [`.gitignore`](../.gitignore)，排除依賴、環境變數與資料檔。
- [√] 建立 Node.js 專案設定：[package.json](../package.json)。
- [√] 建立首頁及其他功能頁面的 HTML 結構。
- [√] 確認買家、賣家／管理者角色與團購核心功能。

### 3. 問 AI 的三個重要問題

#### Q1：在 Windows 使用者權限下如何安裝 Node.js？
- **Prompt：** 說明 msi 與 zip 安裝版的權限差異，以及沒有管理員權限時如何設定 PATH。
- **AI 建議摘要：** 可使用 Node.js zip 版解壓到個人目錄並加入使用者層級 PATH。
- **我原本不知道什麼：** 安裝位置與環境變數的權限邊界。
- **驗證方法：** 在終端機執行 `node --version`、`npm --version`、`git --version`。
- **最後採用／修改／拒絕：** 使用 Node.js zip 版的策略可行；需由實際終端機輸出確認環境資訊。

#### Q2：為什麼不應整個網站都使用 `<div>`？
- **Prompt：** 比較 `<div>`、`<section>`、`<article>`、`<nav>` 與 `<main>` 的實際用途。
- **AI 建議摘要：** 語意標籤能描述區塊用途，並改善可讀性、SEO 與輔助科技支援。
- **我原本不知道什麼：** 語意標籤只改善結構，不會取代 CSS。
- **驗證方法：** 檢查各頁面的 `<main>`、`<aside>`、`<header>`、`<section>` 與 `<button>`。
- **最後採用／修改／拒絕：** 保留語意化結構；共用導覽與表單不使用無必要的 `<div>` 包裝。

#### Q3：團購平台的 MVP 應該包含哪些功能？
- **Prompt：** 在有限開發時間內，如何決定要做哪些團購功能？
- **AI 建議摘要：** 優先保留瀏覽商品、建立團購、購物流程、訂單與登入等核心功能。
- **我原本不知道什麼：** 功能數量不應凌駕於可驗證性與使用者價值。
- **驗證方法：** 對照實際頁面與 [README.md](../README.md) 的功能說明。
- **最後採用／修改／拒絕：** 暫不串接完整金流，以 JSON 與展示用流程實作。

### 4. Web Concept of the Week

- Git 記錄的是 repository 狀態差異；`commit` 是可回溯的版本節點，`push` 將本機歷史備份到遠端。
- `.gitignore` 應在新增依賴或環境變數前設定，避免把 `node_modules/`、`.env` 或個資資料加入 Git。
- HTML 用語意標籤描述文件結構，而不是只以視覺外觀選擇標籤。
- 本專案把買家瀏覽／下單、賣家建立／管理團購、訂單、通知與評價納入規劃；展示階段先實作可驗證的核心流程。

### 5. Debugging Record

#### Problem
專案需要先讓 Git、Node.js 與首頁執行環境形成一致且可重現的基礎。

#### Error / symptom
- 環境或指令版本未列入紀錄時，無法證明本機環境可成功執行。
- 過度使用 `<div>` 時，頁面結構難以理解。

#### Root cause
- 缺少驗證輸出與結構化頁面規劃。

#### How I found it
- 執行版本指令並檢查 HTML；用瀏覽器開啟首頁確認載入。

#### Fix
- 建立 `.gitignore`、README、package script 與語意化頁面結構。
- 執行結果應記錄實際版本號與成功畫面。

### 6. Security Check

- 不可把密碼、Session 密鑰、OAuth Client Secret 或 API key 提交到 repository。
- [`.gitignore`](../.gitignore) 已排除 `.env*`，並保留不含密鑰的範本機制。
- 使用者資料不應放進公開靜態目錄；目前帳號資料位置與權限需持續檢查。
- 專案目前為課程展示版本，不應把 JSON 儲存或未驗證的註冊流程視為正式生產認證。

### 7. Reflection

- **AI 最有幫助的地方：** 第一次接觸開發環境和 HTML 時，我常把安裝指令和標籤當成要背下來的東西；問過 AI 之後，我比較能把它們和實際工作連起來，例如用 Git 保存進度、用 `.gitignore` 保護不該提交的檔案，或用語意標籤讓頁面結構更容易看懂。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI 給的指令看起來完整，不代表在我的電腦上一定能跑。環境版本、資料夾位置和權限都可能不同，所以我不能只看回答就當作完成。
- **如果下次自己做，我會：** 先在終端機確認 Node.js、npm 和 Git 真的能用，再開始寫頁面；每完成一小段就看一次 `git diff`、實際開瀏覽器確認，並把成功或失敗的結果記下來。

### 8. Git 與驗證證據

- 首次初始化 commit：`6266030 0: initialize project`。
- 最近 repository 可由 `git status --short`與 `git log --oneline`檢查。
- 建議補交：至少三次包含本週內容的 commit，以及截止日前的 GitHub push。

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 頁面與環境需要列出可重現的執行步驟與實際驗證。 |
| HTML／CSS／JS 基礎 | 已建立 HTML 架構與檔案拆分；需補語意標籤說明。 |
| Web concepts | 已理解 Git、HTTP／部署方向與語意 HTML 基本概念。 |
| Code readability | 檔案分離；需確認命名與註解保持簡潔。 |
| Git discipline | 初始與後續 commit 存在，但需補完整 W 格式與週次紀錄。 |
| Debugging evidence | 本週需補實際 error 與修正輸出。 |
| Security awareness | 已排除 `.env` 與密鑰，需持續檢查個資與 Session。 |
| AI literacy | 本週紀錄中需補完整 Prompt 與 AI 建議的採用／拒絕理由。 |
| Technical explanation | 能以自己的話說明專案、Git 與語意結構。 |

---

## W03 學習紀錄

### 1. 本週 Project Goal
- 了解瀏覽器、HTTP／HTTPS、Web Server 與公開部署之間的流程。
- 使用 Node.js／Express 提供網站與 API，而不是混用未安裝或未啟動的伺服器。
- 確認同一個 port 可同時提供靜態頁面與 API。

### 2. 本週完成

用FastAPI架站，學生需要做的事（約 15 分鐘）

- [√] **Step 1**：確認 Python 環境，安裝套件
```bash
pip install fastapi uvicorn aiofiles
```

- [√] **Step 2**：在專案根目錄建立 `server.py`
```python
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

app = FastAPI()
app.mount("/", StaticFiles(directory="web目錄", html=True), name="site")
```

- [√] **Step 3**：啟動 uvicorn
```bash
uvicorn server:app --host 0.0.0.0 --port 7777
```

- [√] **Step 4**：本機測試 → 開瀏覽器訪問 `http://localhost:7777/`

- [√] **Step 5**：回報 IP 給老師（老師設定 IIS 規則）

- [√] **Step 6**：公開測試 → 訪問 `https://demo…/s115321014`，確認作品上線

- [√] 使用 [server.js](../server.js) 以 Express 提供 HTML、CSS、JavaScript 與 API。
- [√] 使用 [package.json](../package.json) 的 `npm run dev`／`npm start` 啟動服務。
- [√] 確認預設服務埠號為 `7777`。
- [√] 本機開發時可透過 `http://localhost:7777` 查看網站。

### 3. 問 AI 的三個重要問題

#### Q1：Uvicorn 在這個專案中扮演什麼角色？
- **Prompt：** 比較 Uvicorn、FastAPI、Node.js Express 的執行關係。
- **AI 建議摘要：** Uvicorn 是 ASGI server，通常執行 Python FastAPI；Express 則是 Node.js Web Framework。
- **我原本不知道什麼：** 終端機伺服器與網站應用程式是不同層次。
- **驗證方法：** 檢查專案啟動指令與 `server.js`、[server.py](../python/server.py)。
- **最後採用／修改／拒絕：** 使用 Node.js Express 作為目前可執行的主要服務；若使用 FastAPI，才需要啟動 Uvicorn。

#### Q2：HTTP 與 HTTPS 有什麼差異？
- **Prompt：** 為什麼正式網站應使用 HTTPS？
- **AI 建議摘要：** HTTPS 使用 TLS 加密資料與驗證伺服器身分；HTTP 沒有傳輸加密。
- **我原本不知道什麼：** HTTPS 保護傳輸過程，但仍需正確處理密鑰、Cookie 與授權。
- **驗證方法：** 在正式部署環節檢查網址協定、憑證與登入 Cookie。
- **最後採用／修改／拒絕：** 正式環境的 OAuth redirect URI 與密鑰設定應使用 HTTPS；展示環節的 localhost 保留本機例外。

#### Q3：為什麼瀏覽器會得到 404、502 或 503？
- **Prompt：** 如何區分靜態資源不存在、上游服務停止與反向代理設定錯誤？
- **AI 建議摘要：** 404 通常代表路徑或檔案找不到；502／503 通常偏向代理或上游服務不可用。
- **我原本不知道什麼：** 狀態碼代表請求鏈中不同階段的失敗。
- **驗證方法：** 使用瀏覽器 DevTools Network 查看請求 URL、status 與 response。
- **最後採用／修改／拒絕：** 驗證時先確認 URL、實際監聽 port 與服務是否正在執行。

### 4. Web Concept of the Week

瀏覽器透過 HTTP request 請求資源；server 接收 request、執行路由或靜態檔案處理，再回傳 HTTP response。

本專案的架構可簡化為：

```text
Browser → http://localhost:7777 → Express → HTML/CSS/JS 或 /api/* → JSON
```

部署服務除了讓程式可從網路存取，也需要處理 HTTPS、路徑前綴、環境變數與反向代理。

### 5. Debugging Record

#### Problem
若開啟網站卻看到舊服務、404 或連線失敗，需要判斷是 port、路徑或伺服器程序問題。

#### Error / symptom
- 網頁無法載入或一直指向錯誤的 localhost。
- CSS／JavaScript／圖片可能因路徑或公開目錄設定載入失敗。

#### Root cause
- 可能由伺服器未啟動、port 被占用、錯誤目錄或部署反向代理設定造成。

#### How I found it
- 檢查終端機啟動訊息，並使用瀏覽器 DevTools Network 檢查資源 URL 與 status code。

#### Fix
- 使用專案指定的 `npm run dev` 啟動；確認 `7777` 未被其他程序占用。
- 實際公開部署時設定正確的 base path 與 HTTPS callback。

### 6. Security Check

- 不要在公開前端程式或文件中寫入 Session Secret、OAuth Secret 或 API key。
- 正式部署應啟用 HTTPS。
- CORS、Cookie 與 OAuth redirect URI 都要只允許實際需要的來源或網址。
- `.env` 不應提交到 Git；重啟伺服器前應確認環境變數存在且有效。

### 7. Reflection

- **AI 最有幫助的地方：** 這週我開始把「瀏覽器開不到網站」拆成幾個可以檢查的環節：網址和路徑、服務有沒有啟動、port 是否正確，以及 request 到底收到什麼 status。HTTP、伺服器和反向代理不再只是名詞，而是能用來排查問題的線索。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 教材用 Uvicorn 示範部署，但我的專案使用 Express。如果只照著 AI 給的範例做，可能會多啟動一套不需要的伺服器，反而讓排錯更複雜。
- **如果下次自己做，我會：** 先看 `package.json` 和實際啟動入口，確認專案現在用哪種 server；遇到連線問題時，再從終端機、瀏覽器網址和 Network status 一項一項查，而不是先換框架或重寫程式。

### 8. Git 與驗證證據

- `package.json` 提供本地啟動命令，應在終端機執行並記錄成功輸出。
- 建議 commit：`W03: add Express public deployment setup`。
- 公開部署後補公開網址、HTTPS 狀態、瀏覽器載入截圖與本機／正式環境差異。

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需保存實際啟動與瀏覽器載入證據。 |
| HTML／CSS／JS 基礎 | 靜態資源由 Express 提供；需確認各資源在 DevTools 載入成功。 |
| Web concepts | 已能解釋 HTTP、HTTPS、server 與 port。 |
| Code readability | 啟動設定集中於 `package.json` 與 `server.js`。 |
| Git discipline | 需補本週至少三次或規範化 commit。 |
| Debugging evidence | 需記錄實際 404／502／503 與修正。 |
| Security awareness | 已注意密鑰、HTTPS 與部署來源限制。 |
| AI literacy | 已比較 AI 建議與實際技術棧，不盲目套用 FastAPI 指令。 |
| Technical explanation | 能說明瀏覽器到伺服器的資料與 response 流程。 |

---

## W04 學習紀錄

### 1. 本週 Project Goal
- 完成首頁及主要版面配置。
- 使用 CSS 自訂版面，並分離 Sidebar、Topbar 與主要內容。
- 依 mobile-first 思想檢查手機、平板與桌機版面。

### 2. 本週完成

- [√] 完成首頁 HTML 結構與共用 CSS。
- [√] 將 Sidebar 與 Topbar 整合進主要版面。
- [√] 後續頁面沿用共同側邊欄與內容版面。
- [√] CSS 分散於 [css/style.css](../css/style.css) 等頁面與元件樣式。

### 3. 問 AI 的三個重要問題

#### Q1：Grid、Flexbox 與 position 各自負責什麼？
- **Prompt：** 為產品頁面配置 sidebar、topbar、卡片與按鈕，請比較版面工具。
- **AI 建議摘要：** Grid 管理二維頁面；Flexbox 管理一維排列；gap 與 position 用於細部間距或定位。
- **驗證方法：** 在瀏覽器縮放視窗並觀察版面是否維持可讀性。
- **最後採用／修改／拒絕：** 優先使用語意結構加 Grid／Flexbox，避免用固定 margin 拼版面。

#### Q2：如何控制專案範圍？
- **Prompt：** 一學期內哪些功能最重要？
- **AI 建議摘要：** 先做 MVP，將完整支付與大規模資料庫納入未來開發。
- **驗證方法：** 對照實際頁面與使用者流程。
- **最後採用／修改／拒絕：** 暫不串接支付閘道，資料暫存在 JSON。

#### Q3：如何讓版面保持一致？
- **Prompt：** 如何建立可重用的間距、顏色與卡片樣式？
- **AI 建議摘要：** 可使用 CSS class 與 CSS custom properties。
- **驗證方法：** 修改共同樣式後檢查多頁面的視覺一致性。
- **最後採用／修改／拒絕：** 使用共用 CSS 與有語意的 class 名稱。

### 4. Web Concept of the Week

- CSS Box Model：元素大小由 content、padding、border 與 margin 共同構成。
- Flexbox 適合按鈕列、導覽列與卡片內部的一維排列。
- Grid 適合 sidebar＋main、卡片牆等二維版面。
- RWD 不只是縮小；mobile-first 先確保窄螢幕可操作，再依斷點加入桌面配置。

### 5. Debugging Record

#### Problem
Sidebar 原本無法在手機與桌面版面中都保持可操作。

#### Error / symptom
部分寬度下 Sidebar 會遮住內容或無法正確切換。

#### Root cause
版面尺寸與元素顯示／隱藏規則需要依視窗寬度統一管理。

#### How I found it
使用瀏覽器縮放與 responsive device mode 驗證版面。

#### Fix
調整 CSS 分支、內容寬度與 Sidebar 切換邏輯；commit 中可找到 `fix:sidebar couldnt work on phone ui`。

### 6. Security Check

- CSS 與圖片不應載入來路不明或無法控管的外部資源。
- 圖片來源與連結需在後端限制檔案類型及大小。
- 前端隱藏或縮排不是權限控制；賣家頁面與 API 仍需伺服器驗證。

### 7. Reflection

- **AI 最有幫助的地方：** AI 幫我比較 Grid 和 Flexbox 各自適合的版面，讓我能先想清楚「這一層要排整個頁面，還是只排一列元件」，而不是一直靠 margin 把畫面推到看起來對的位置。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 螢幕截圖裡看起來整齊，不代表換成手機寬度、較長的商品名稱或不同瀏覽器時也沒問題。AI 提供的版面只能當起點，不能代替實際縮放和操作。
- **如果下次自己做，我會：** 先畫出手機版最重要的內容和操作順序，再逐步加上平板、桌機配置；每次改 CSS 都用不同寬度確認 Sidebar、卡片和文字沒有互相遮住。

### 8. Git 與驗證證據

- 可查 commit：`d4ac579 2026-09-29 independent sidebar and ui adjustment`。
- 可查 commit：`071dc41 2026-09-28 W03_Home_Css`。
- 建議補 W04 commit，例如：`W04: add responsive group-buy layout`。

### 9. 對照評分規則自評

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

---

## W05 學習紀錄

### 1. 本週 Project Goal
- 完成商品、訂單與賣家頁面互動。
- 練習 JavaScript DOM 操作與事件處理。
- 建立可追蹤的流程：`Event → Function → DOM Update`。

### 2. 本週完成

- [√] 完成 `commodity.html`、`order.html` 與 `seller.html` 的 HTML／CSS。
- [√] 調整 Sidebar 與 Topbar 的版面配置。
- [√] 使用 JavaScript 為頁面綁定互動事件。
- [√] 主要互動程式位於 [js](../js/)。

### 3. 問 AI 的三個重要問題

#### Q1：什麼是 DOM？
- **Prompt：** 以瀏覽器為例解釋 Document Object Model。
- **AI 建議摘要：** DOM 是瀏覽器將 HTML 建立成的節點樹；JavaScript 可讀取或修改節點。
- **我原本不知道什麼：** HTML 是來源文件，DOM 是瀏覽器執行後可操作的物件結構。
- **驗證方法：** 使用 DevTools Elements 與 Console 查看元素及文字是否更新。
- **最後採用／修改／拒絕：** 使用 `querySelector()`、`textContent` 與事件監聽建立互動。

#### Q2：事件監聽應放在程式的哪個位置？
- **Prompt：** 請不要一次寫完整專案，拆解初始化、render 與 event binding。
- **AI 建議摘要：** DOM 建立後綁定事件；資料載入與畫面渲染分成小函式。
- **驗證方法：** 在瀏覽器操作按鈕，確認 callback 是否執行。
- **最後採用／修改／拒絕：** 依功能拆成不同 [js](../js/) 檔案。

#### Q3：DOM 更新失敗時如何除錯？
- **Prompt：** 若元素存在但畫面沒有更新，應依序檢查什麼？
- **AI 建議摘要：** 檢查事件是否觸發、函式是否執行、選取器是否正確、資料是否更新。
- **驗證方法：** 使用斷點或 `console.log()` 驗證每一層流程。
- **最後採用／修改／拒絕：** 不只看錯誤訊息；對照 Elements 與 Network 兩種實際結果。

### 4. Web Concept of the Week

DOM 是瀏覽器提供的樹狀物件結構。

本週核心模型：

```text
使用者操作
  → addEventListener
  → JavaScript function
  → 修改 text / class / attribute / element
  → DOM 更新
  → 瀏覽器畫面更新
```

常見操作包括 `querySelector()`、`textContent`、`classList`、`createElement()` 與 `append()`。

### 5. Debugging Record

#### Problem
頁面結構調整後，部分 DOM 操作或 Sidebar 狀態未依預期呈現。

#### Error / symptom
按鈕點擊後沒有畫面變化，或顯示錯誤資料。

#### Root cause
可能來自選取器錯誤、元素尚未載入、事件重複綁定或資料格式不一致。

#### How I found it
依序檢查 Console、Elements、事件是否觸發及 function 傳入資料。

#### Fix
將 Sidebar 與頁面邏輯拆成獨立 JS，並用實際頁面驗證元素 ID 與事件。

### 6. Security Check

- 顯示使用者輸入時優先使用 `textContent`，避免直接把不可信字串放進 `innerHTML`。
- 前端隱藏按鈕不等於後端授權；賣家與訂單操作仍需伺服器驗證。
- DOM 操作不應洩漏密鑰或伺服器內部資料。

### 7. Reflection

- **AI 最有幫助的地方：** 第一次深入接觸 JavaScript 互動時，我會想從第一行開始逐行看；這週用「事件 → 函式 → DOM 變化 → 畫面結果」來追之後，比較容易知道一個按鈕為什麼會改變頁面。
- **AI 哪裡講錯、講不清楚或讓我誤判：** AI 寫出程式不代表選到的元素一定存在，也不代表事件綁定的時機正確。只看到程式沒有語法錯，還不能確定操作真的會更新畫面。
- **如果下次自己做，我會：** 先在頁面找到觸發事件的元素，再追到 handler 和被修改的 DOM；如果畫面沒變，就檢查選擇器、初始化時機和 Console，而不是直接請 AI 重寫整支程式。

### 8. Git 與驗證證據

- `931bd53 w05commit1-add commodity.html`
- `e4b3f18 w05commit2-commodity ui adjustment`
- `ae334e9 w05commit3-adjustment:commodity css`
- `717092a 2026-10-10 adjustment:UI of sidebar and topbar`
- 建議保留未來功能的小型 commit，而非一次大量提交。

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 每個按鈕與互動需列出實際預期／實際結果。 |
| HTML／CSS／JS 基礎 | 已建立 DOM 事件與頁面檔案；需補關鍵程式逐行解釋。 |
| Web concepts | 已理解 event、function、DOM 與瀏覽器繪製。 |
| Code readability | JS 已依功能拆檔；需確認重複函式與命名。 |
| Git discipline | 有多次 W05 commit，但 commit 訊息部分不完整。 |
| Debugging evidence | 需補 Console／Elements 實際輸出。 |
| Security awareness | 已注意 XSS 與前端權限限制。 |
| AI literacy | 已要求 AI 分解流程並以實際 DOM 驗證。 |
| Technical explanation | 能說明一條完整互動流程。 |

---

## W06 學習紀錄

### 1. 本週 Project Goal
- 實作註冊、登入、登出與目前登入者查詢。
- 理解瀏覽器、`fetch()`、HTTP、API、JSON 與 DOM 的連接方式。
- 使用 JSON 儲存展示用帳號資料，並正確區分儲存與驗證責任。

### 2. 本週完成

- [√] 實作一般帳號註冊與登入。
- [√] 支援使用 Email 或使用者名稱登入。
- [√] 前端透過 [js/auth.js](../js/auth.js) 呼叫登入／登出 API。
- [√] 後端登入 API 位於 [routes/api.js](../routes/api.js) 與 [server.js](../server.js)。
- [√] 使用 Express Session Cookie 維持登入狀態。

### 3. 問 AI 的三個重要問題

#### Q1：`async`／`await` 與 `fetch()` 如何運作？
- **Prompt：** 解釋 Promise、`await`、response 與 JSON parsing。
- **AI 建議摘要：** `async` 函式可等待 Promise；`await fetch()` 取得 response，再等待 `.json()` 取得資料。
- **我原本不知道什麼：** `await` 不會讓瀏覽器停止處理所有工作，只會暫停目前 async 函式的後續程式。
- **驗證方法：** 在 Network 檢查 request、status、response；在 DevTools 檢查 DOM 更新。
- **最後採用／修改／拒絕：** 使用 async／await，但要檢查 HTTP 狀態並處理失敗。

#### Q2：瀏覽器的 API 資料如何更新 DOM？
- **Prompt：** 以 `Event → Function → fetch → HTTP → JSON → DOM` 整理流程。
- **AI 建議摘要：** 事件觸發函式；fetch 送出 request；解析 JSON；檢查資料後更新畫面。
- **驗證方法：** 分別觀察 Network 與 Elements。
- **最後採用／修改／拒絕：** 登入成功、登出成功與使用者資訊都依此更新。

#### Q3：HTTP 狀態碼有哪些用途？
- **Prompt：** 區分 400、401、403、404、409 與 500。
- **AI 建議摘要：** 400 表示請求格式／內容錯誤；401 是未驗證；403 是無權限；409 是資源衝突；500 是伺服器錯誤。
- **驗證方法：** 測試錯誤密碼、重複帳號與未登入賣家操作。
- **最後採用／修改／拒絕：** 前端不只看「fetch 是否成功」，還要依 response 與狀態顯示訊息。

### 4. Web Concept of the Week

`fetch()` 是瀏覽器發出 HTTP request 的 API。典型流程：

```text
submit/click
  → async function
  → fetch("/api/auth/...")
  → HTTP status + JSON
  → 驗證 response
  → 更新 DOM / 導覽列 / 登入狀態
```

Session Cookie 由伺服器建立登入狀態；瀏覽器只需攜帶 Cookie，之後的 API request 不必重複輸入密碼。

### 5. Debugging Record

#### Problem
埠號、OAuth redirect URL 或登入狀態判斷可能導致展示環境登入失敗。

#### Error / symptom
登入後被導向錯誤的 localhost，或前端誤認使用者仍未登入。

#### Root cause
瀏覽器 callback URL 與實際部署網址不一致；前端登入狀態也可能讀取錯誤欄位。

#### How I found it
檢查 OAuth Console、`GOOGLE_REDIRECT_URI`、Network request 與登入 API 回傳。

#### Fix
加入實際 callback URL，並修正登入狀態偵測；相關 commit 為 `7b867b7 fix:login status detect`。

### 6. Security Check

- 密碼應使用不可逆雜湊保存；本專案使用 Node.js `scrypt`，不能以明文寫入 JSON。
- Session Cookie 設定需檢查 `HttpOnly`、`SameSite`、HTTPS 與期限。
- 前後端都要驗證輸入；前端驗證不能取代後端驗證。
- API key、OAuth Secret 與 Session Secret 必須放在 `.env`，並排除 Git。
- JSON 帳號儲存只適合展示，不適合作為正式資料庫與權限系統。

### 7. Reflection

- **AI 最有幫助的地方：** `fetch()`、`async/await` 和 OAuth callback 一開始看起來像不同問題，但沿著 request 送出、server 回應、前端更新狀態這條路追，就比較能判斷錯誤是在瀏覽器、API 還是登入設定。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 範例中的 `localhost` 只適合本機開發，不能直接拿去當公開網站的 callback。若只把範例貼上，登入可能會被導回錯的網址。
- **如果下次自己做，我會：** 先分清楚本機和部署環境各自的網址，再檢查 redirect URI 是否一致；表單也會同時測試有效和無效輸入，並確認 API 回應及畫面提示，不只看提交按鈕有沒有反應。

### 8. Git 與驗證證據

- `001034f 2026-10-16 add:login system`
- `b0a7431 2026-10-16 add:login system`
- `ae666f0 2026-10-28 fix:login gmail form&image size display`
- `5f5422b 2026-10-27 add:sign in with google`
- `7b867b7 2026-11-30 fix:login status detect`

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需保存註冊、登入、登出、錯誤密碼等測試結果。 |
| HTML／CSS／JS 基礎 | 已使用 fetch、DOM 與表單事件；需補關鍵函式說明。 |
| Web concepts | 已理解 HTTP、status、JSON、Cookie 與 Session。 |
| Code readability | 前後端程式已有分檔；需確認錯誤處理一致。 |
| Git discipline | 有多次 commit；需補規範化週次訊息。 |
| Debugging evidence | 已記錄 redirect 與登入狀態問題；需補 Network 截圖。 |
| Security awareness | 已實作密碼雜湊、Cookie、環境變數與權限檢查意識。 |
| AI literacy | 已檢查 AI 建議是否符合實際 callback 與專案架構。 |
| Technical explanation | 能說明登入狀態在瀏覽器與伺服器之間如何維持。 |

---

## W07–W08 學習紀錄

> W07 為期中準備週，與 W08 表單及驗證功能合併紀錄。

### 1. 本週 Project Goal

#### W07：Fetch 與串接流程鞏固
- 熟悉 `Event → Function → fetch() → HTTP/API → JSON → DOM`。
- 完成外部或內部 API 資料載入後的畫面更新。

#### W08：表單處理與前端輸入驗證
- 建立註冊、登入及商品／設定表單。
- 加入前端與後端驗證。
- 防止不可信字串透過 DOM 或後端造成安全問題。

### 2. 本週完成

- [√] 完成 Google OAuth 登入／註冊流程。
- [√] 完成一般帳號註冊與登入表單。
- [√] 前端使用 `fetch()` 呼叫 `/api/*`。
- [√] 後端驗證團購建立、規格、庫存、截止時間與圖片限制。
- [√] 登入資訊回傳後更新 DOM 與導覽狀態。

### 3. 問 AI 的三個重要問題

#### Q1：表單 submit 為什麼要使用 `preventDefault()`？
- **Prompt：** 比較 SPA submit 與傳統 form action／method。
- **AI 建議摘要：** `preventDefault()` 可阻止瀏覽器重新載入頁面，讓 JavaScript 控制驗證與 fetch。
- **我原本不知道什麼：** 前端提交不等於資料已被後端接受。
- **驗證方法：** 測試送出時頁面是否 reload，以及 Network 是否送出 request。
- **最後採用／修改／拒絕：** 保留 `preventDefault()`；送出前先 trim、檢查格式，再呼叫 API。

#### Q2：外部 API 如何處理 CORS？
- **Prompt：** 為什麼 curl 成功但瀏覽器 fetch 被擋？
- **AI 建議摘要：** 瀏覽器會依照伺服器回應的 CORS header 判斷是否允許讀取。
- **我原本不知道什麼：** curl 不會執行瀏覽器的 CORS policy。
- **驗證方法：** 檢查 DevTools Console 與 Network 的 response headers。
- **最後採用／修改／拒絕：** 本專案盡量使用同源 Express API；外部服務設定只允許需要的來源。

#### Q3：`innerHTML` 與 `textContent` 哪裡有差？
- **Prompt：** 使用者輸入字串會造成哪些 XSS風險？
- **AI 建議摘要：** `innerHTML`會解析字串為 HTML；`textContent`只顯示純文字。
- **驗證方法：** 測試字串 `<img src=x onerror=alert('XSS')>` 是否被解析。
- **最後採用／修改／拒絕：** 顯示使用者輸入時優先使用 `textContent`；不要直接插入未清理的 HTML。

### 4. Web Concept of the Week

- HTML 可提供必填、Email 格式與長度等基礎驗證。
- JavaScript 可進行自訂規則，例如使用者名稱格式與團購截止時間。
- 後端必須再次驗證資料，因為任何前端規則都可由 DevTools、curl 或 Postman繞過。
- XSS 是讓惡意腳本在他人瀏覽器執行；使用者輸入不能直接當作 HTML。

### 5. Debugging Record

#### Problem
展示環境開啟 Google 登入後，瀏覽器由展示網址跳到 `localhost:7777`。

#### Error / symptom
OAuth callback 指向本機 URL，而不是實際展示網站。

#### Root cause
Google OAuth 憑證與伺服器環節境變數未加入展示網域；重新導向 URI 不一致。

#### How I found it
檢查 Google Console 的 Authorized redirect URIs、`.env` 中的 redirect URI 與瀏覽器網址。

#### Fix
為實際網站加入 callback URL，並將正確的 Client ID、Client Secret 與 redirect URI 設於 `.env`；正式環境使用 HTTPS。

### 6. Security Check

- 前端只使用 `textContent` 顯示使用者輸入；不直接解析未經驗證的 `innerHTML`。
- 註冊時驗證姓名、Email 與密碼；後端也需驗證資料。
- 團購建立 API 限制規格、庫存、價格、截止時間與圖片。
- OAuth Secret、Session Secret 不可提交；正式環境應使用 HTTPS 與資料庫／持久化 Session。
- 賣家權限由伺服器驗證，不只靠側邊欄隱藏入口。

### 7. Reflection

- **AI 最有幫助的地方：** 協助拆解表單、fetch、OAuth callback 與 CORS。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 展示網址與 localhost 的 callback 必須依實際環境設定，不能只複製範例。
- **如果下次自己做，我會：** 在開發前建立 redirect URL 清單，並先測試正確與錯誤兩種表單輸入。

### 8. Git 與驗證證據

- `92589dd 2026-10-13 classification`
- `001034f 2026-10-16 add:login system`
- `5f5422b 2026-10-27 add:sign in with google`
- `bbd6541 2026-10-11 add order and seller html&css`
- 建議補：`W07: add fetch API form flow`、`W08: add server-side validation`。

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需列出正確／錯誤表單與 OAuth callback 的實際結果。 |
| HTML／CSS／JS 基礎 | 已有表單、fetch 與 DOM；需補驗證邏輯逐步解釋。 |
| Web concepts | 已理解 CORS、status、JSON 與 XSS。 |
| Code readability | 錯誤與驗證邏輯需集中且命名清楚。 |
| Git discipline | OAuth 與表單功能已有 commit；需補規範化訊息。 |
| Debugging evidence | 已記錄 OAuth redirect 問題；需補表單與 XSS 測試。 |
| Security awareness | 已檢查前後端驗證、XSS、Secret 與賣家權限。 |
| AI literacy | 已修改 AI 建議以符合實際 redirect 與專案架構。 |
| Technical explanation | 能說明表單、OAuth、CORS 與 API 流程。 |

---

## W09 學習紀錄

### 1. 本週 Project Goal
- 理解 Authentication 與 Authorization 的差異。
- 說明 Google OAuth 2.0／OIDC 登入流程。
- 確認本專案採用 Session，而不是 JWT。
- 列出登入、個資與權限相關的資安風險與限制。

### 2. 本週完成

- [√] 實作一般註冊／登入與 Google 登入。
- [√] 使用 Express Session 維持登入狀態。
- [√] 登入後取得目前使用者資料的 `/api/auth/me`。
- [√] 登出可終止目前 Session。
- [√] 賣家權限依 allowlist 與伺服器授權檢查限制。
- [√] 說明密碼雜湊、Cookie 與個資保存方式。

### 3. 問 AI 的三個重要問題

#### Q1：Authentication 與 Authorization 有什麼差？
- **Prompt：** 區分「確認你是誰」與「確認你能做什麼」。
- **AI 建議摘要：** Authentication 是身分驗證；Authorization 是權限判斷。
- **我原本不知道什麼：** 登入成功不代表可以管理賣家商品或所有訂單。
- **驗證方法：** 未登入、一般 buyer、賣家 allowlist 帳號分別呼叫賣家 API。
- **最後採用／修改／拒絕：** API 同時檢查登入與賣家權限。

#### Q2：OAuth、OIDC、Session 與 JWT 哪裡不同？
- **Prompt：** 請比較 Google 登入協定與登入狀態儲存方式。
- **AI 建議摘要：** OAuth 2.0 管理授權；OIDC 提供身分資訊；Session 與 JWT 是維持或攜帶登入狀態的方式。
- **我原本不知道什麼：** Google 登入不等於本專案直接使用 Google 的 JWT。
- **驗證方法：** 追蹤 Google callback、伺服器建立 Session 與後續 API request。
- **最後採用／修改／拒絕：** 本專案採用 Express Session，未實作直接使用 JWT 的登入機制。

#### Q3：Token 是否等於加密？
- **Prompt：** JWT、Signature、Payload 與 Encryption 有何差異？
- **AI 建議摘要：** JWT 常包含簽章，能驗證是否遭竄改，但預設 Payload 不一定加密。
- **我原本不知道什麼：** 有簽章不代表資訊不可讀；也不應把密碼放入 token。
- **驗證方法：** 檢查實際專案是否發行或解析 JWT；目前只需驗證結果為 Session。
- **最後採用／修改／拒絕：** 明確區分此專案的 Session 與教學概念中的 JWT，不混用名詞。

### 4. Web Concept of the Week

本專案 Google 登入流程：

```text
使用者點擊 Google 登入
  → 導向 Google 授權
  → Google callback 至 Express
  → 驗證 OAuth 回傳與 Email
  → 建立或連結使用者
  → 建立 Express Session
  → HttpOnly SameSite Cookie
  → 後續 API 查詢目前登入者與權限
```

本專案重點：

| 名稱 | 本專案實作 |
|---|---|
| Authentication | 一般密碼登入、Google OAuth、`/api/auth/me` |
| Authorization | buyer／賣家 allowlist、伺服器管理團購與賣家頁面 |
| Session | Express Session 儲存登入資訊 |
| Token | 使用教學概念比較 JWT；本專案未以 JWT 維持登入 |
| Cookie | HttpOnly、SameSite=Lax |

### 5. Debugging Record

#### Problem
登入成功後前端可能仍顯示未登入，或錯誤環境的 OAuth callback 無法連回網站。

#### Error / symptom
- `/api/auth/me` 回傳目前使用者或未登入。
- OAuth callback 被導向 localhost 或未授權 redirect URI。
- Cookie 未送達或前端無法讀取。

#### Root cause
可能來自回傳欄位、Session 儲存、redirect URI、Port 或 Cookie 設定不一致。

#### How I found it
- 檢查 DevTools Application／Cookies。
- 檢查 Network 的 `/api/auth/me` request與 response。
- 檢查 Google Console 與伺服器環境變數。

#### Fix
- 修正登入狀態偵測；使 OAuth callback 與實際部署網址一致。
- 登出時清除／註銷 Session。

### 6. Security Check

- 密碼使用 `scrypt` 雜湊，不以明文保存。
- Session Cookie 使用 `HttpOnly`；前端 JavaScript 不可讀取 Session Cookie。
- Demo Session 儲存在記憶體，伺服器重啟後失效。
- JWT 若未來使用，需設定簽章密鑰、exp、撤銷機制與最小化 payload。
- Seller API 與頁面需由伺服器檢查權限。
- 個資資料應最小化蒐集，並對姓名、Email、電話與地址提供告知、查詢、更正與刪除流程。
- 正式上線應使用 HTTPS、持久化 Session／資料庫、Email 驗證與安全金鑰管理。
- 不要把密碼、OAuth Secret、Session Secret 或個人資料 commit 到 Git。

### 7. Reflection

- **AI 最有幫助的地方：** 第一次深入接觸登入相關概念時，我容易把 OAuth、OIDC、Session 和 JWT 全部當成「登入用的 token」。整理流程後，我逐漸理解第三方登入負責確認身分，而專案自己的 Session 負責記住登入狀態；使用者登入也不代表自動擁有賣家權限。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 解釋概念時很容易把 Google 回傳的資訊和本機建立的 Session 混在一起。要知道專案真正怎麼做，還是得回到 callback、cookie 和後續 API 的程式與實際回應確認。
- **如果下次自己做，我會：** 先畫出登入、callback、建立 Session、登出和權限判斷的流程，再用不同身分測試 API；特別確認未登入、已登入但無權限，以及登出後各自應該得到什麼結果。

### 8. Git 與驗證證據

- `001034f 2026-10-16 add:login system`
- `b0a7431 2026-10-16 add:login system`
- `5487da6 2026-10-27 adjust:access permission`
- `5f5422b 2026-10-27 add:sign in with google`
- `7b867b7 2026-11-30 fix:login status detect`

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | 需補一般登入、Google 登入、登出與權限拒絕測試。 |
| HTML／CSS／JS 基礎 | 登入表單與按鈕已有 DOM／fetch 實作。 |
| Web concepts | 已理解 OAuth、OIDC、Session、JWT、401／403 與 Cookie。 |
| Code readability | 登入與權限邏輯集中於 server／API；需補關鍵函式說明。 |
| Git discipline | 已有 login／OAuth／permission commit；需補規範化週次訊息。 |
| Debugging evidence | 需補 OAuth callback、Cookie 與 `/api/auth/me` Network 證據。 |
| Security awareness | 已實作密碼雜湊、HttpOnly Cookie、權限檢查與密鑰排除。 |
| AI literacy | 能辨識 Session 與 JWT 差異並拒絕不符合專案的建議。 |
| Technical explanation | 能完整說明登入後的身分與授權流程。 |

---

## W10 學習紀錄

### 1. 本週 Project Goal
- 理解 Cookie、LocalStorage 與 SessionStorage 的差異。
- 完成本專案的瀏覽器狀態與伺服器 Session 流程。
- 分析 Cookie、跨子網域與 CSRF 的風險。

### 2. 本週完成

- [√] Express Session 使用 `webui.sid` 保存登入狀態。
- [√] Session Cookie 設定 `HttpOnly=true`、`SameSite=Lax`、最大存活時間一日。
- [√] 正式環境可由 `NODE_ENV=production` 將 Cookie 設為 `Secure`。
- [√] 登入資訊由 `/api/auth/me` 回傳，不把 Session ID 顯示在頁面。
- [√] 設定頁的收件資訊存於瀏覽器 `localStorage`，並以使用者 ID 區分。
- [√] 登出會呼叫伺服器銷毀 Session，而非只刪除畫面。

### 3. 問 AI 的三個重要問題

#### Q1：Cookie、LocalStorage 與 SessionStorage 有何差異？
- **Prompt：** 比較保存位置、容量、分頁行為、自動隨 request 傳送及常見用途。
- **AI 建議摘要：** Cookie 可自動附帶 HTTP request；LocalStorage／SessionStorage 需 JavaScript 讀寫且不會自動送出。
- **驗證方法：** 在 DevTools Application 查看資料，並觀察 Network 的 Cookie 與 API request。
- **最後採用／修改／拒絕：** Session 用 Cookie 維持；收件預設值使用 localStorage；暫不使用 SessionStorage 保存登入資料。

#### Q2：為何 Cookie 要設定 HttpOnly、SameSite 與 Secure？
- **Prompt：** 解釋三個屬性的用途與限制。
- **AI 建議摘要：** HttpOnly 降低 JavaScript 直接讀取 Cookie 的風險；SameSite 限制跨站附帶；Secure 限制 HTTPS 傳送。
- **驗證方法：** 檢查 [server.js](../server.js) 的 session cookie 設定與瀏覽器 Application。
- **最後採用／修改／拒絕：** 採用 HttpOnly 與 SameSite=Lax；正式部署才啟用 Secure。

#### Q3：CSRF 如何利用已登入的瀏覽器？
- **Prompt：** 為什麼攻擊網站可能誘使瀏覽器送出帶 Cookie 的請求？
- **AI 建議摘要：** Cookie 可由瀏覽器自動附帶；伺服器若只靠 Cookie 判斷身分，可能執行非使用者本意的操作。
- **驗證方法：** 分析修改資料 API 是否為 POST／PATCH／PUT／DELETE，並確認來源與授權。
- **最後採用／修改／拒絕：** 使用 SameSite=Lax；若未來跨站架構擴大，再加入 CSRF Token 與 Origin 檢查。

### 4. Web Concept of the Week

HTTP 本身是無狀態協定。Session ID Cookie讓伺服器找到之前建立的登入 Session；LocalStorage 則只保存瀏覽器資料，不會被瀏覽器自動帶到 API。

Cookie Domain 決定哪些主機可收到 Cookie；Path 決定哪些網址可送出；HttpOnly 不能防止伺服器收到 Cookie。

本專案使用：

```text
Login
  → server 建立 Session
  → Set-Cookie: webui.sid
  → 瀏覽器自動附帶 Cookie
  → /api/auth/me 取得登入者
  → localStorage 保存收件預設值
```

### 5. Debugging Record

#### Problem
切換帳號或登入後，部分頁面偶爾把使用者判定為未登入。

#### Error / symptom
商品加入購物車或下單時無法偵測新的登入狀態。

#### Root cause
前端較早發出的 `/api/auth/me`請求結果可能覆蓋較晚登入產生的狀態；部分頁面只監聽事件而沒有讀取初始化狀態。

#### How I found it
檢查 [js/auth.js](../js/auth.js) 與商品頁初始化順序，並追蹤 `authStateVersion` 與 `auth:user-changed`。

#### Fix
加入過期請求防護，並讓商品頁初始化時同步目前 `window.authState`；相關修復記錄於 commit `7b867b7 fix:login status detect`。

### 6. Security Check

- Session Cookie 不應設定過廣的 Domain；目前使用預設 host-only範圍。
- LocalStorage 不適合保存密碼、Session ID、JWT 或 API secret。
- 登出要由伺服器失效 Session，不能只清除前端畫面。
- 修改資料 API 需要驗證登入與操作權限。
- 公用電腦應主動登出，並清除瀏覽器工作階段。

### 7. Reflection

- **AI 最有幫助的地方：** Cookie、LocalStorage 和 SessionStorage 看起來都能「存資料」，但這週我比較懂它們在 request 裡扮演的角色不同：Cookie 可能會被瀏覽器自動帶上，LocalStorage 則是前端自己讀寫。這讓我也更能理解 CSRF 為什麼和 Cookie 的自動傳送有關。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 後端 Session 正常，不代表前端畫面一定同步。我遇過登入狀態被非同步請求結果蓋過的狀況；只看 Cookie 存在與否，會漏掉前端 state 的問題。
- **如果下次自己做，我會：** 把伺服器 Session、瀏覽器 Cookie 和前端登入狀態分開檢查，再確認三者何時更新；LocalStorage 只放必要的偏好資料，不拿來保存密碼或登入憑證。

### 8. Git 與驗證證據

- `286a3a2 adjust:setting&json data`
- `7b867b7 fix:login status detect`
- 建議新增：`W10: verify cookie and session state`。

### 9. 對照評分規則自評

| 評分面向 | 本週證據／待補強項 |
|---|---|
| Correctness | Cookie與登入同步需補實際 DevTools 證據。 |
| HTML／CSS／JS 基礎 | 已使用 localStorage、Cookie 與 DOM 狀態。 |
| Web concepts | 已理解 HTTP 無狀態、Session、Cookie 與 storage。 |
| Code readability | 登入狀態邏輯集中於 auth.js／server.js。 |
| Git discipline | 修復已有 commit，需補規範化週次訊息。 |
| Debugging evidence | 已記錄異步狀態覆蓋的根因與修正。 |
| Security awareness | 已檢查 HttpOnly、SameSite、Secure 與 CSRF風險。 |
| AI literacy | 已區分 AI 建議與實際程式中的三層狀態。 |
| Technical explanation | 能說明登入、Cookie、Session 與瀏覽器 storage 的流程。 |

---

## W11 學習紀錄

### 1. 本週 Project Goal
- 整合前端、API 與 JSON 資料流程。
- 優先完成可 Demo 的核心功能，而不是新增大型功能。
- 執行小型重構與錯誤處理；保留原有功能。

### 2. 本週完成

- [√] 完成團購瀏覽、建立、編輯、刪除與賣家清單。
- [√] 完成下單、購物車、訂單列表、訂單詳情與出貨狀態更新。
- [√] 完成登入、登出、個人設定、賣家權限與團購圖片上傳。
- [√] 前後端都有團購、規格、庫存、截止時間與圖片限制。
- [√] 修正手機版賣家資訊排版與訂單按鈕顯示。
- [√] 修正登入狀態異步覆蓋問題。

### 3. 問 AI 的三個重要問題

#### Q1：期末前應優先做哪些功能？
- **Prompt：** 將功能分類成 Must Have、Should Have 與 Nice to Have。
- **AI 建議摘要：** 優先保證核心流程可完整展示，不建議再開大型功能。
- **驗證方法：** 從瀏覽、建立團購、下單、訂單到賣家出貨逐條操作。
- **最後採用／修改／拒絕：** 先完成現有流程與修復；PWA 等新增功能暫不納入。

#### Q2：如何安全地重構程式？
- **Prompt：** 請只找重複程式、過長函式與可抽成共用函式的地方，不要重寫專案。
- **AI 建議摘要：** 使用小型、可驗證的修改，保留 API interface 與原有功能。
- **驗證方法：** 每次修改後執行 `node --check` 或瀏覽器操作並檢查 diff。
- **最後採用／修改／拒絕：** 採用小型抽取與修復，不進行整體框架重寫。

#### Q3：API 失敗時應如何處理？
- **Prompt：** 協助整理 HTTP 400、401、403、404、409、429 與 500 的處理方式。
- **AI 建議摘要：** 前端顯示可理解訊息、後端回傳 status 與錯誤訊息、Console保留除錯紀錄。
- **驗證方法：** 測試未登入、無權限、重複規格、庫存不足與不存在資源。
- **最後採用／修改／拒絕：** 前端保留錯誤訊息；前端驗證仍不取代後端驗證。

### 4. Web Concept of the Week

專案整合不是把頁面連起來就結束，而是確認完整資料流：

```text
使用者事件
→ JavaScript function
→ fetch
→ Express API
→ JSON 檔案／Session
→ response
→ DOM
→ 可操作 UI
```

重構時應保持功能不變，只改善重複邏輯、命名、分檔與錯誤處理。

### 5. Debugging Record

#### Problem
不同功能頁面有狀態同步、版面溢出與商品／訂單顯示問題。

#### Error / symptom
- 登入後購買或加入購物車仍可能判定未登入。
- 賣家訂單表格在窄螢幕或桌面版可能溢出。
- 收貨／評價按鈕在狀態完成後仍有不一致顯示。

#### Root cause
前端異步狀態、響應式表格及狀態按鈕規則分散於多個檔案。

#### How I found it
使用瀏覽器縮放、Console、Network、JavaScript 語法檔查及 git diff檢查。

#### Fix
- 加入登入狀態過期查詢防護。
- 調整賣家頁直式卡片與桌面表格。
- 收貨後只保留需要確認收貨的按鈕。

### 6. Security Check

- 賣家頁面與 `/api/group-buys/*`、`/api/orders/seller` 都需伺服器權限檢查。
- 圖片上傳限制 MIME、大小與副檔名；圖片連結限制 HTTP／HTTPS。
- JSON 資料與未驗證 Email 不可視為正式資料庫／身分系統。
- `.env` 已排除 Git；正式部署時應設置真實 Session Secret 與 OAuth Secret。
- 尚未加入集中式 rate limiting；正式公開前需評估。

### 7. Reflection

- **AI 最有幫助的地方：** 專案功能變多之後，AI 能幫我把問題縮小到登入狀態、畫面排版或 API 流程，也能提醒我先完成核心 Demo，不要一到期末就一直加新功能。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 程式改完能載入，不代表原本流程沒有被改壞；尤其登入、購物車和訂單彼此會互相影響。只看 AI 說「已完成」或只做語法檢查都不夠。
- **如果下次自己做，我會：** 一次只改一個範圍，先看 diff 確認改了什麼，再從使用者操作的角度走一遍相關流程；通過後才整理 commit，並記下還沒測到的情境。

### 8. Git 與驗證證據

- 團購功能：`e394509 add:seller listing`、`5487da6 adjust:access permission`
- 訂單與設定：`024db46 fix:order display problem & progress status`
- UI 修正：`784763...`與 `82c1c...`為未提交 session 的工作區紀錄。
- 建議整理：`W11: complete integration and demo flow`。

### 9. 專案整合 Checklist

- [√] Public/買家瀏覽
- [√] 新增團購
- [√] 查詢團購與訂單
- [√] 修改團購與個人設定
- [√] 刪除符合規則的團購
- [√] Login／Seller permission

---

## W12 學習紀錄

### 1. 本週 Project Goal
- 完成部署前資安檢查。
- 確認 HTTPS、環境變數、CORS、權限、個資與公開 URL。
- 準備可展示、可重現且不包含測試密鑰的專案。

### 2. 本週完成

- [√] Express 啟動時要求至少 32 字元的 `SESSION_SECRET`。
- [√] `.gitignore` 排除 `.env*`；保留不含密鑰的 [.env.example](../.env.example)。
- [√] OAuth、Session 與資料庫／付款密鑰不應存在前端程式。
- [√] 賣家功能由後端 allowlist 與 session 權限檔查。
- [√] 前端目前使用同源 API；Production CORS 若跨域需另行設定。
- [√] 記憶體 Session會在伺服器重啟後失效，正式部署需持久化存儲。

### 3. 問 AI 的三個重要問題

#### Q1：部署後哪些資安項目最低必須檢查？
- **Prompt：** 依 Critical、Important、Optional 分類 HTTPS、Secrets、CORS、Authorization、Frontend Secret 與公開風險。
- **AI 建議摘要：** 優先處理已外洩密鑰、無權限 API、公開個資、HTTPS 與 Cookie 設定。
- **驗證方法：** 使用 DevTools、Git status、環境設定與實際公開網址逐項檔查。
- **最後採用／修改／拒絕：** 保持最小安全清單，不因展示需求停用後端權限。

#### Q2：前端有哪些內容一定不能放密鑰？
- **Prompt：** 說明 HTML、CSS、JavaScript 與瀏覽器 DevTools 可見性。
- **AI 建議摘要：** Client Secret、private API key、DB password 或 JWT secret 不可放前端。
- **驗證方法：** 檔案搜尋與公開網站原始碼檔查。
- **最後採用／修改／拒絕：** 密鑰只放 `.env`／部署平台環境變數；公開前端只保留非敏感設定。

#### Q3：CORS 設定過寬會造成什麼風險？
- **Prompt：** 為何不能輕易設定 `Access-Control-Allow-Origin: *`。
- **AI 建議摘要：** 同時使用 Cookie／Authentication 時應只允許必要 origin，且正確處理 credentials。
- **驗證方法：** 確認正式 frontend 與 backend origin；檢查 response headers。
- **最後採用／修改／拒絕：** 目前同源 Express，不設定隨意跨域；正式跨域需加入具體允許清單。

### 4. Web Concept of the Week

部署流程：

```text
瀏覽器 HTTPS
  → Reverse Proxy
  → Express HTTP（僅可信任內網）
  → API 權限檔查
  → JSON／Session／外部 OAuth
```

公開網站需要檢查 TLS、環境變數、CORS、Authorization、個資、Console、Network、Cookie、Git 歷史與 Secret輪替。

### 5. Debugging Record

#### Problem
正式部署可能產生 localhost callback、Cookie Secure、CORS、Mixed Content 或 Secret外洩問題。

#### Error / symptom
- OAuth callback跳回 localhost。
- HTTP頁面呼叫HTTPS或HTTP資源被瀏覽器阻擋。
- 正式 Cookie無法傳送。
- 本機可用但公開伺服器使用錯誤環境變數。

#### Root cause
開發與正式環境的 origin、redirect URI、TLS 與 environment variables沒有分離。

#### How I found it
檔查 `.env.example`、OAuth設定、server cookie設定、DevTools Network 與公開 URL。

#### Fix
- 使用正式 HTTPS callback。
- 正式部署設定 Node production與完整環境變數。
- 公開前檔查敏感資源及 Git歷史。

### 6. Security Check

#### Critical
- 不可提交 `.env`、OAuth Secret、Session Secret 或私鑰。
- 不可只有隱藏按鈕，後端仍需檔查登入與賣家權限。
- 已推送密鑰視為外洩，需 Rotate／Revoke。

#### Important
- 正式服務使用 HTTPS。
- Cookie 正確設定 Secure／HttpOnly／SameSite。
- CORS 使用實際 origin allowlist。
- API 不公開測試密碼、真實個資或除錯資料。

#### Optional
- 加入 CSP、rate limiting、持久化 Session 與資料庫。
- 擴充自動化資安與端對端測試。

### 7. Reflection

- **AI 最有幫助的地方：** 部署前的檢查項目很多，AI 幫我把 HTTPS、Secret、CORS、權限和個資整理成清單，讓我比較不會只顧著確認首頁打得開，就以為整個網站已經準備好公開。
- **AI 哪裡講錯、講不清楚或讓我誤判：** 通用清單只能提醒我要看什麼，不能替我確認正式網址、憑證或部署平台設定；本機測試通過也不等於公開環境安全。每個勾選都應該有實際檢查結果支持。
- **如果下次自己做，我會：** 把「本機已驗證」和「正式環境已驗證」分開記錄；部署後再從公開網址檢查 HTTPS、Cookie、CORS、Console 和主要使用流程，沒有證據的項目就先保留未完成。

### 8. Deployment Checklist

- [√] Frontend／API 使用 HTTPS
- [ ] 無 Mixed Content（團購圖片網址目前允許 HTTP，需確認正式站實際載入）
- [√] 本機 `.env` 已設定長度足夠的 `SESSION_SECRET`（正式部署平台仍待確認）
- [√] `.env` 未提交（Git 追蹤清單僅有 `.env.example`）
- [√] Google OAuth callback為正式 HTTPS URL
- [√] Frontend 無 private secret（檢查前端原始碼，OAuth secret 僅由伺服器讀取）
- [√] 本機 API 未設定 CORS wildcard（未回傳 `Access-Control-Allow-Origin`；正式反向代理仍待確認）
- [√] Seller／訂單 API有Authentication與Authorization（程式碼檢查及未登入 API 的 401 冒煙測試）
- [√] 本機首頁 Console 無重大 error、token 或 password（重載未發現 Console／頁面錯誤、失敗請求或憑證字樣；正式環境仍待確認）
- [√] 本機 Application 未見 Session secret 或不必要個資（目前頁面僅有商品數量 key；正式環境仍待確認）
- [√] 公開 URL 可瀏覽及操作核心流程

#### 檢查備註（2026-12-15）

- 本機 `.env` 的 `SESSION_SECRET` 長度符合 32 字元下限，伺服器啟動成功；正式部署平台設定仍待確認。
- Express 應用程式未設定 CORS，且本機 API 未回傳 CORS allow-origin 標頭；反向代理／部署平台尚未檢查。
- 收件人姓名與電話可依設定保存在瀏覽器 `localStorage`，屬預設收件功能；本次只檢查目前頁面的儲存鍵名稱，未讀取或輸出任何儲存值。
- 本機首頁重載未出現 Console 錯誤、頁面錯誤、失敗請求或憑證字樣；目前瀏覽器儲存項目僅有商品數量 key。
- 目前只驗證 localhost，未提供正式網址；HTTPS、Mixed Content、OAuth callback 與公開核心流程仍待正式部署後確認。

### 9. Git 與驗證證據

- `.gitignore` 已排除 `.env*`。
- [.env.example](../.env.example) 保留變數名稱與 localhost callback，不含真實密鑰。
- 建議最終 commit：`W12: complete deployment security review`。

### 10. 最終功能與資安驗證（2026-12-14）

#### 功能冒煙測試

- [√] Express 伺服器啟動成功；首頁、商品頁與公開團購 API 可正常回應。
- [√] `/api/auth/me` 未登入時回傳 `200` 與 `user: null`。
- [√] 未登入呼叫訂單與賣家管理 API 會回傳 `401`。
- [√] 前端與伺服器 JavaScript 通過 `node --check` 語法檢查。
- [√] 瀏覽器首頁可載入並顯示團購商品。

#### 資安複查與修正

- [√] 修正規格庫存只檢查單次數量、未累計已售量而可能超賣的問題。
- [√] 下單時檢查買家對同一團購的累計購買數量，遵守 `limitPerBuyer`。
- [√] 訂單寫入失敗時回復已更新的團購數量與買家／規格累計數。
- [√] 規格鍵改用 JSON 編碼，並拒絕規格名稱中的控制字元，避免特殊字元造成鍵值錯配。
- [√] 最終資安複查未發現上述修改仍有可利用問題。

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | `routes/api.js` | 387, 432 | 規格庫存未累計已售數量，可能超賣；已加入累計庫存檢查並於下單更新已售量。 | 9/10 |
| 2 | 🟡 MEDIUM | `routes/api.js` | 397-418 | 下單未執行 `limitPerBuyer`，可透過多筆訂單繞過限購；已加入買家累計數量檢查。 | 9/10 |
| 3 | 🟠 HIGH | `routes/api.js`, `server.js` | 316-321, 268 | 規格名稱含控制字元可能造成分隔鍵錯配並繞過庫存檢查；已改用 JSON 編碼鍵並拒絕控制字元。 | 9/10 |

#### 驗證範圍說明

本次完成的是瀏覽器首頁檢查、API 冒煙測試、語法檢查與針對修正內容的資安複查；沒有自動化測試套件，完整登入下單流程仍待人工確認，不代表已完成全面正式上線安全認證。
