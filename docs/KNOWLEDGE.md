# chroma-daily 專案知識庫

## 🏛️ 憲法原則（不可動底線）
- 零登入、零廣告、3 秒即開、完全離線可用（`offline.html` 固定版本、零外部 CDN／字型／圖片）。
- 真實感知算分：使用完整 **sRGB → D65 XYZ → CIELAB → CIEDE2000 (ΔE00)**，不得退回簡易 RGB 歐氏距離。
- 版號 `version.js` 維持 `vNNN` 純數字格式，`· Beta` 僅顯示於頁首純文字署名旁（`v001 · Beta by TaiOne`）。
- `localStorage` 僅使用 `getItem` / `setItem` / `removeItem`，確保 `tools/history.mjs` 舊版封存隔離可自動運作。

## ⭐ 核心重點與現行決策
- 2026-12-25 `v001 · Beta` 首發：採 24 色經典色票庫、Mulberry32 日期種子、5 秒記憶→盲調→雙色票對決、Wordle 文字戰績與 `1080×1350` Canvas PNG 海報。
- 移除原型 `user-scalable=no` 並強化手機 `390×844` 緊湊垂直節奏，確保記憶與盲調雙階段主按鈕皆在首屏內免捲動。
- 以 `setAttribute('href', ...)` 避免 `offline.html` 觸發靜態 `href=` 掃描；`verify.mjs` 與 `history.mjs` 僅精準放行 R042 `https://peterkuo.github.io/webApps/`。

## 📥 近期討論收件區
- 待作者試玩後決定：是否補齊 16 語系色票文案、擴充題庫至 60+ 色、新增連勝紀錄（Streak）與轉正去 `Beta`。
