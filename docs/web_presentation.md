# 專案執行流程與 JavaScript Functions 分類

## 由啟動到頁面互動的 top-down 流程

### 1. Node.js 啟動伺服器

1. `node server.js` 載入環境變數，檢查 `SESSION_SECRET` 與 `PORT`。
2. 建立 users、group-buys、orders 三個 JSON array store；各自有獨立的寫入佇列。
3. 讀取並驗證 `config.json` 的賣家 Email 白名單。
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
