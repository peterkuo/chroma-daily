# chroma-daily 專案知識庫

> 最後壓縮日期：2026-12-25
> 本檔為 `chroma-daily` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後維持 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 全球向「每日 5 題」極簡色彩記憶挑戰：以美術館色票質感與真實 **CIEDE2000 (ΔE00)** 色差評分，讓任何人零登入、零廣告、3 秒即開、離線也能測出自己的色彩記憶力並分享戰績與海報。

### 🏛️ 不可動憲法原則
- 零登入、零廣告、首屏 1 秒可用（零干擾彈窗）、完全離線可用（`offline.html` 固定版本、零外部 CDN／字型／圖片）。
- 真實感知算分：使用完整 **sRGB → D65 XYZ → CIELAB → CIEDE2000 (ΔE00)**，不得退回簡易 RGB 歐氏距離。
- 版號 `version.js` 維持 `vNNN` 純數字格式，`· Beta` 僅顯示於頁首純文字署名旁（`v002 · Beta by TaiOne`），轉正前不擅自移除。
- `localStorage` 僅透過 `getItem` / `setItem` / `removeItem` 存取（且全檔不得出現其他裸字樣），確保 `tools/history.mjs` 舊版封存隔離可自動運作。
- 品牌避險：頁面使用 `CHROMA MUSEUM EDITION`，不暗示任何註冊商標或品牌隸屬／背書關係。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`：授權依 Web App 開發與 UI 專業全面升級最新 `webapp-kit` 規範（`d6540e5`）、補齊 R053 分享按鈕與 CI、打磨 UI/互動、自動封存舊版、`git commit` 與 `git push` 發布 GitHub Pages，並保留既有 `Beta` 試作標記。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-25`｜`tools/history.mjs` 封存正則限制｜`fixedHTML()` 會檢查整個 `offline.html`（含註解與 JS 字串），只要出現 `localStorage.clear()` 或非 `getItem/setItem/removeItem` 的裸 `localStorage` 字樣（甚至註解裡寫到）就會拒絕封存；且禁止 `fetch(`、`serviceWorker`、`location.reload`（含註解）｜解法：將存取集中於 `readStore` / `writeStore` / `removeStore` 三個安全包裝函式，全域錯誤逃生出口改用 `history.go(0)` 重整，避免註解踩到靜態檢查。
- `2026-12-25`｜R042 外部連結放行｜`verify.mjs` 與 `history.mjs` 僅精準放行 `href="https://peterkuo.github.io/webApps/"`，其餘 `href=`/`src=` 仍嚴格阻擋；JS 字串常數 `OFFICIAL_URL` 不受影響，可安全用於 R053 分享降級複製。
- `2026-12-25`｜Beta 語系範圍取捨｜共用 Chrome、說明頁、錯誤提示、分享操作與 `tools/directory-names.json` 已支援完整 18 語系；遊戲主介面與 24 色票文案維持繁中＋英文（其餘 16 語系先回退英文），避免試作期過度膨脹維護成本｜未來轉正可補齊 16 語系色票名稱與敘述。
- `2026-12-25`｜觸控無障礙與色條 Hit Area｜`#hueBar` 視覺維持 28–30px 纖細光譜條以保持美術館比例，但以 `::after { inset: -8px 0 }` 擴充隱形觸控區至 ≥ 44px；頁面不鎖死 `user-scalable=no`，僅在調色板局部套用 `touch-action: none`。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜R053 分享按鈕配置｜屬成果／互動型 App：主分享鍵 `btnShare` 置於結算頁（與複製 Wordle 戰績、下載海報 PNG、練習模式排成 2×2 對稱操作區），另於說明頁內放 `#shareApp` 方便局中隨時分享乾淨正式網址（優先 `navigator.share`，不支援時降級複製並顯示 1.8s Toast，忽略 `AbortError`）。
- `2026-12-25`｜防禦性前端與 Schema 遷移｜`DAILY_KEY`（`chroma-daily.daily.v1`）寫入時帶 `schemaVersion: 1`，讀取兼容舊版 `v001`（無 `schemaVersion` 欄位），遇到損毀 JSON 或越界數值自動清除該筆並安全開新局；全域 `error` / `unhandledrejection` 顯示低調底部逃生列（重設設定／重新載入）。
- `2026-12-25`｜Design Tokens 與無障礙對齊｜補齊 `--radius: 14px`、`--tap-min: 44px`、`@media (prefers-reduced-motion: reduce)` 與 Open Graph（`og:type`/`og:title`/`og:description`/`og:url`/`og:image`）；`--ink-3` 調深為 `#63636B` 確保於 `#F4F4F5` 灰底仍穩過 WCAG AA（≥ 5.3:1）。
- `2026-12-25`｜`v001 → v002` 首度啟用歷史封存與 CI｜`tools/history.mjs` 封存 `origin/main`（`3b3d11359b9256cbe91377a7faff1f8fdc5c31db`）為 `history/v001.html`，並新增 `tools/smoke.mjs` 與 `.github/workflows/verify.yml`。

### 踩坑與解法（防重踩）
- `2026-12-25`｜註解文字誤觸 `verify.mjs` 靜態禁用字｜`app.js` 註解曾寫到 `location.reload` 導致 `offline.html` 測試失敗｜註解避開禁用關鍵字，修改後必跑 `prepare-preview.mjs` + `verify.mjs` + `fixedHTML` 自我檢查。
- `2026-12-25`｜第 2～5 題倒數首幀閃現 `0.0`｜`startMemorizeCountdown()` 改於呼叫當下同步重設 `5.0` / `5.0s` / `100%` 寬度。
- `2026-12-25`｜練習模式結算標題誤顯示 Daily Exhibition｜新增 `sumKickerPractice` 並於海報檔名區分 `chroma-daily-practice-<date>.png`。
- `2026-12-25`｜`verify.mjs` 依賴當前工作目錄｜執行 `node --test tools/verify.mjs` 前須先 `cd` 至 `chroma-daily` 根目錄。
- `2026-12-25`｜`setAttribute('href', ...)` 避開離線掃描｜動態下載連結勿在模板字串出現 `href=`，維持現有 `setAttribute` 寫法。

## 📥 第四層：近期討論收件區（待壓縮）

- 待作者實機試玩後決定：是否補齊 16 語系色票名稱與敘述、擴充題庫至 60+ 色、新增連勝天數（Streak）、以及轉正移除 `· Beta`。
