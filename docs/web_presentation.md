# 期末專案報告架構與程式流程參考

> 本文件分成兩部分：前半是依課程文件整理的報告準備架構，後半保留並細化 `[Interaction]`、JavaScript Functions 與 API 的實際程式參考。
>
> `web.md` 與 `web_AI_rules.md` 沒有指定固定簡報頁數或逐頁標題；以下架構是依課程要求的 Project Demo、整合與安全檢查，以及評分面向整理出的建議順序。請以老師課堂或 PPT 的最新要求為準。

## 報告／簡報建議架構

| 順序 | 報告段落 | 建議內容 | 可展示證據 |
|---|---|---|---|
| 1 | 專案介紹 | 專案名稱、要解決的問題、目標使用者、展示目標 | 首頁與一句話問題描述 |
| 2 | 需求與 MVP | 買家／賣家角色、Must Have、範圍取捨；說明未做真實金流 | 功能清單、角色表與目前網站 |
| 3 | 系統架構 | Browser、HTML/CSS/JS、Express API、Session、JSON 檔案的關係 | 架構圖與資料流 |
| 4 | 介面與 RWD | 主要頁面、導覽、商品列表、商品詳情與手機版取捨 | 桌面與窄螢幕畫面 |
| 5 | 核心功能 Demo | 依買家流程展示瀏覽、選規格、購物車、示範付款、訂單；再展示賣家管理 | 實際操作網站 |
| 6 | 核心 `[Interaction]` | 選一條代表流程，逐步說明 Event、Function、API、資料、DOM、錯誤處理 | 互動流程圖、Network／DOM 證據 |
| 7 | 驗證與除錯 | 成功與失敗情境、錯誤根因、如何定位、修正後結果 | DevTools、錯誤提示、commit |
| 8 | 資安與隱私 | Authentication／Authorization、Session Cookie、密碼雜湊、輸入驗證、XSS、Secrets、部署限制 | 程式設定與安全檢查結果 |
| 9 | Git 與 AI 協作 | 如何拆小步驟、檢查 AI diff、測試、commit；說明採用／修改／拒絕的建議 | Git history、AI 紀錄、實際修改 |
| 10 | 限制、改進與總結 | Demo 限制、未完成項目、優先改善方向、個人學習收穫 | Known limitations 與下一步 |

### 評分面向對照

課程規則列出九項評量面向；報告中應讓每項都有可說明的實例，而非只列出技術名稱。

| 評分面向 | 報告中應能回答 | 建議證據 |
|---|---|---|
| Correctness | 核心流程是否成功？失敗時如何呈現？ | 可重現 Demo、成功／失敗結果 |
| HTML／CSS／JS 基礎 | 頁面結構、RWD、事件與 DOM 如何運作？ | 語意標籤、CSS 版面、代表性 JS 函式 |
| Web concepts | Browser、HTTP、API、JSON、Cookie／Session 如何合作？ | Request／Response 與登入流程圖 |
| Code readability | 程式如何分檔、命名及重用？ | repository 結構與一個關鍵模組 |
| Git discipline | 如何以小步驟保存進度？ | 有意義的 commit history |
| Debugging evidence | 實際遇到什麼問題？如何定位根因？ | symptom → root cause → fix → retest |
| Security awareness | 如何保護登入、權限、輸入與密鑰？ | 後端檢查、Cookie 設定、`.gitignore` |
| AI literacy | 如何檢查 AI 建議是否正確？ | Prompt、diff 檢查、測試與採用理由 |
| Technical explanation | 能否用自己的話解釋核心程式？ | 現場抽講一個函式或一條互動流程 |

### 建議 Demo 順序

1. 以買家帳號瀏覽團購、搜尋商品並開啟詳情。
2. 選擇規格及數量，加入購物車並填寫收件資訊。
3. 完成「示範付款」，說明不會真的扣款，並查看新訂單。
4. 確認買家與賣家的訂單狀態如何變化；以有權限的賣家帳號展示管理功能。
5. 展示一個失敗情境，例如未登入、無權限或不合法輸入，說明 UI 提示與後端驗證。
6. 最後說明 Session／Cookie、資料儲存及展示版限制。

> Demo 前請使用課程允許的測試帳號與資料。不要展示真實密碼、Session ID、OAuth Secret 或其他個資。

### 報告準備清單

- [ ] 每位報告者能說明自己負責或熟悉的程式碼。
- [ ] Demo 帳號、瀏覽器與伺服器可正常登入及操作。
- [ ] 核心功能至少走過一次完整流程。
- [ ] 準備一個錯誤情境，並能解釋根因與修正方式。
- [ ] 準備一條 `[Interaction]` 詳細流程，能從 Event 追到 API、資料與 DOM。
- [ ] 確認 GitHub 沒有 `.env`、密碼、Token、私鑰或真實個資。
- [ ] 清楚說明尚未完成的功能與展示版限制，不把未實作功能描述成已完成。

---

# 專案執行流程與 JavaScript Functions 分類

## 由啟動到頁面互動的 top-down 流程

### 1. Node.js 啟動伺服器

1. `node server.js` 載入環境變數，檢查 `SESSION_SECRET` 與 `PORT`。
2. 建立 users、group-buys、orders 三個 JSON array store；各自有獨立的寫入佇列。
3. 讀取並驗證 `config/config.json` 的賣家 Email 白名單。
4. 設定 JSON body parser 與 Session middleware。
5. 註冊 `routes/api.js` 的 API 路由，再掛載 CSS、JS、圖片及 HTML 靜態檔案路徑。
6. 設定 404 與統一錯誤處理，最後開始監聽指定 port。

### 2. 瀏覽器請求 HTML

Express 先處理 middleware，再依序檢查已註冊的 API 路由和靜態檔案。一般頁面由 `html/` 提供；`/seller.html` 會先檢查登入狀態及賣家白名單，無權限時導回首頁。

### 3. 頁面底部載入共用與頁面 JavaScript

HTML 在頁面底部載入共用檔案與頁面模組。各頁載入組合如下：

| 頁面 | 載入的 JavaScript |
|---|---|
| `index.html` | `aside.js`、`home.js`、`product.js`、`cart.js`、`auth.js` |
| `commodity.html` | `aside.js`、`catalog.js`、`product.js`、`cart.js`、`auth.js` |
| `seller.html` | `aside.js`、`cart.js`、`auth.js`、`seller.js` |
| `setting.html` | `aside.js`、`auth.js`、`setting.js` |
| `order.html` | `aside.js`、`cart.js`、`auth.js`、`order.js` |
| `order-detail.html` | `aside.js`、`cart.js`、`auth.js`、`order-detail.js` |
| `contract.html` | `aside.js`、`cart.js`、`auth.js` |

`home.js`、`catalog.js`、`product.js`、`seller.js`、`setting.js`、`order.js`、`order-detail.js` 是 ES modules；它們會載入各自的共用模組。ES module 會先載入依賴，並由瀏覽器共用同一模組實例。

### 4. 共用初始化與登入狀態

1. `aside.js` 非同步載入 `aside.html`；完成後更新側邊欄、選取目前頁面、設定數量與收合行為，最後發出 `aside:ready`。
2. `auth.js` 註冊登入表單事件並呼叫 `GET /api/auth/me`。
3. 取得登入狀態後，`renderUser()` 更新頁首並發出 `auth:user-changed`；失敗時發出 `auth:load-failed`。
4. `cart.js`、`setting.js`、`seller.js`、`order.js`、`order-detail.js`、`product.js` 監聽登入事件，依使用者狀態更新畫面或處理等待中的操作。
5. 各頁也會檢查 `window.authState.ready`，避免頁面模組比登入回應晚執行時漏掉初始狀態。

### 5. 頁面取得資料並呈現

- **首頁**：`home.js` 呼叫 `GET /api/group-buys`，排序並顯示最新團購；搜尋與分類變更會重新 render。
- **商品列表**：`catalog.js` 取得公開團購，依分類、關鍵字、排序及頁碼 render 卡片。
- **商品與購物車**：`product.js` 建立商品、購物車、結帳 dialog；需要時載入團購資料、讀取使用者的 localStorage 購物車並處理下單。
- **賣家中心**：收到 `aside:ready` 後初始化管理介面，呼叫 `GET /api/group-buys/mine` 和 `GET /api/orders/seller`；新增、編輯、刪除團購或標記出貨時呼叫相應 API。
- **個人設定**：`setting.js` 依登入狀態 render 表單；儲存名稱呼叫 `PATCH /api/auth/profile`，預設收件資料則存在該使用者的 localStorage。
- **訂單列表**：`order.js` 依登入者呼叫 `GET /api/orders/mine`，若伺服器不可用則嘗試讀取舊的本機訂單，再依狀態 render。
- **訂單詳情**：`order-detail.js` 依網址中的訂單 ID 載入訂單；確認收貨時呼叫 `POST /api/orders/:orderId/complete`。

### 6. 事件驅動的資料同步

- `progress.js` 每 10 秒在頁面可見時發出 `group-buy-progress:updated`；首頁、商品列表、商品詳情、訂單及賣家中心據此更新資料或畫面。
- 購物車異動發出 `cart:updated`；`cart.js` 更新頁首數量。
- 訂單狀態改變發出 `orders:updated`；訂單列表、訂單詳情及側邊欄數量會重新載入。
- 登入狀態改變發出 `auth:user-changed`；各模組據此更新登入 UI、權限呈現及使用者資料。
- 許多頁面也會在視窗重新取得焦點時重新載入訂單資料。

## JavaScript Functions 依功能分類

以下列出 `js/` 中宣告的具名函式；同一函式可能同時涉及多個責任。事件監聽中的匿名 callback 依綁定事件集中整理於「事件處理」。

### 1. 啟動／初始化

- `aside.js`：`setupSidebarCounts()`、`setupProductCount()`、`setupOrderCount()`、`setupSidebarToggle()`；側邊欄載入完成後呼叫。
- `auth.js`：`loadCurrentUser()`；模組載入後立即確認登入狀態。
- `seller.js`：`initializeSellerPage()`；賣家頁側邊欄完成載入，或管理 modal 已存在時啟動。
- `seller.js`：`setupGroupForm()`；開啟新增／編輯團購表單時初始化欄位與送出事件。
- 其他頁面模組在載入時立即查找 DOM、註冊事件並執行初始載入，無另外包成單一 `init()` 函式。

### 2. 資料載入／儲存／API

- `auth.js`：`readResponse()`、`loadCurrentUser()`。
- `aside.js`：`setupProductCount()`、`setupOrderCount()`；內部的 `updateCount()` 載入商品／訂單數量。
- `home.js`：`loadGroupBuys()`。
- `catalog.js`：`loadPublicGroupBuys()`。
- `product.js`：`readCart()`、`loadGroupBuys()`。
- `orders.js`：`ordersStorageKey()`、`getOrders()`、`readOrderResponse()`、`fetchOrders()`、`createPaidOrder()`、`completeOrder()`。
- `recipient.js`：`getRecipientDefaultsKey()`、`readRecipientDefaults()`。
- `order.js`：`loadUserOrders()`。
- `order-detail.js`：`loadOrder()`。
- `seller.js`：`readSellerResponse()`、`loadSellerOrders()`、`loadGroupBuys()`。
- `setting.js`：`submitSettings()`；儲存個人資料至 API，並儲存預設收件資料至 localStorage。

### 3. DOM render／畫面內容

- `auth.js`：`renderUser()`。
- `aside.js`：`updateSellerMenu()`、`setActiveMenu()`。
- `cart.js`：`renderCartBadge()`。
- `home.js`：`renderHomeCatalog()`。
- `catalog.js`：`showCatalogMessage()`、`createPageLink()`、`renderCatalog()`。
- `group-card.js`：`createGroupBuyCard()`。
- `progress.js`：`updateGroupBuyProgressBar()`。
- `order.js`：`createElement()`、`renderOrderItem()`、`getStatusLine()`、`renderOrderCard()`、`renderOrders()`、`showLoadStatus()`。
- `order-detail.js`：`createElement()`、`renderOrderMessage()`、`renderMissingOrder()`、`renderItems()`、`renderTimeline()`、`renderOrderDetail()`。
- `product.js`：`showProductMessage()`、`renderCart()`、`renderCheckoutSummary()`、`renderProduct()`、`formatDeadline()`。
- `seller.js`：`createCell()`、`renderSellerOrder()`、`renderEmptySellerOrderRow()`、`renderGroupBuy()`、`renderEmptyGroupRow()`、`getCreateGroupFormMarkup()`、`updateGroupBuyList()`、`updateGroupCount()`、`updateSellerStats()`、`showGroupStatus()`、`showSellerOrderStatus()`。
- `setting.js`：`renderSettings()`、`showSettingsStatus()`。

### 4. UI state 修改／使用者操作

- `auth.js`：`showAuthMessage()`、`setAuthMode()`。
- `filter.js`：`filterCards()`。
- `order.js`：`setActiveFilter()`。
- `product.js`：`updateCartItem()`、`openCheckout()`、`updateCheckoutLocation()`、`continueToDemoPayment()`、`confirmDemoPayment()`、`openCart()`、`promptLogin()`、`requestAuthenticatedAction()`、`performAuthenticatedAction()`、`updateSelectedVariant()`、`updateQuantityControls()`、`chooseVariant()`、`openProduct()`、`addActiveProductToCart()`。
- `seller.js`：`shipSellerOrder()`、`deleteGroupBuy()`、`updateGroupFilters()`、`openCreateGroupModal()`、`addVariant()`、`updateVariantControls()`、`updateStockTotal()`。
- `setting.js`：`submitSettings()`。
- `aside.js`：內部的 `setCollapsed()` 修改側邊欄展開／收合狀態。

### 5. Event handler 與事件關係

- `auth.js`：`submitCredentials()` 處理登入／註冊表單；匿名 handlers 處理開啟、關閉、切換模式、Google 登入及登出。
- `aside.js`：監聽登入狀態更新賣家選單；`updateCount()` 會因登入、訂單更新、視窗 focus 或 storage 事件重新讀取數量；匿名 handlers 控制側邊欄按鈕、遮罩與螢幕尺寸變更。
- `cart.js`：監聽登入、`cart:updated`、storage 事件後執行 `renderCartBadge()`。
- `filter.js`：搜尋輸入／送出及分類點擊後執行 `filterCards()`。
- `home.js`：搜尋、分類與 `group-buy-progress:updated` 事件觸發 render 或重新載入。
- `catalog.js`：搜尋、分類、排序及 `group-buy-progress:updated` 事件觸發 render 或重新載入。
- `product.js`：處理商品卡、購物車、數量、規格、圖片縮圖、結帳、登入等操作；監聽登入、進度事件，依 URL 的 `?group=` 開啟指定商品。
- `seller.js`：團購表單送出會呼叫 `setupGroupForm()` 內的處理流程；出貨按鈕呼叫 `shipSellerOrder()`、刪除按鈕呼叫 `deleteGroupBuy()`；登入、`aside:ready` 與進度事件會初始化或重新載入資料。
- `setting.js`：`submitSettings()` 處理表單送出；監聽登入及登入狀態載入失敗事件。
- `order.js`：`loadUserOrders()` 回應登入及訂單／團購進度變更；篩選、提醒、載入更多按鈕處理列表 UI。
- `order-detail.js`：`loadOrder()` 回應登入、訂單／團購進度變更及 focus；確認收貨按鈕呼叫完成訂單 API。
- `progress.js`：可見頁面每 10 秒發出 `group-buy-progress:updated`。

## Event 操作與 DOM 影響

### Event 是什麼？

Event（事件）是瀏覽器或程式用來通知「某件事發生了」的訊息。例如使用者輸入文字會觸發 `input`，成功登入會觸發自訂的 `auth:user-changed`。Listener（監聽器）綁在特定 DOM element、`document` 或 `window` 上；事件發生時，瀏覽器執行對應 callback，再由 callback 呼叫具名函式或直接更新畫面。

- **原生事件**：由瀏覽器或使用者操作產生，例如 `click`、`submit`、`change`、`focus`、`storage`。
- **自訂事件**：程式使用 `dispatchEvent()` 主動發出，例如 `cart:updated`、`orders:updated`。這些事件讓模組彼此通知，不需直接互相呼叫。
- **事件委派**：Listener 綁在較上層的 `document` 或列表容器，再用 `event.target.closest()` 判斷實際被操作的子元素；適合動態產生的商品卡或列表列。
- 各操作的「Possible side effect」描述目前程式的連動範圍；只改本頁 DOM 的事件不會自動呼叫其他模組。

### Interaction 格式

以下每個操作都使用同一組欄位：

- **Event**：瀏覽器原生事件或程式發出的自訂事件。
- **Listener**：綁定事件的 DOM element；若沒有 JavaScript listener，會註明由 HTML 預設導覽或表單行為處理。
- **Function**：實際執行的 handler 與後續函式。
- **Precondition**：操作成立的前提，例如已登入、已載入資料、購物車不為空或具有賣家權限。
- **Input / state**：使用者輸入值，以及流程開始前重要的頁面／資料狀態。
- **DOM target**：使用者操作的元素及程式會更新的元素。
- **DOM change**：屬性、文字、節點、顯示狀態或導覽位置如何變化。
- **UI result**：使用者實際看到的結果。
- **API / data flow**：若有網路請求，記錄 HTTP method、endpoint、主要 request／response，以及資料保存位置；純 UI 互動寫「無」。
- **Validation / permission**：前端檢查與後端驗證分開描述；需要登入或角色權限時說明在哪一端檢查。
- **Failure / edge case**：列出至少一個失敗情境，以及錯誤訊息、按鈕狀態或資料如何恢復。
- **Possible side effect**：API、localStorage、Cookie／Session、跨模組事件或其他既有功能連動。
- **Security / privacy**：此流程涉及的身分、權限、個資或不可信輸入；若無特別風險，說明原因。
- **Verification evidence**：能重現結果的步驟與證據，例如 DevTools Network、Console、DOM、畫面截圖或測試結果。未實際驗證時標示「待驗證」，不推測為通過。

#### 報告用的 Interaction 詳細說明方式

平常文件可沿用上方精簡欄位；口頭報告或書面分析核心功能時，建議額外補齊「前置狀態、資料流、失敗處理、資安責任與驗證證據」。不必每個小按鈕都做同樣長度的逐字稿，優先選一條具有代表性的端到端流程。

可複製下列模板，並以程式實際行為填寫：

```markdown
#### [Interaction] <使用者可理解的操作名稱>

- **目的：** 這個操作解決什麼需求？
- **Precondition：** 登入、權限、資料載入或其他前置條件。
- **Event / Listener：** 由何種事件觸發、綁在哪個 DOM element。
- **Input / state：** 使用者輸入與開始時的重要狀態。
- **Function sequence：** `handler()` → `helper()` → `API/helper()`。
- **Validation / permission：** 前端檢查什麼；後端重新檢查什麼。
- **API / data flow：** method、endpoint、重要 request／response、資料存放位置。
- **DOM target / change：** 哪些節點或屬性改變。
- **UI result：** 成功時使用者看到什麼。
- **Failure / edge case：** 失敗時如何提示、恢復或保留輸入。
- **Side effect：** Cookie／Session、localStorage、自訂事件或其他模組更新。
- **Security / privacy：** 身分授權、輸入處理與個資考量。
- **Verification evidence：** 可重現步驟與觀察到的結果；未執行的項目標「待驗證」。
```

#### 報告示範：確認示範付款並建立訂單

此例用來示範如何將既有 `[Interaction]` 擴寫成完整資料流；請 Demo 前重新操作並記錄當次實際結果。

- **目的：** 將購物車與收件資料送到伺服器，建立一筆展示用訂單；不會進行真實金流扣款。
- **Precondition：** 使用者已登入、購物車有品項、收件資料已完成，且商品仍可購買。
- **Event / Listener：** 點擊 `.checkout-payment__confirm`，由 `product.js` 的 click handler 執行。
- **Input / state：** 目前使用者、購物車品項／數量、收件資料與配送方式。
- **Function sequence：** `confirmDemoPayment()` → `orders.js` 的 `createPaidOrder()` → `POST /api/orders`。
- **Validation / permission：** 前端檢查結帳資料；後端依 Session 確認使用者，並驗證訂單品項、數量與可購買資料。前端檢查不能取代後端檢查。
- **API / data flow：** 成功後由伺服器建立訂單並更新團購資料；訂單及團購資料寫入伺服器 JSON store。
- **DOM target / change：** 確認按鈕、購物車、結帳成功區與錯誤區；處理中停用按鈕，成功清空該使用者購物車並顯示訂單資訊。
- **UI result：** 成功顯示示範付款成功及訂單連結；失敗顯示錯誤。
- **Failure / edge case：** API 失敗時購物車應保留，讓使用者可以重試；需另外測試商品庫存或成團狀態已變更的情境。
- **Side effect：** 成功後發出 `cart:updated`、`group-buy-progress:updated` 與 `orders:updated`，同步購物車數量、商品進度及訂單畫面。
- **Security / privacy：** 伺服器以 Session 辨識使用者，不能信任前端送來的價格、使用者身分或權限；不要在報告截圖中曝光 Session Cookie 或真實收件資料。
- **Verification evidence：** Demo 時可觀察 Network 的 `POST /api/orders`、回應狀態、訂單畫面與購物車清空結果；尚未實測的失敗情境需標「待驗證」。

報告時可以用一句話先總結流程，再往下追：

```text
使用者點擊確認
→ 前端送出訂單資料
→ 後端以 Session 辨識買家並再次驗證資料
→ 儲存訂單與更新團購
→ 前端顯示結果並通知相關模組刷新
```

若被問到程式碼細節，應能指出對應的 HTML control、handler、API route 與資料儲存位置；不要只背流程圖。

### 登入、註冊與帳號

#### [Interaction] 開啟登入／註冊視窗

- **Event:** `click`
- **Listener:** `#auth-open-button`
- **Function:** 匿名 callback → `setAuthMode(false)`
- **DOM target:** `#auth-dialog`、`#auth-title`、`#auth-identifier`
- **DOM change:** 開啟 dialog，切到登入模式，清空密碼與提示，將焦點移到識別欄位。
- **UI result:** 顯示 Email／使用者名稱與密碼欄位，可再切換註冊。
- **Possible side effect:** 僅改變登入 UI。

#### [Interaction] 關閉登入／註冊視窗

- **Event:** 關閉按鈕 `click` 或原生 dialog `close`（例如按 Escape）。
- **Listener:** `#auth-close-button` 的 click listener；`product.js` 另監聽 `#auth-dialog` 的 `close`。
- **Function:** click callback 呼叫 `authDialog.close()`；close 時若有等待中的商品操作，清除操作並由 `showProductMessage()` 顯示取消提示。
- **DOM target:** `#auth-dialog`、商品詳情狀態訊息。
- **DOM change:** 關閉登入 dialog；若等待中的商品操作被取消，清除 pending action 並更新商品提示。
- **UI result:** 返回原頁面；已取消登入時顯示需登入的提示。
- **Possible side effect:** 不會登出或送 API；只有商品流程先要求登入時才有等待操作要取消。

#### [Interaction] 從未登入的設定頁前往登入

- **Event:** 點擊「登入／註冊」或「前往首頁登入」連結的原生 `click`／導覽。
- **Listener:** `html/setting.html` 的 `#settings-auth-link` 或登入提示區 `<a href="index.html">`；沒有 JavaScript click listener。
- **Function:** 瀏覽器載入首頁；首頁的 `auth.js` 再呼叫 `loadCurrentUser()`。
- **DOM target:** 連結及新載入的首頁登入 dialog。
- **DOM change:** 導覽至 `index.html`；使用者需再按首頁登入入口開啟 dialog。
- **UI result:** 返回首頁後手動開啟登入／註冊。
- **Possible side effect:** 設定頁不會保留未登入時輸入的內容。

#### [Interaction] 切換登入與註冊

- **Event:** `click`
- **Listener:** `#auth-mode-toggle`
- **Function:** 匿名 callback → `setAuthMode()`
- **DOM target:** `#auth-title`、`#auth-submit-button`、`#auth-identifier-label`、`#auth-username-field`、`#auth-password`、`#auth-status`
- **DOM change:** 更新欄位標籤、placeholder、autocomplete、註冊名稱欄位的顯示與必填狀態，清除密碼與狀態訊息。
- **UI result:** 同一個 dialog 切換為「登入」或「建立帳號」表單。
- **Possible side effect:** 不會送出 API；註冊不會寄送 Email 驗證信。

#### [Interaction] 登入或建立帳號

- **Event:** `submit`
- **Listener:** `#auth-form`
- **Function:** `submitCredentials()` → `readResponse()` → 成功時 `renderUser()`
- **DOM target:** `#auth-submit-button`、`#auth-status`、`#auth-dialog`、頁首 `#auth-user`、`#user-name`、`#logout-button`
- **DOM change:** 送出期間停用按鈕並顯示進度；失敗顯示錯誤；成功關閉 dialog、重設表單並更新登入者資訊。
- **UI result:** 成功登入／註冊後頁首顯示使用者名稱與登出按鈕。
- **Possible side effect:** 呼叫 `POST /api/auth/login` 或 `POST /api/auth/register`；`renderUser()` 設定 `window.authState` 並發出 `auth:user-changed`，使購物車、設定、訂單與賣家區域同步。

#### [Interaction] Google 登入

- **Event:** `click`
- **Listener:** `#auth-google-button`
- **Function:** 匿名 callback → `window.location.assign("api/auth/google")`；回站後由 `loadCurrentUser()` 接續。
- **DOM target:** `#auth-google-button`、`#auth-status`、瀏覽器目前頁面。
- **DOM change:** 顯示連線提示並停用按鈕，接著導向 Google OAuth。
- **UI result:** 完成 Google 驗證後回到網站；失敗時顯示登入錯誤提示。
- **Possible side effect:** 會離開目前頁面並經過 Google OAuth；OAuth 未設定或失敗會透過 `authError` 參數回到登入 dialog。

#### [Interaction] 登出

- **Event:** `click`
- **Listener:** `#logout-button`
- **Function:** 匿名 async callback → `POST /api/auth/logout` → `renderUser(null)`
- **DOM target:** `#logout-button`、`#auth-user`、`#user-name`、頁面上依使用者狀態顯示的內容。
- **DOM change:** 確認後顯示忙碌狀態；成功隱藏登入者與登出按鈕，顯示登入入口。
- **UI result:** 使用者登出，需重新登入才能操作購物車、訂單或賣家功能。
- **Possible side effect:** 成功發出 `auth:user-changed`；賣家資料被清除、設定表單切回登入提示、訂單重載為未登入狀態。使用者按取消則不送出請求。

#### [Interaction] 載入頁面時恢復登入狀態

- **Event:** 頁面 JS 初始化；不是使用者 DOM event。
- **Listener:** 無；`auth.js` 載入後直接呼叫 `loadCurrentUser()`。
- **Function:** `loadCurrentUser()` → `readResponse()` → `renderUser()`。
- **DOM target:** 頁首登入資訊及各模組監聽 `auth:user-changed` 的畫面。
- **DOM change:** `/api/auth/me` 成功時更新使用者 UI；若失敗則發出 `auth:load-failed`。
- **UI result:** 重新整理後維持伺服器 Session 所代表的登入狀態。
- **Possible side effect:** 透過自訂事件同步購物車數量、設定表單、訂單與賣家頁；不依賴瀏覽器儲存登入密碼。

### 導覽、搜尋與商品瀏覽

#### [Interaction] 開啟首頁、瀏覽商品、我的訂單、設定或賣家中心

- **Event:** 點擊 `<a>` 的原生 `click`／導覽。
- **Listener:** HTML 錨點預設導覽；側邊選單由 `aside.js` 非同步載入到 `#aside-container`，沒有額外的導覽 click handler。
- **Function:** 瀏覽器載入 `href` 指向的頁面；新頁面的模組各自初始化。`/seller.html` 另由伺服器檢查賣家權限。
- **DOM target:** `.menu__link` 及新頁面的 document。
- **DOM change:** 目前頁面被目標 HTML 取代；新頁面載入後 `setActiveMenu()` 標記目前選單。
- **UI result:** 可在首頁、商品目錄、我的訂單、設定、聯絡頁之間切換。
- **Possible side effect:** 頁面導覽會重新載入頁面與初始資料；未登入或不在賣家白名單時開啟賣家中心會被導回首頁。**付款成功後不會自動跳到「我的訂單」列表**，可點側邊欄「我的訂單」前往。

#### [Interaction] 收合／展開側邊欄

- **Event:** `click`、overlay `click`、`MediaQueryList change`
- **Listener:** `#sidebar-toggle`、`.overlay`、`window.matchMedia("(max-width: 960px)")`
- **Function:** `setupSidebarToggle()` 內的 `setCollapsed()`。
- **DOM target:** `.app`、`#sidebar-toggle`。
- **DOM change:** 切換 `.sidebar-collapsed`，更新 `aria-expanded` 與 `aria-label`；尺寸跨過 960px 時跟隨桌面／手機預設狀態。
- **UI result:** 桌面可收合側欄，手機側欄以抽屜方式開啟或關閉。
- **Possible side effect:** 只影響目前頁面的版面狀態。

#### [Interaction] 搜尋首頁商品

- **Event:** 搜尋欄 `input`；表單 `submit`。
- **Listener:** `home.js` 的 `.search input[name="q"]` 與 `.search`。
- **Function:** `renderHomeCatalog()`。
- **DOM target:** `#home-hot-cards`、`#home-catalog-status`。
- **DOM change:** 依關鍵字篩選資料並重新建立首頁商品卡片或空結果訊息。
- **UI result:** 首頁最多顯示符合條件的 4 個最新團購。
- **Possible side effect:** 不呼叫 API；送出表單會 `preventDefault()`，不重新載入頁面。

#### [Interaction] 篩選首頁商品分類

- **Event:** `click`
- **Listener:** `home.js` 的 `[data-category]` 按鈕／連結。
- **Function:** click callback 更新分類狀態後呼叫 `renderHomeCatalog()`。
- **DOM target:** 分類按鈕／連結、`#home-hot-cards`、`#home-catalog-status`。
- **DOM change:** 更新 `is-active`、`aria-current`，重繪符合分類的商品卡片。
- **UI result:** 首頁只顯示選定分類的最新團購。
- **Possible side effect:** 不影響商品目錄的獨立篩選狀態。

#### [Interaction] 搜尋、分類、排序及分頁瀏覽商品

- **Event:** 搜尋 `input`／`submit`、分類 `click`、排序 `change`、分頁連結原生導覽。
- **Listener:** `catalog.js` 的搜尋欄、表單、`.toolbar [data-category]`、`#sort-select`；分頁連結不另設 click listener。
- **Function:** 搜尋／分類／排序時 `renderCatalog()`；初始及團購進度變更時 `loadPublicGroupBuys()`；分頁由瀏覽器讀取 `?page=` 後重新載入。
- **DOM target:** `.cards`、`.pagination`、`.result-range`、`.result-total`、`#catalog-status` 與分類按鈕。
- **DOM change:** 重繪商品卡、分頁、筆數與分類選取狀態；排序可選建立時間、截止時間、進度或價格。
- **UI result:** 可搜尋並瀏覽分頁商品；點擊分頁後仍透過 URL query 保留頁碼。
- **Possible side effect:** 公開資料由 `GET /api/group-buys` 取得；團購進度事件會觸發重新載入。`filter.js` 的 `filterCards()` 雖存在，但目前 HTML 未載入 `filter.js`，不是此頁實際執行路徑。

#### [Interaction] 在其他頁面使用頂端搜尋欄

- **Event:** 搜尋欄 `input`；表單 `submit`。
- **Listener:** `seller.html`、`setting.html`、`order.html`、`order-detail.html`、`contract.html` 的 `.search` 欄位目前沒有頁面 JS handler；`filter.js` 也未被這些頁面載入。
- **Function:** 沒有搜尋函式執行。
- **DOM target:** 頂端 `.search` 表單與搜尋欄。
- **DOM change:** 輸入時不會篩選目前頁面內容；送出時依表單預設行為提交／導覽。
- **UI result:** 這些頁面的搜尋欄目前不會搜尋商品或訂單。
- **Possible side effect:** 不影響目前列表，但可能因表單預設送出而重新載入頁面；這是目前未串接的 UI。

#### [Interaction] 開啟商品詳情

- **Event:** 商品卡區域 `click`，或進入帶有 `?group=<id>` 的商品網址。
- **Listener:** `product.js` 的 `document` click 委派 listener；URL 開啟由模組初始化時讀取 query。
- **Function:** click callback → `openProduct()` → `loadGroupBuys()` → `renderProduct()`；URL 入口使用同一載入與開啟流程。
- **DOM target:** `.cards .card`、動態建立的商品詳情 dialog。
- **DOM change:** 將商品圖片、價格、規格、庫存、進度、截止時間及配送資訊 render 到 dialog 並開啟。
- **UI result:** 在目前頁面彈出商品詳情，可選規格與數量。
- **Possible side effect:** 最新商品資料從 `GET /api/group-buys` 載入；點卡片內的連結亦會被委派 listener 接手，不一定離開目前頁面。

#### [Interaction] 切換規格、圖片與購買數量

- **Event:** 規格／縮圖 `click`；數量按鈕 `click` 或數量欄位 `input`。
- **Listener:** `.product-detail__variants`、`.product-detail__thumbnails`、商品 dialog 內 `[data-quantity-step]` 按鈕與 `input[name="quantity"]`。
- **Function:** 規格 → `chooseVariant()`；數量 → `updateQuantityControls()`；縮圖由匿名 callback 更新主圖。
- **DOM target:** 規格按鈕、主圖片、縮圖、數量欄位、庫存文字、小計、加入／購買按鈕及狀態訊息。
- **DOM change:** 更新所選樣式、主圖、數量、庫存上限、價格小計與按鈕 disabled 狀態；無效數量會修正並顯示提示。
- **UI result:** 使用者能確認目前要購買的規格及數量。
- **Possible side effect:** 只更新目前 dialog 的暫存狀態，不改伺服器庫存或購物車，直到按下加入或購買。

### 購物車、結帳與我的訂單

#### [Interaction] 開啟購物車

- **Event:** `click`
- **Listener:** `product.js` 綁在 `document`，以 `event.target.closest(".cart")` 判斷頂端購物車連結。
- **Function:** click callback → `requestAuthenticatedAction("cart")` → `openCart()`；若登入狀態尚未確認則等待結果。
- **DOM target:** `.cart`、購物車 dialog、`.cart-items`、`.cart-total`、`.cart-empty`。
- **DOM change:** 讀取該使用者 localStorage 購物車、繪製項目及總額並開啟 dialog；讀取失敗時在商品詳情顯示錯誤。
- **UI result:** 顯示購物車內容及「填寫購買與收件資訊」按鈕。
- **Possible side effect:** 未登入時會要求登入；成功登入後接續原本開啟購物車的操作。

#### [Interaction] 加入購物車／立即購買

- **Event:** `click`
- **Listener:** 商品詳情的 `.product-detail__add` 與 `.product-detail__buy`。
- **Function:** click callback → `requestAuthenticatedAction()` → `performAuthenticatedAction()` → `addActiveProductToCart()`。
- **DOM target:** 商品詳情狀態訊息、目前使用者的 `webui-cart-items:<userId>` localStorage、頂端購物車徽章。
- **DOM change:** 驗證規格、數量與可購買庫存後寫入或更新購物車項目；顯示成功訊息。
- **UI result:** 「加入購物車」保留在商品流程；「立即購買」會在加入後關閉詳情並直接開結帳表單。
- **Possible side effect:** 未登入時先要求登入並在登入成功後續做；寫入後發出 `cart:updated` 更新頁首徽章。「立即購買」仍不會即時付款。

#### [Interaction] 修改或刪除購物車項目

- **Event:** `click`
- **Listener:** `.cart-items` 的事件委派 listener，匹配 `[data-cart-action]`。
- **Function:** callback → `updateCartItem(action, itemId)` → `renderCart()`。
- **DOM target:** 被操作的購物車列、localStorage、購物車空狀態與總額。
- **DOM change:** 增加／減少數量或移除品項；更新總額、空購物車提示及操作狀態訊息。
- **UI result:** 購物車立即顯示更新後內容。
- **Possible side effect:** 寫回目前使用者的 localStorage 並發出 `cart:updated`，同步頂端徽章；增加數量受商品可購買量限制。

#### [Interaction] 開始結帳與填寫收件資訊

- **Event:** `click`
- **Listener:** `.cart-checkout` 按鈕；取貨方式的 `change` listener 另更新欄位。
- **Function:** `openCheckout()`；配送選擇變更時 `updateCheckoutLocation()`。
- **DOM target:** 結帳 dialog、`.checkout-summary`、買家／收件欄位、`.checkout-location`、`.checkout-address`。
- **DOM change:** 以登入者與預設收件資料填入欄位，呈現購物車摘要；選宅配時顯示地址欄，選超商時要求門市欄。
- **UI result:** 使用者確認品項與數量後填寫或修正收件及配送方式。
- **Possible side effect:** 預設收件資料從該使用者 localStorage 讀取；此階段尚未建立伺服器訂單。

#### [Interaction] 關閉商品、購物車或結帳視窗

- **Event:** 關閉按鈕 `click`；點擊 dialog 背景區域時為 dialog `click`。
- **Listener:** 各 dialog 內 `.product-dialog__close`；商品詳情及購物車 dialog 本身也監聽背景點擊。
- **Function:** 匿名 callback 呼叫對應 dialog 的 `.close()`。
- **DOM target:** 商品詳情、購物車或結帳 dialog。
- **DOM change:** 關閉被操作的 dialog，不會重繪頁面。
- **UI result:** 回到原本的商品頁面。
- **Possible side effect:** 關閉本身不會清除購物車或建立訂單；付款成功畫面的「繼續逛逛」另有專用關閉操作。

#### [Interaction] 送出收件資料並進入付款確認

- **Event:** `submit`
- **Listener:** `.checkout-form`
- **Function:** `continueToDemoPayment()`
- **DOM target:** 結帳表單、付款確認區、`.checkout-form__error`。
- **DOM change:** 驗證必填與配送欄位；有效時暫存本次購買資料、隱藏表單並顯示付款確認金額。
- **UI result:** 顯示付款方式與「確認付款」按鈕；無效資料留在表單並依瀏覽器／頁面提示修正。
- **Possible side effect:** 呼叫 `preventDefault()`，不做一般表單導航；尚未扣款或寫入訂單。

#### [Interaction] 返回修改收件資訊

- **Event:** `click`
- **Listener:** `.checkout-payment__back`
- **Function:** 匿名 callback。
- **DOM target:** `.checkout-payment`、`.checkout-form`、`#checkout-dialog-title`。
- **DOM change:** 隱藏付款確認、重新顯示收件表單並恢復標題。
- **UI result:** 可返回修正資料，不必重新選商品。
- **Possible side effect:** 不送 API、不建立訂單。

#### [Interaction] 確認示範付款並建立訂單

- **Event:** `click`
- **Listener:** `.checkout-payment__confirm`
- **Function:** `confirmDemoPayment()` → `orders.js` 的 `createPaidOrder()`。
- **DOM target:** 確認按鈕、`webui-cart-items:<userId>`、`.checkout-success`、`.checkout-error`。
- **DOM change:** 忙碌期間停用按鈕；成功後清空購物車、顯示訂單編號／狀態及「查看訂單」連結。
- **UI result:** 顯示示範付款成功，不會實際扣款。若失敗則顯示錯誤且保留購物車。
- **Possible side effect:** `POST /api/orders` 建立伺服器訂單並更新團購已付款量；成功後發出 `cart:updated`、`group-buy-progress:updated`、`orders:updated`，同步商品進度、側邊欄數量、訂單與賣家資料。

#### [Interaction] 下單後查看訂單詳情

- **Event:** `click` 成功畫面中的「查看訂單」連結；HTML 原生導覽。
- **Listener:** 沒有 JavaScript click listener；`confirmDemoPayment()` 先將連結 `href` 設為 `order-detail.html?id=<orderId>`。
- **Function:** 瀏覽器開啟詳情頁；`order-detail.js` 依 `id` 呼叫 `loadOrder()`，資料由 `fetchOrders()` 取得。
- **DOM target:** `.checkout-success__detail`、新頁 `#order-detail-content`。
- **DOM change:** 導向訂單詳情頁並呈現品項、收件資訊、狀態及時間軸。
- **UI result:** 進入**該筆訂單詳情**，不是「我的訂單」列表。
- **Possible side effect:** 若要查看所有訂單，需另外點側邊欄「我的訂單」；導覽重新載入頁面，但訂單已保存於伺服器。

#### [Interaction] 成功下單後選擇繼續逛逛

- **Event:** `click`
- **Listener:** `.checkout-success__close`
- **Function:** 匿名 callback → `checkoutDialog.close()`
- **DOM target:** 結帳成功 dialog。
- **DOM change:** 關閉成功畫面，不導向其他頁面。
- **UI result:** 回到目前商品頁繼續瀏覽。
- **Possible side effect:** 訂單已建立且購物車已清空；不會撤銷或刪除訂單。

#### [Interaction] 前往我的訂單列表

- **Event:** 點擊側邊欄「我的訂單」連結的原生 `click`／導覽。
- **Listener:** HTML `<a href="order.html">` 預設導覽，無 JavaScript click handler。
- **Function:** 載入 `order.html` 後，`order.js` 的 `loadUserOrders()` 取得伺服器訂單並呼叫 `renderOrders()`。
- **DOM target:** 新頁 `#order-list`、`#ended-order-list`、訂單筆數與狀態篩選區。
- **DOM change:** 建立各筆訂單卡片，更新狀態、筆數、空畫面或錯誤提示。
- **UI result:** 顯示目前登入者所有訂單，可依狀態篩選或點開詳情。
- **Possible side effect:** 未登入會顯示空列表；API 失敗時會嘗試顯示本機舊訂單。下單成功不會自動導航到此頁。

#### [Interaction] 篩選訂單、查看提醒與載入更多

- **Event:** 篩選按鈕／提醒 `click`；「載入更多」`click`。
- **Listener:** `order.js` 的 `[data-filter]`、`.order-reminder`、`.order-load-more`。
- **Function:** 篩選及提醒 → `setActiveFilter()` → `renderOrders()`；載入更多 callback 增加 `visibleCount` 後呼叫 `renderOrders()`。
- **DOM target:** 篩選按鈕、提醒、`#order-list`、`#ended-order-list`、空狀態及載入更多按鈕。
- **DOM change:** 更新選取狀態與可見訂單卡片；每次切換 filter 將可見數量重設為 10。
- **UI result:** 可只看待處理狀態、單一狀態或載入更多已取得的訂單。
- **Possible side effect:** 篩選及載入更多只變更目前頁面，不重新呼叫 API；訂單更新事件才重新載入資料。

#### [Interaction] 展開或收合已結束訂單

- **Event:** 原生 `<summary>` `click`（鍵盤 Enter／Space 亦可）。
- **Listener:** `html/order.html` 的 `<details id="ended-orders">` 原生行為；沒有 JavaScript click listener。
- **Function:** 瀏覽器原生切換 `details.open`。
- **DOM target:** `#ended-orders`、`#ended-order-list`。
- **DOM change:** 顯示或隱藏已取消／已退款訂單清單；`order.js` render 時也會依目前 filter 設定展開狀態。
- **UI result:** 使用者可展開查看已結束訂單。
- **Possible side effect:** 只影響列表呈現，不會載入或修改訂單資料。

#### [Interaction] 從訂單卡片開啟訂單詳情

- **Event:** 點擊訂單卡片中的主要操作或「⋯」連結；HTML 原生導覽。
- **Listener:** 動態建立的 `<a href="order-detail.html?id=...">` 預設導覽，沒有額外 JS click listener。
- **Function:** `detailUrl(order)` 建立 URL；詳情頁載入後呼叫 `loadOrder()` 及 `renderOrderDetail()`。
- **DOM target:** 訂單卡片中的 `.order-action--primary`／`.order-action--more`、新頁 `#order-detail-content`。
- **DOM change:** 導向對應詳情頁，重繪訂單項目、收件資訊與時間軸。
- **UI result:** 顯示所選訂單完整資訊；已出貨訂單可顯示「確認收貨」按鈕。
- **Possible side effect:** 顯示資料以伺服器訂單為主；舊的本機訂單只在相容流程中使用。

#### [Interaction] 從訂單詳情返回我的訂單

- **Event:** 點擊「返回我的訂單」連結的原生 `click`／導覽。
- **Listener:** `order-detail.js` 建立的 `<a href="order.html">`；沒有 JavaScript click listener。
- **Function:** 瀏覽器載入 `order.html`，其 `order.js` 執行 `loadUserOrders()`。
- **DOM target:** 返回連結及新頁 `#order-list`。
- **DOM change:** 導向我的訂單列表並重新載入訂單卡片。
- **UI result:** 回到訂單列表。
- **Possible side effect:** 會重新請求訂單資料；詳情頁的暫存狀態不會保留。

#### [Interaction] 確認收貨

- **Event:** `click`
- **Listener:** `renderOrderDetail()` 為已出貨訂單建立的「確認收貨」按鈕。
- **Function:** async callback → `completeOrder(order.id)` → `renderOrderDetail()`。
- **DOM target:** 確認收貨按鈕、訂單詳情內容、時間軸。
- **DOM change:** 請求期間停用按鈕；成功後以更新後訂單重繪詳情；失敗恢復按鈕並加上錯誤訊息。
- **UI result:** 訂單由已出貨更新為已完成，時間軸顯示完成。
- **Possible side effect:** `POST /api/orders/:orderId/complete`；成功發出 `orders:updated`，同步我的訂單列表及側邊欄數量。

### 賣家上架與管理

#### [Interaction] 開啟建立新團購表單

- **Event:** `click`
- **Listener:** `#create-group-button`
- **Function:** 匿名 callback → `openCreateGroupModal()` → `setupGroupForm()`。
- **DOM target:** `#setting-modal`、`#setting-modal-title`、`#setting-modal-body`。
- **DOM change:** 建立表單 DOM，顯示 modal，初始化規格欄位及截止時間下限，將焦點移至商品名稱。
- **UI result:** 顯示可輸入商品、圖片、價格、庫存、成團門檻與配送條件的表單。
- **Possible side effect:** 只有賣家頁初始化成功且使用者有權限時才可進入；API 仍會在伺服器端再次檢查賣家權限。

#### [Interaction] 新增／移除規格與調整庫存

- **Event:** 新增／移除按鈕 `click`；庫存輸入 `input`。
- **Listener:** 團購表單的 `#add-group-variant`、各列 `.group-form__remove-variant`、`[name="variantStock"]`。
- **Function:** `addVariant()`、`updateVariantControls()`、`updateStockTotal()`。
- **DOM target:** `.group-form__variant-list`、每列移除按鈕、新增規格按鈕、`#group-stock-total`、`minimumQuantity`。
- **DOM change:** 增減規格列、更新按鈕 disabled 狀態及庫存總和／最低成團上限。
- **UI result:** 可設定 1 至 20 種規格並即時看到庫存合計。
- **Possible side effect:** 僅更新表單草稿；已有訂單的團購會限制刪除或更動既有規格。

#### [Interaction] 選擇上架圖片

- **Event:** 圖片欄位 `change`
- **Listener:** 團購表單的 `imageFiles` input。
- **Function:** `setupGroupForm()` 內的 change callback。
- **DOM target:** `#group-image-list`、`#create-group-message`。
- **DOM change:** 顯示檔名並檢查最多 5 張及每張不超過 5 MB；不符合時顯示錯誤。
- **UI result:** 使用者可確認將上傳的圖片與格式／大小問題。
- **Possible side effect:** 選檔時尚未上傳；送出表單才會呼叫圖片上傳 API。

#### [Interaction] 建立／上架團購

- **Event:** `submit`
- **Listener:** `#create-group-form`
- **Function:** `setupGroupForm()` 內的 async submit callback → `readSellerResponse()` → 更新時 `updateGroupBuyList()`，新建後 `loadGroupBuys()`。
- **DOM target:** 團購表單、送出按鈕、賣家團購列表、數量及統計、`#setting-modal`。
- **DOM change:** 先驗證欄位並顯示忙碌狀態；上傳圖片後送出新增 API；成功時更新列表並關閉 modal，失敗時顯示錯誤。
- **UI result:** 成功後新團購出現在「我的團購」列表並更新統計。
- **Possible side effect:** 依序呼叫 `POST /api/group-buys/images`（有本機圖片時）與 `POST /api/group-buys`；不發即時進度事件，公開商品頁會在定時同步時讀到最新資料。

#### [Interaction] 編輯團購

- **Event:** 動態團購列中的「編輯」`click`，之後表單 `submit`。
- **Listener:** `renderGroupBuy()` 建立的編輯按鈕；`setupGroupForm()` 綁定表單 submit。
- **Function:** 編輯按鈕 → `openCreateGroupModal(groupBuy)` → `setupGroupForm(groupBuy)`；送出後呼叫更新 API。
- **DOM target:** 團購列、`#setting-modal` 及其表單。
- **DOM change:** 將現有資料填入表單；成功後更新團購列與統計並關閉 modal。
- **UI result:** 可修改允許編輯的團購資訊。
- **Possible side effect:** 呼叫 `PUT /api/group-buys/:groupId`；伺服器限制截止時間只能延後，已有訂單時限制商品條件及既有規格變更。

#### [Interaction] 刪除未成團團購

- **Event:** 動態團購列中「刪除」`click`。
- **Listener:** `renderGroupBuy()` 建立的 `.seller-action--danger` 按鈕。
- **Function:** callback → `deleteGroupBuy(groupBuy)` → 成功後更新列表。
- **DOM target:** 刪除按鈕、該團購 `<tr>`、團購筆數及統計。
- **DOM change:** 先由 `confirm()` 確認；成功後移除列，空列表時顯示空狀態並更新數字。
- **UI result:** 未成團且沒有付款／預扣訂單的團購從賣家列表移除。
- **Possible side effect:** 呼叫 `DELETE /api/group-buys/:groupId`；伺服器再次驗證刪除條件，取消確認不會送出 API。

#### [Interaction] 賣家標記出貨

- **Event:** 賣家訂單列「標記已出貨」`click`。
- **Listener:** `renderSellerOrder()` 建立的 `.seller-action` 按鈕。
- **Function:** callback → `shipSellerOrder()` → `loadSellerOrders()`。
- **DOM target:** 出貨按鈕、`#seller-order-list`、`#seller-order-status`、待出貨統計。
- **DOM change:** 請求期間停用按鈕並改文字；成功重載賣家訂單；失敗恢復按鈕並顯示錯誤。
- **UI result:** 訂單列更新為已出貨，按鈕不再提供重複操作。
- **Possible side effect:** 呼叫 `PATCH /api/orders/:orderId/shipment`，伺服器驗證賣家權限、商品歸屬及成團狀態；此 handler 不主動發 `orders:updated`，買家端會在 focus 或相關同步事件後更新。

#### [Interaction] 關閉賣家團購編輯視窗

- **Event:** 點擊 modal 的關閉按鈕或遮罩。
- **Listener:** `#setting-modal-close` 與 `.setting-modal__overlay` 目前沒有 JavaScript listener。
- **Function:** 沒有關閉函式；只有建立或更新成功的表單流程會設定 `#setting-modal.hidden = true`。
- **DOM target:** `#setting-modal`、`.setting-modal__overlay`、`#setting-modal-close`。
- **DOM change:** 目前點擊關閉按鈕或遮罩不會切換 `hidden` 狀態。
- **UI result:** 使用者不能透過這兩個元素取消／關閉表單；需完成成功儲存後才會自動隱藏。
- **Possible side effect:** 這是目前程式已存在但未接上 handler 的 UI；此文件記錄現況，不代表按鈕能正常關閉。

#### [Interaction] 點擊賣家團購名稱

- **Event:** 點擊團購名稱連結的原生 `click`／錨點導覽。
- **Listener:** `renderGroupBuy()` 建立的 `<a class="seller-product__name" href="#">`；沒有 JavaScript click listener。
- **Function:** 沒有團購詳情 handler；由瀏覽器處理 `#` 錨點。
- **DOM target:** `.seller-product__name` 及目前頁面的 URL fragment。
- **DOM change:** 不會開啟詳情或更新團購；可能將頁面捲回頂端。
- **UI result:** 目前這個商品名稱連結沒有實際的查看詳情功能。
- **Possible side effect:** 只改變 URL fragment／捲動位置，不呼叫 API。

### 個人設定與其他頁面

#### [Interaction] 儲存個人資料與預設收件資訊

- **Event:** `submit`
- **Listener:** `#profile-settings-form`
- **Function:** `submitSettings()` → 成功後 `renderSettings()` 由 `auth:user-changed` listener 更新。
- **DOM target:** 使用者名稱、收件人姓名、電話、配送方式、送出按鈕及 `#profile-settings-status`。
- **DOM change:** 送出時顯示忙碌狀態；成功顯示完成訊息並以伺服器回傳資料更新使用者狀態；失敗顯示錯誤。
- **UI result:** 顯示名稱及預設收件資料儲存完成。
- **Possible side effect:** 名稱經 `PATCH /api/auth/profile` 寫入伺服器；預設收件資訊寫入該使用者 localStorage。更新名稱後發出 `auth:user-changed` 同步頁首名稱。

#### [Interaction] 展開或收合聯絡頁常見問題

- **Event:** 原生 `<summary>` `click`（鍵盤 Enter／Space 亦可）。
- **Listener:** `html/contract.html` 的 `<details name="faq">` 原生行為；沒有 JavaScript listener。
- **Function:** 瀏覽器原生切換目前 FAQ 的 `open` 狀態。
- **DOM target:** `.contact-faq__item` 及其 `<summary>`。
- **DOM change:** 展開或收合該題答案；同一個 `name="faq"` 群組在支援此原生群組行為的瀏覽器中同時只展開一題。
- **UI result:** 使用者可在聯絡頁查看常見問題答案。
- **Possible side effect:** 不呼叫 API，也不修改任何帳號、團購或訂單資料。

#### [Interaction] 送出聯絡表單

- **Event:** `<form>` 的原生 `submit`
- **Listener:** 目前沒有 JavaScript listener；`html/contract.html` 的 `<form class="contact-form" action="#" method="post">` 使用瀏覽器預設表單行為。
- **Function:** 沒有前端 handler 或聯絡 API。
- **DOM target:** `.contact-form` 及目前頁面。
- **DOM change:** 欄位未通過原生 `required`／Email 格式驗證時，瀏覽器阻止送出並標示欄位；驗證通過後依 `action="#"` 嘗試送出。
- **UI result:** 未通過驗證時會看到瀏覽器提示；有效資料目前沒有應用程式提供的成功確認。
- **Possible side effect:** HTML 註解明確指出目前沒有後端，`action="#"` 只是佔位；需實作 handler 與後端/API 才能可靠送出及保存訊息。

### 跨模組同步事件

#### [Interaction] 登入狀態改變

- **Event:** 自訂 `auth:user-changed`，登入、註冊、登出或設定更新名稱後發出。
- **Listener:** `document`。
- **Function:** `aside.js` 更新賣家選單及訂單數；`cart.js` 執行 `renderCartBadge()`；`product.js` 更新登入狀態／接續等待操作；`setting.js` 執行 `renderSettings()`；`order.js` 執行 `loadUserOrders()`；`order-detail.js` 執行 `loadOrder()`；`seller.js` 重載或清空賣家資料。
- **DOM target:** 頁首使用者資訊、賣家選單、購物車徽章、設定、商品操作提示、訂單與賣家列表。
- **DOM change:** 各模組依事件 `detail.user` 更新自己的 DOM。
- **UI result:** 登入狀態與目前使用者在各區域保持一致。
- **Possible side effect:** 這是跨模組通知，不直接執行 API；各 listener 可能各自發起讀取請求。

#### [Interaction] 登入狀態載入失敗

- **Event:** 自訂 `auth:load-failed`，`GET /api/auth/me` 失敗時發出。
- **Listener:** `document`。
- **Function:** 商品、設定、訂單列表與訂單詳情各自顯示登入狀態錯誤並取消等待中的登入後操作。
- **DOM target:** 商品提示、設定登入提示、訂單列表／詳情錯誤訊息。
- **DOM change:** 顯示錯誤，不把未知狀態誤當成已登入。
- **UI result:** 使用者可看到登入狀態目前無法確認。
- **Possible side effect:** 不會寫入伺服器或 localStorage；避免未確認身份時執行待辦操作。

#### [Interaction] 購物車內容更新

- **Event:** 自訂 `cart:updated`，同頁購物車內容寫入或清空後發出。
- **Listener:** `document`
- **Function:** `cart.js` 的 `renderCartBadge()`。
- **DOM target:** `.cart__count` 及 `.cart` 的 `aria-label`。
- **DOM change:** 更新品項數；零件數時隱藏徽章，未登入或錯誤時顯示對應狀態。
- **UI result:** 頁首購物車數量與購物車內容一致。
- **Possible side effect:** 只同步本分頁的頂端徽章；跨分頁另依 `storage` 事件更新。

#### [Interaction] 訂單內容更新

- **Event:** 自訂 `orders:updated`，建立訂單或確認收貨成功後發出。
- **Listener:** `document`
- **Function:** `aside.js` 更新訂單數；`order.js` 的 `loadUserOrders()`；`order-detail.js` 的 `loadOrder()`。
- **DOM target:** 側邊欄訂單徽章、我的訂單列表及訂單詳情。
- **DOM change:** 各區重新讀取伺服器資料並 render。
- **UI result:** 訂單狀態在目前頁面中同步更新。
- **Possible side effect:** 可能觸發多個並行 GET 請求；不會替使用者導航到訂單頁。

#### [Interaction] 團購進度同步

- **Event:** 自訂 `group-buy-progress:updated`，可見頁面每 10 秒發出；付款成功時也立即發出。
- **Listener:** `document`
- **Function:** `home.js`／`catalog.js` 重新載入公開團購；`product.js` 更新開啟中的商品；`order.js`／`order-detail.js` 重新載入訂單；`seller.js` 重新載入團購與賣家訂單。
- **DOM target:** 商品列表、商品詳情、訂單卡片／時間軸、賣家團購與訂單表格。
- **DOM change:** 各 listener 取得最新資料並更新進度、狀態、庫存或可出貨資訊。
- **UI result:** 多頁面可反映付款造成的成團或庫存變化。
- **Possible side effect:** 多個 listener 會各自呼叫 API；隱藏分頁的進度 timer 不發事件。

#### [Interaction] 瀏覽器視窗重新取得焦點

- **Event:** `focus`
- **Listener:** `window`
- **Function:** `aside.js` 的 `updateCount()`；`order.js` 的 `loadUserOrders()`；`order-detail.js` 的 `loadOrder()`。
- **DOM target:** 訂單數徽章、訂單列表或訂單詳情。
- **DOM change:** 重新載入伺服器資料並重繪。
- **UI result:** 使用者回到分頁時可看到其他分頁期間造成的訂單更新。
- **Possible side effect:** 會產生資料讀取 API 請求；不會修改其他分頁 DOM。

#### [Interaction] 另一分頁更新 localStorage

- **Event:** 瀏覽器 `storage`
- **Listener:** `window`
- **Function:** `cart.js` 的 `renderCartBadge()`；`aside.js` 的 `updateCount()`。
- **DOM target:** 本分頁購物車徽章或訂單數徽章。
- **DOM change:** 依更新後的 localStorage／伺服器訂單狀態更新數字。
- **UI result:** 同來源的其他分頁可同步顯示數量。
- **Possible side effect:** 同一分頁寫 localStorage 不會觸發自己的 `storage` event，因此購物車操作另發 `cart:updated`。

#### [Interaction] 商品進度定時刷新與截止倒數

- **Event:** `progress.js` 每 10 秒 timer；`product.js` 每 60 秒 timer；兩者都不是 DOM event listener。
- **Listener:** 無；由 `window.setInterval()` 直接執行 callback。
- **Function:** 進度 timer 在可見時發出 `group-buy-progress:updated`；商品詳情開啟時呼叫 `formatDeadline()`。
- **DOM target:** 商品詳情截止時間、狀態徽章、規格按鈕；其他進度 DOM 由自訂事件的 listeners 更新。
- **DOM change:** 更新剩餘時間；截止後將商品標示已截止並停用規格；可見頁面的其他模組重新載入資料。
- **UI result:** 開啟中的商品詳情及商品狀態定期更新。
- **Possible side effect:** 進度事件會觸發多個資料讀取；截止倒數只改前端 UI，不會改伺服器資料。

### 6. Error handling

- API 回應解析與錯誤訊息：`auth.js` 的 `readResponse()`、`orders.js` 的 `readOrderResponse()`、`seller.js` 的 `readSellerResponse()`。
- 資料載入失敗並呈現提示：`loadCurrentUser()`、`loadPublicGroupBuys()`、`loadGroupBuys()`（首頁、商品詳情及賣家中心）、`loadUserOrders()`、`loadOrder()`、`loadSellerOrders()`。
- localStorage 格式／讀取錯誤：`getOrders()`、`readCart()`、`readRecipientDefaults()`；呼叫端會在表單、購物車或頁面顯示錯誤。
- 操作失敗的回復與提示：`submitCredentials()`、`updateCartItem()`、`openCart()`、`openCheckout()`、`confirmDemoPayment()`、`addActiveProductToCart()`、`submitSettings()`、`shipSellerOrder()`、`deleteGroupBuy()`。
- 側邊欄數量載入失敗會記錄錯誤；訂單數量會顯示 `!`，避免看起來像成功取得數量。

### 7. 共用資料轉換／格式工具

- `group-card.js`：`mapGroupBuyCategory()`；`progress.js`：`getGroupBuyProgress()`。
- `orders.js`：`orderStatuses`、`formatOrderDate()`；`order.js`：`detailUrl()`、`orderNeedsAction()`、`sortedOrders()`。
- `product.js`：`productFromCard()`、`getProductStatus()`、`isProductUnavailable()`。
- `seller.js`：`formatLocalDateTime()`、`createVariantRow()`。
- `recipient.js`：`getRecipientDefaultsKey()`。

## API 路由摘要

### 登入與帳號

1. `GET /api/auth/me`：取得目前登入者。
2. `POST /api/auth/register`：註冊並建立登入 Session。
3. `POST /api/auth/login`：以 Email 或使用者名稱登入。
4. `POST /api/auth/logout`：銷毀 Session。
5. `PATCH /api/auth/profile`：更新個人顯示名稱。
6. `GET /api/auth/google`、`GET /api/auth/google/callback`：Google OAuth 登入流程。

### 團購

1. `GET /api/group-buys`：公開讀取團購列表。
2. `GET /api/group-buys/mine`：讀取目前賣家的團購。
3. `POST /api/group-buys`、`PUT /api/group-buys/:groupId`、`DELETE /api/group-buys/:groupId`：新增、更新、刪除團購。
4. `POST /api/group-buys/images`、`GET /api/group-buys/images/:imageName`：上傳及讀取已被團購引用的圖片。

### 訂單

1. `POST /api/orders`：建立示範付款訂單並更新團購已付款數量。
2. `GET /api/orders/mine`、`GET /api/orders/seller`：讀取買家或賣家可管理的訂單。
3. `PATCH /api/orders/:orderId/shipment`：賣家標記出貨。
4. `POST /api/orders/:orderId/complete`：買家確認收貨。

## Server-side 共用功能

- `server.js`：檢查環境設定、建立 Express 與 Session middleware，載入賣家白名單，註冊 API、靜態檔案和錯誤處理。
- `routes/api.js`：依功能註冊登入、團購、訂單及賣家頁面路由。
- `lib/json-array-store.js` 的 `createJsonArrayStore()`：共用 JSON 陣列讀取、缺檔初始化、原子寫入及同一資料檔的序列化更新。
- `server.js` 的資料與驗證 helper：使用者 Email／名稱驗證、密碼處理、Session 操作、賣家權限、團購驗證與訂單狀態計算。

## 尚未串接的功能

- 購物車資料只儲存在使用者瀏覽器的 `localStorage`，沒有購物車 API。
- 付款是示範流程，不會進行實際金流交易；訂單與出貨狀態儲存在伺服器 JSON 資料檔。
- 舊的瀏覽器 localStorage 訂單只供買家檢視，不會出現在賣家中心。
