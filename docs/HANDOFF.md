# 專案交接

## 目標與使用情境
- 專案：**Chroma Daily（每日調色狙擊手）**，`chroma-daily`，`v001 · Beta` 首發試作版。
- 目標：全球向「每日 5 題」極簡色彩記憶挑戰，Pantone 美術館視覺、Mulberry32 日期種子、真實 **CIEDE2000 (ΔE00)** 色差評分、Wordle 式文字戰績與 Canvas `1080×1350` PNG 海報匯出。零登入、零廣告、3 秒即開、完全離線可用。
- 正式網址：`https://peterkuo.github.io/chroma-daily/`

## 使用者已確認的偏好、專案例外及原因
- 本次對話獲使用者全權明確授權：實作、自動化驗收、本機 Git 提交、建立/推送公開 GitHub Repo、啟用 GitHub Pages、同步 Local 與 `webApps` 公開清單，並標記為 `v001 · Beta`。
- 裝置優先順序：全裝置工具（行動裝置單手拖曳優先，桌面滑鼠與方向鍵皆可使用）。
- Beta 例外：首發完整支援 **繁體中文（台灣）＋英文** 遊戲介面（其餘 16 語系先回退英文）；共用說明、安裝、更新、歷史版本及 `tools/directory-names.json` 具備完整 18 語系。
- 分享按鈕歸類（R053）：**成果／互動型 App**，將「複製 Wordle 戰績」與「下載色票海報 PNG」置於結算主畫面。
- 品牌避險：將原規格／原型中的註冊商標文字標示調整為 `CHROMA MUSEUM EDITION`，保留文化色票記憶描述但無任何官方背書暗示。
- 觸控無障礙：移除原型 `maximum-scale=1.0, user-scalable=no`，改以 `#svPad`、`#hueBar` 局部 `touch-action: none` 防誤捲動，保留頁面縮放能力。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主應用與遊戲狀態機（24 色庫、Mulberry32 PRNG、CIEDE2000、WebAudio 微音效、Canvas 海報匯出、鍵盤與觸控拖曳）。
- `locales.js`：18 語系共用 Chrome 與玩法說明（`zh-TW` / `en` / 其他 16 語系完整 `howPlay*` 與 `moreApps`）。
- `version.js`：`const RELEASE = 'v001';`（`· Beta` 僅顯示於頁首 UI）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `manifest.webmanifest` / `sitemap.xml`：離線快取隔離、瀏覽器自動查版與安裝版手動更新、GoatCounter `/chroma-daily/` 統計、離線單檔下載、按需歷史版本載入。
- `localStorage`（僅 `getItem`/`setItem`/`removeItem`）：`chroma-daily.language`、`chroma-daily.sound`、`chroma-daily.daily.v1`。

## 單檔離線版產生與驗收、授權和素材來源
- 以 `node tools/prepare-preview.mjs`（呼叫 `tools/offline.mjs`）產生 `offline.html`，內含完整 `LICENSE` 與 `version.js`，無統計、無外部資源。
- 僅保留 R042 `href="https://peterkuo.github.io/webApps/"` 外連（`tools/verify.mjs` 與 `tools/history.mjs` 精準放行）。
- 圖示由 `tools/icons.mjs` 純 Node `zlib` 原創產生；零外部圖片、字型或 CDN。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：自 `webapp-kit` 最新範本建立並保留 `.webapp-kit` 基準與 `docs/WEBAPP-RULES.md` 快照。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **GitHub 公開目錄 `webApps`**：已收錄 `chroma-daily`（`v001 · Beta`，`data-beta` 標籤、18 語系名稱與簡介、分類 `fun`、雙語 SEO 介紹頁與 `sitemap.xml`），`webApps/tools/verify.mjs` 36/36 PASS，已推送 `webApps v105`（`f5bbbaeeeb65becb8deaa0328b3c823edc3f3478`）。`sitemap-sync` 因本機 DNS 解析 `*.github.io` 異常暫列 `pending`，待網路恢復後於乾淨 `webApps main` 重跑 `node tools/publish.mjs` 即可補完。
- **本機共用清單 `webApps.html`**：已透過 `catalog.mjs --add chroma-daily "每日調色狙擊手"` 登記，並執行 `catalog.mjs --refresh`。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs 4173
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/chroma-daily`（公開，首發提交 `07dd55a214363412929373004b3c92f007f7ba6f`）
- 分支 / Pages 來源：`main` 根目錄 `/`（Deployment `#8832937831` 狀態 `success`，`https_enforced: true`）
- 正式網址：`https://peterkuo.github.io/chroma-daily/`

## 如何查核線上版本與本機待發布內容
- 線上 `version.js` 核對 `https://peterkuo.github.io/chroma-daily/version.js` 應為 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點：`https://taione.goatcounter.com/count`，固定路徑 `/chroma-daily/`，僅限正式站連線開啟時送出一次。
- 已內建 `canonical` 與 `sitemap.xml`；Google Search Console 尚未設定驗證標籤。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-25）：
  - `node --test tools/verify.mjs`：18/18 PASS（含 18 語系、離線單檔、SW 快取隔離、GoatCounter 隱私隔離、歷史歸檔隔離、18 語系目錄名、無重複 id、無動態 `innerHTML`）。
  - CIEDE2000 數值驗證：`#0ABAB5` 同色 ΔE=0 / 100%、黑白 ΔE=100 / 0.2%、微差 `#0BB5B0` ΔE=1.38 / 98.1%。
  - Headless Edge Playwright 煙霧測試：0 `console.error`、0 `pageerror`、0 失敗請求；桌面 `1280×800` 無溢位且主按鈕在首屏內（bottom 749px）；手機 `390×844` 記憶與盲調兩階段皆無水平溢位且主按鈕完全位於首屏內（`lockBottom: 788px ≤ 844px`）；完整走通 5 題 Daily、PNG 海報下載、`localStorage` 重整還原、重玩每日 5 題、練習模式、中英與阿文 RTL、`offline.html`。
- 待實機驗證：iPhone / iPad Safari 加入主畫面、頂端模糊區留白、WebAudio 靜音鍵行為、Android Chrome 安裝與 PNG 海報相簿儲存。

## 已知限制與下一步
- `v001 · Beta` 待作者試玩打磨項目：其餘 16 語系遊戲文案與色票名稱翻譯、視需要擴充 24 色以上題庫、加入連勝天數（Streak）或色盲友善提示選項、正式打磨後移除 `· Beta` 並升版為 `v002`。
