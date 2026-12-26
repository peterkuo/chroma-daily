# 專案交接

## 目標與使用情境
- 專案：**Chroma Daily（每日調色狙擊手）**，`chroma-daily`，**`v004`**（已自 Beta 轉正，完成 `docs/REVIEW.md` Top 3 與關鍵 Bug 修繕）。
- 目標：全球向「每日 5 題」極簡色彩記憶挑戰，Pantone 美術館視覺、Mulberry32 日期種子、真實 **CIEDE2000 (ΔE00)** 色差評分、Wordle 式文字戰績、Canvas `1080×1350` PNG 海報匯出與一鍵分享。零登入、零廣告、首屏 1 秒可用、完全離線可用。
- 正式網址：`https://peterkuo.github.io/chroma-daily/`

## 使用者已確認的偏好、專案例外及原因
- R2 授權（2026-12-25）：依最新 `webapp-kit` 規範（`d6540e5`）全面升級、打磨 UI/互動、補上 R053 分享鍵與 GitHub Actions CI、封存 `v001`、自動 `git commit` 與 `git push`（保留 `· Beta` 試作標記、不修改 `webApps` 公開清單）。
- 裝置優先順序：全裝置工具（行動裝置單手拖曳優先，桌面滑鼠與方向鍵／`Space`／`Enter`／`?`／`Esc`／`Ctrl/⌘+S` 皆可使用）。
- Beta 例外：維持 **繁體中文（台灣）＋英文** 遊戲介面（其餘 16 語系先回退英文）；共用說明、分享、錯誤逃生提示、安裝、更新、歷史版本及 `tools/directory-names.json` 皆具備完整 18 語系。
- 分享按鈕歸類（R053）：**成果／互動型 App**（`main`）：結算頁配置 `↗ 分享`（`btnShare`，與複製 Wordle 戰績、下載色票海報 PNG、練習模式排成 2×2 對稱操作區），另於說明頁內附 `#shareApp` 供局中隨時分享乾淨正式網址；點擊優先呼叫 `navigator.share`（忽略 `AbortError`），不支援或失敗時降級複製乾淨正式網址並顯示 1.8s 不擠動版面 Toast。
- 品牌避險：維持 `CHROMA MUSEUM EDITION`，無任何註冊商標背書暗示。
- 觸控無障礙：無 `user-scalable=no`，僅 `#svPad`／`#hueBar` 局部 `touch-action: none`；`#hueBar` 以 `::after` 擴充隱形觸控區 ≥ 44px；`.mode-btn` 與所有主要互動元件 ≥ 44×44px。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：主應用與狀態機（24 色庫、Mulberry32 PRNG、CIEDE2000、WebAudio 微音效、Canvas 海報匯出、R053 分享、防禦性 `readStore`/`writeStore`/`removeStore` + `schemaVersion: 1`、全域錯誤逃生出口 `#errorBanner`、鍵盤快捷鍵 `?`/`Esc`/`Space`/`Enter`）。
- `locales.js`：18 語系共用 Chrome、玩法說明、分享（`shareApp`/`shareCopied`/`shareFailed`）與錯誤恢復（`errorTitle`/`errorDesc`/`errorReset`/`errorReload`）。
- `version.js`：`const RELEASE = 'v004';`。
- `history/v001.html` 與 `history/index.json`：已封存上一版 `v001`（`3b3d11359b9256cbe91377a7faff1f8fdc5c31db`）隔離單檔快照。
- `tools/smoke.mjs` 與 `.github/workflows/verify.yml`：GitHub Actions CI（`node --test tools/verify.mjs` + Playwright 桌面／手機煙霧測試 + `main` 推送後 Pages 線上查版）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `manifest.webmanifest` / `sitemap.xml`：離線快取隔離、瀏覽器自動查版與安裝版手動更新、GoatCounter `/chroma-daily/` 統計、離線單檔下載、按需歷史版本載入。
- `localStorage`（全檔僅透過 `getItem`/`setItem`/`removeItem` 存取以相容 `tools/history.mjs`）：`chroma-daily.language`、`chroma-daily.sound`、`chroma-daily.daily.v1`（含 `schemaVersion: 1`，讀取兼容無 `schemaVersion` 的 `v001` 資料，損毀 JSON 自動清除並開新局）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs`（呼叫 `tools/offline.mjs`）產生 `v002` `offline.html`，內含完整 `LICENSE`、`version.js`、Open Graph（靜態無外部資源）、`#errorBanner`（使用 `history.go(0)` 重整以通過靜態檢查）與 `#shareApp`。
- 僅保留 R042 `href="https://peterkuo.github.io/webApps/"` 外連（`tools/verify.mjs` 與 `tools/history.mjs` 精準放行）；零外部執行期 CDN 依賴。
- 圖示由 `tools/icons.mjs` 純 Node `zlib` 原創產生；全站系統字型、WebAudio 合成微音效。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-26（`v004`）：依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕：
  1. **修正分享雙殘廢並精簡結算區**：`buildShareText()` 尾端補上乾淨正式網址，桌機無 `navigator.share` 時降級複製完整戰績＋網址；移除冗餘 `.wordle-preview` 與重複 `#btnShare`，收斂為「複製並分享戰績」與「匯出／分享海報（觸控行動端優先 `navigator.share({ files })` 夾帶 PNG）」；移除介面系統 Emoji 全面改為單色線條 SVG。
  2. **清理頂欄與 R099 防誤觸／R098 Top Layer Toast／R100 手機首屏**：將低頻 `#language` 收進 `?` 說明視窗，調降手機 `--top-gap`（`12px–20px`）並放大 `#swatchViewport`；進行中切換模式與 `#btnReplayDaily` 採 3.5 秒雙段確認防誤觸；`#toast` 補上 `popover="manual"` 避開 `<dialog>` 遮罩覆蓋。
  3. **開頁不偷跑倒數與盲調防劇透**：首次進站第 1 題先以美術館遮罩待命，點擊開始才揭開色票啟動 5 秒倒數；開啟 `?` 或切換分頁自動暫停／恢復倒數；記憶與盲調階段遮蔽色票名稱與敘述（揭曉才亮出），移除唯讀 `.hsb-readout`，並修正低飽和色 HSV 色相誤報。
- 2026-12-25：對齊 `webapp-kit` `d6540e5`：四層 `docs/KNOWLEDGE.md`（≤ 150 行）、Design Tokens（`--radius: 14px`、`--tap-min: 44px`、`--ink-3: #63636B` 穩過 WCAG AA）、`@media (prefers-reduced-motion: reduce)`、Open Graph meta、Toast 1.8s、`?`/`Esc`/`Ctrl/⌘+S` 快捷鍵、R053 分享、防禦性儲存與錯誤逃生出口、`tools/smoke.mjs` 與 `.github/workflows/verify.yml`。
- 順手修正：`startMemorizeCountdown()` 同步重設 `5.0`/`5.0s`/`100%` 消除第 2～5 題首幀閃 `0.0`；練習模式結算標題改顯示 `PRACTICE EXHIBITION COMPLETE` 且海報檔名加 `practice` 區隔；補齊 `svPad` `aria-valuetext`、揭曉雙色票髮絲分隔線與淡入動畫。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 本輪**未修改** `webApps` 公開清單（維持 `v001 · Beta` 待協調者批次同步為 `v002 · Beta`）與本機 `webApps.html`。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node tools/preview.mjs 4173
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/chroma-daily`（公開）
- 分支 / Pages 來源：`main` 根目錄 `/`
- 正式網址：`https://peterkuo.github.io/chroma-daily/`

## 如何查核線上版本與本機待發布內容
- 線上 `version.js` 核對 `https://peterkuo.github.io/chroma-daily/version.js` 應為 `const RELEASE = 'v004';`。
- `history/index.json` 應包含 `v001`（`3b3d11359b9256cbe91377a7faff1f8fdc5c31db`）。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點：`https://taione.goatcounter.com/count`，固定路徑 `/chroma-daily/`，僅限正式站連線開啟時送出一次。
- 已內建 `canonical`、`og:*` 與 `sitemap.xml`；Google Search Console 尚未設定驗證標籤。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-26，針對 `v004`）：
  - `node tools/prepare-preview.mjs`：`Preview v004`（同步重建 `offline.html`）。
  - `node --test tools/verify.mjs`：18/18 PASS。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs chroma-daily`：0 error(s), 0 warn(s) PASS。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs chroma-daily`：5/5 gates PASS。
- 歷史測試（2026-12-25，針對 `v002`）：
  - `node --test tools/verify.mjs`：18/18 PASS。
  - `fixedHTML()` 封存相容性自檢：`PASS archive-compat: v002`。
  - Headless Edge CDP 煙霧測試（暫存腳本測完已刪除）：0 `console.error`、0 `pageerror`、0 HTTP≥400、0 水平溢位；桌面 `1280×800` 與手機 `390×844`（`en`、`zh-TW`、`ar` RTL）雙階段主按鈕皆在首屏內且觸控區 ≥ 44×44px；完整走通 5 題 Daily 與 Practice（驗證 kicker 區隔）、R053 `navigator.share` 與降級複製乾淨網址、1.8s Toast 自動淡出、`schemaVersion: 1` 重整還原、損毀 JSON 安全清除恢復、`#errorBanner` 逃生出口、`history/v001.html` 與離線單檔 `offline.html`（`file://`）皆 PASS。
- 待實機驗證：iPhone / iPad Safari 加入主畫面、頂端模糊區留白、WebAudio 靜音鍵行為、Android Chrome 原生分享面板與 PNG 海報相簿儲存；以及本次 push 後 GitHub Actions CI 首次雲端執行結果。

## 已知限制與下一步
- `v002 · Beta` 待作者試玩與協調者同步 `webApps` 清單版號；後續規劃補齊 16 語系色票文案、擴充 24 色以上題庫、加入連勝天數（Streak），確認品質後轉正移除 `· Beta`。
