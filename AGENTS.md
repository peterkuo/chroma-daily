# chroma-daily 專案規則

此為獨立的 GitHub Pages Web App。先讀相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。使用繁體中文（台灣）溝通。

- 每次施工先依共用開工流程檢查規範更新，核對 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 與 Git 工作區。預設嚴格隔離不讀其他專案。保留既有修改。
- 編輯與發布依 `../webapp-kit/tools/lock.mjs` 取得專案鎖；同步公開目錄時一次取得 `chroma-daily,webApps`。
- 版號 `version.js` 嚴格使用 `v001` 三位數格式；`v001 · Beta` 試作標記呈現於頁首版號文字旁（不寫入 `version.js`），待正式打磨轉正時再移除 `· Beta` 並編下一版。
- 交付內容修改後先跑 `node tools/prepare-preview.mjs`（同步 `offline.html`）與 `node --test tools/verify.mjs`。發布時由乾淨 `main` 執行 `node tools/publish.mjs` 並核對 Pages 部署與兩份清單。

## 本專案特有需求

- 產品定位：全球向「每日 5 題」極簡色彩記憶挑戰，採 Pantone 美術館卡片視覺、Mulberry32 日期種子、真實 **CIEDE2000 (ΔE00)** 色差評分、Wordle 式文字戰績與 Canvas `1080×1350` PNG 海報匯出。
- 語系與 Beta 例外：首發 `v001 · Beta` 優先完整支援 **繁體中文（台灣）＋英文** 遊戲介面（其餘 16 語系先回退英文，說明頁與共用 Chrome 及 `tools/directory-names.json` 已具備完整 18 語系）。
- 裝置優先順序：全裝置工具（行動裝置單手拖曳優先，桌面滑鼠與方向鍵／Space／Enter 皆可完整操作）。`#svPad` 與 `#hueBar` 局部設定 `touch-action: none; user-select: none;`，其餘文字維持可自由選取與複製。
- 分享按鈕歸類（R053）：屬**成果／互動型 App**，分享操作（「複製 Wordle 戰績」、「下載色票海報 PNG」）置於結算主畫面。
- 本機儲存（僅使用 `localStorage.getItem` / `setItem` / `removeItem`，供 `tools/history.mjs` 隔離封存）：`chroma-daily.language`、`chroma-daily.sound`、`chroma-daily.daily.v1`。
- R042 `moreApps` 外部清單連結保留於說明頁底部（含離線單檔），`tools/verify.mjs` 與 `tools/history.mjs` 僅放行 `href="https://peterkuo.github.io/webApps/"`。
