'use strict';

(() => {
  /* =========================================================
     1. CURATED ICONIC COLOR PALETTE (24 Memorable Colors)
     ========================================================= */
  const COLOR_POOL = [
    { hex: '#0ABAB5', code: '1837 C', zh: 'Tiffany 蒂芬妮藍', en: 'Tiffany Blue', loreZh: '1837 年知更鳥蛋藍，珠寶盒的經典記憶', loreEn: 'Iconic 1837 robin-egg blue of luxury jewelry boxes' },
    { hex: '#00704A', code: '3425 C', zh: '星巴克深綠', en: 'Starbucks Green', loreZh: '西雅圖街角咖啡館的標誌性深松綠', loreEn: 'Signature deep pine green of Seattle coffee culture' },
    { hex: '#00A583', code: '3272 C', zh: '富士膠片青', en: 'Fujifilm Cyan', loreZh: '經典底片盒與日系空氣感攝影的靈魂青綠', loreEn: 'Classic film box & airy Japanese analog cyan' },
    { hex: '#D40000', code: '485 C', zh: '法拉利賽道紅', en: 'Ferrari Rosso Corsa', loreZh: '義大利賽車血統的極致高飽和紅', loreEn: 'Italian motorsport racing red at full throttle' },
    { hex: '#6E8B3D', code: '576 C', zh: '京都宇治抹茶', en: 'Kyoto Matcha', loreZh: '石臼細磨茶粉沖泡出的溫潤青綠', loreEn: 'Stone-ground Uji ceremonial matcha green' },
    { hex: '#F37021', code: '1448 C', zh: '愛馬仕橘', en: 'Hermès Orange', loreZh: '二戰物資短缺意外誕生的傳奇包裝橘', loreEn: 'Legendary packaging orange born from wartime scarcity' },
    { hex: '#002FA7', code: '286 C', zh: '克萊因藍', en: 'International Klein Blue', loreZh: '伊夫·克萊因調配的純粹深邃群青', loreEn: 'Yves Klein’s pure, hypnotic ultramarine pigment' },
    { hex: '#E0218A', code: '219 C', zh: '芭比桃紅', en: 'Barbie Pink', loreZh: '大膽張揚的流行文化代表性螢光桃粉', loreEn: 'Unapologetic pop-culture hot magenta pink' },
    { hex: '#FFB700', code: '1235 C', zh: '柯達底片黃', en: 'Kodak Gold Yellow', loreZh: '35mm 底片時代溫暖明亮的標誌性琥珀黃', loreEn: 'Warm, sunlit amber yellow of 35mm film rolls' },
    { hex: '#0058A3', code: '293 C', zh: 'IKEA 皇家藍', en: 'IKEA Royal Blue', loreZh: '北歐大賣場藍黃招牌的飽和瑞典藍', loreEn: 'Saturated Swedish blue of Nordic flat-pack icons' },
    { hex: '#1DB954', code: '7481 C', zh: 'Spotify 螢光綠', en: 'Spotify Green', loreZh: '串流音樂時代最具辨識度的律動亮綠', loreEn: 'Energetic streaming-era neon leaf green' },
    { hex: '#E8A2A8', code: '700 C', zh: '布達佩斯飯店粉', en: 'Grand Budapest Pink', loreZh: '魏斯·安德森對稱美學的復古粉紅外牆', loreEn: 'Wes Anderson’s nostalgic pastel hotel facade' },
    { hex: '#C85A32', code: '7578 C', zh: '托斯卡尼赤陶', en: 'Tuscan Terracotta', loreZh: '陽光炙烤的義大利紅磚瓦與陶土色', loreEn: 'Sun-baked Italian roof tiles and warm clay' },
    { hex: '#6667AB', code: '17-3938', zh: '長春花藍', en: 'Pantone Very Peri', loreZh: '融合冷靜藍與活力紫紅的年度代表色', loreEn: 'Periwinkle blue infused with violet-red energy' },
    { hex: '#FFBE98', code: '13-1023', zh: '柔和桃', en: 'Pantone Peach Fuzz', loreZh: '天鵝絨般溫柔包覆感的暖蜜桃色', loreEn: 'Velvety, gentle peach tone radiating warmth' },
    { hex: '#009B4D', code: '355 C', zh: 'BV 鸚鵡綠', en: 'Bottega Parakeet', loreZh: '時尚伸展台掀起風潮的高張力翠綠', loreEn: 'Runway-defining vivid parakeet emerald' },
    { hex: '#8A9A86', code: '5635 C', zh: '莫蘭迪鼠尾草', en: 'Morandi Sage', loreZh: '揉合灰階靜謐感的低飽和植物綠', loreEn: 'Muted, tranquil grey-infused botanical sage' },
    { hex: '#0099CC', code: '306 C', zh: '保時捷邁阿密藍', en: 'Porsche Miami Blue', loreZh: '陽光海岸與跑車烤漆的清澈電光藍', loreEn: 'Coastal electric cyan-blue sports car finish' },
    { hex: '#722F37', code: '7421 C', zh: '絲絨勃根地酒紅', en: 'Velvet Burgundy', loreZh: '法國橡木桶陳釀般的深沉酒紅', loreEn: 'Deep aged French wine crimson with velvet depth' },
    { hex: '#E8961E', code: '1375 C', zh: '黃金時刻琥珀', en: 'Golden Hour Amber', loreZh: '日落前十分鐘灑落城市的暖金光線', loreEn: 'Warm honey light ten minutes before sunset' },
    { hex: '#5EA8DC', code: '2915 C', zh: '吉卜力夏日晴空', en: 'Ghibli Summer Sky', loreZh: '動畫裡積雨雲背後清澈透明的盛夏藍', loreEn: 'Crisp anime summer sky behind towering clouds' },
    { hex: '#9D7BFF', code: '2655 C', zh: '賽博薰衣草', en: 'Cyber Lavender', loreZh: '霓虹夜色與數位藝術交會的電光紫', loreEn: 'Digital neon-lit electric lavender glow' },
    { hex: '#B5E61D', code: '382 C', zh: '酸性萊姆綠', en: 'Acid Lime', loreZh: '街頭視覺與機能潮流的高反差螢光萊姆', loreEn: 'High-contrast streetwear fluorescent lime' },
    { hex: '#1D3E6E', code: '534 C', zh: '梵谷星夜藍', en: 'Starry Night Indigo', loreZh: '後印象派旋渦筆觸中的深邃普魯士藍', loreEn: 'Swirling post-impressionist nocturnal Prussian blue' }
  ];

  /* =========================================================
     2. GAME UI TRANSLATIONS (zh-TW & en, en fallback for Beta)
     ========================================================= */
  const GAME_I18N = {
    'zh-TW': {
      appTitle: '每日調色狙擊手',
      pageTitle: '每日調色狙擊手 — Chroma Daily',
      daily: '每日 5 題',
      practice: '練習模式',
      practiceTag: 'PRACTICE',
      soundOn: '關閉音效',
      soundOff: '開啟音效',
      targetBadge: '目標色 TARGET',
      userBadge: '你的調色 YOUR MIX',
      kickerReady: 'READY · 5S MEMORIZE',
      titleReady: '準備好挑戰今日 5 色了嗎？',
      hintReady: '按下開始後才會掀開第 1 張色票並啟動 5 秒倒數，絕不突襲。',
      startChallengeBtn: '開始 5 秒記憶挑戰 →',
      readyCardName: '今日精選色票',
      readyCardLore: '按下「開始」掀開第 1 題目標色，展開 5 題盲調對決。',
      memCardName: '凝視記色中…',
      memCardLore: '記住這個色調，鎖定送出後將揭曉經典色票名稱與故事。',
      blindCode: 'BLIND MIX',
      blindCardName: '??? · 盲調記憶中',
      blindCardLore: '憑視覺記憶調色，鎖定送出後揭曉真實色票。',
      kickerMem: 'PHASE 01 · 5 秒記憶',
      titleMem: '凝視並記住這個顏色',
      hintMem: '倒數結束後色票將蓋上遮罩，請憑直覺調出最接近的顏色。',
      skipMem: '我記住了，馬上開始 →',
      kickerMix: 'PHASE 02 · 盲調狙擊',
      titleMix: '憑記憶調出目標色',
      lockBtn: '鎖定送出',
      kickerRev: 'PHASE 03 · CIELAB ΔE 校色報告（ΔE < 2 幾乎肉眼難辨）',
      titleRev: '雙色票精準度對決',
      nextBtn: (n) => `下一題 (${n}/5) →`,
      finishBtn: '查看 5 題結算海報 →',
      sumKicker: 'DAILY EXHIBITION COMPLETE',
      sumKickerPractice: 'PRACTICE EXHIBITION COMPLETE',
      sumTitleDaily: '今日 5 色狙擊結算',
      sumTitlePractice: '練習模式 5 色結算',
      avgDe: (de) => `平均 ΔE ${de}`,
      copyBtn: '複製並分享戰績',
      downloadBtn: '匯出／分享海報 (PNG)',
      replayPractice: '再來 5 題（練習模式）',
      replayDaily: '重新挑戰今日 5 題',
      confirmReplayDaily: '確定重玩今日 5 題？（將覆蓋紀錄）',
      confirmSwitchToast: '再次點擊以切換模式（將清除本局進度）',
      confirmReplayToast: '再次點擊以重新挑戰（將覆蓋今日紀錄）',
      copiedToast: '已複製完整戰績與網址，快去分享！',
      copyFailToast: '無法自動複製，請檢查瀏覽器剪貼簿權限。',
      posterToast: '已下載 Pantone 色票海報 PNG！',
      posterSharedToast: '已開啟海報分享！',
      ranks: [
        { min: 95, emoji: '🟩', title: '人間校色儀', comment: '你的視網膜是不是有 Pantone 認證？幾乎零色差！' },
        { min: 88, emoji: '🟩', title: '資深藝術指導', comment: '極高色彩敏銳度，印刷廠老闆看到你都會怕。' },
        { min: 78, emoji: '🟨', title: '設計師認證', comment: '色感相當不錯，只差一咪咪就能通靈色票。' },
        { min: 62, emoji: '🟧', title: '靠感覺派畫家', comment: '大方向對了，但甲方可能會說「再調暖一點點」。' },
        { min: 0,  emoji: '🟥', title: '差點色盲', comment: '大膽的抽象派詮釋！建議先關掉手機的夜間護眼模式。' }
      ],
      tipHueOk: '色相極準 ✓',
      tipHueShift: (d) => d > 0 ? `色相偏順時針 +${Math.round(d)}°` : `色相偏逆時針 ${Math.round(d)}°`,
      tipChromaOk: '低飽和色調準確 ✓',
      tipSatOk: '飽和度精準 ✓',
      tipSatHigh: '飽和度偏高',
      tipSatLow: '飽和度偏淡',
      tipLightOk: '明度精準 ✓',
      tipLightHigh: '整體偏亮',
      tipLightLow: '整體偏暗',
      shareLine: '每日 5 色狙擊',
      posterFooter: 'CHROMA MUSEUM EDITION · CIEDE2000 · by TaiOne',
      svAria: '飽和度與明度調色板。可用方向鍵微調。',
      hueAria: '色相光譜條'
    },
    en: {
      appTitle: 'Chroma Daily',
      pageTitle: 'Chroma Daily',
      daily: 'Daily 5',
      practice: 'Practice',
      practiceTag: 'PRACTICE',
      soundOn: 'Mute sound',
      soundOff: 'Unmute sound',
      targetBadge: 'TARGET',
      userBadge: 'YOUR MIX',
      kickerReady: 'READY · 5S MEMORIZE',
      titleReady: 'Ready for Today’s 5 Colors?',
      hintReady: 'The 5-second countdown starts only when you reveal swatch #1.',
      startChallengeBtn: 'Start 5-Second Challenge →',
      readyCardName: 'Curated Swatch #01',
      readyCardLore: 'Tap Start to reveal the first color and begin your 5-round challenge.',
      memCardName: 'Memorizing swatch…',
      memCardLore: 'Focus on the hue — its iconic name and story unlock on reveal.',
      blindCode: 'BLIND MIX',
      blindCardName: '??? · Mixing from memory',
      blindCardLore: 'Trust your eye — lock in your mix to reveal this iconic swatch.',
      kickerMem: 'PHASE 01 · 5S MEMORIZE',
      titleMem: 'Study & Memorize This Hue',
      hintMem: 'The swatch hides when time runs out. Recreate it purely from memory.',
      skipMem: 'Got It, Mix Now →',
      kickerMix: 'PHASE 02 · BLIND MIX',
      titleMix: 'Recreate From Memory',
      lockBtn: 'Lock In Color',
      kickerRev: 'PHASE 03 · CIELAB ΔE ANALYSIS (ΔE < 2 ≈ imperceptible)',
      titleRev: 'Swatch-to-Swatch Verdict',
      nextBtn: (n) => `Next Color (${n}/5) →`,
      finishBtn: 'View Final Gallery →',
      sumKicker: 'DAILY EXHIBITION COMPLETE',
      sumKickerPractice: 'PRACTICE EXHIBITION COMPLETE',
      sumTitleDaily: 'Daily 5-Color Verdict',
      sumTitlePractice: 'Practice Run Summary',
      avgDe: (de) => `Avg ΔE ${de}`,
      copyBtn: 'Copy & Share Result',
      downloadBtn: 'Export / Share Poster',
      replayPractice: 'Play 5 New Colors (Practice)',
      replayDaily: "Replay Today's Daily 5",
      confirmReplayDaily: "Confirm Replay Today's Daily 5?",
      confirmSwitchToast: 'Tap again to switch mode (clears current run).',
      confirmReplayToast: 'Tap again to replay today (replaces saved score).',
      copiedToast: 'Result & link copied! Ready to share.',
      copyFailToast: 'Copy blocked. Check browser clipboard permissions.',
      posterToast: 'Pantone poster PNG downloaded!',
      posterSharedToast: 'Poster ready to share!',
      ranks: [
        { min: 95, emoji: '🟩', title: 'Human Colorimeter', comment: 'Are your retinas factory-calibrated by Pantone? Uncanny.' },
        { min: 88, emoji: '🟩', title: 'Senior Art Director', comment: 'Razor-sharp eye. Print shops fear your proofing notes.' },
        { min: 78, emoji: '🟨', title: 'Certified Designer', comment: 'Strong chromatic instinct — just a hair away from perfection.' },
        { min: 62, emoji: '🟧', title: 'Vibes-Only Painter', comment: 'Right neighborhood, though the client wants it "slightly warmer".' },
        { min: 0,  emoji: '🟥', title: 'Chromatic Chaos', comment: 'Bold abstract interpretation! Maybe turn off Night Shift first.' }
      ],
      tipHueOk: 'Hue spot-on ✓',
      tipHueShift: (d) => d > 0 ? `Hue shifted +${Math.round(d)}°` : `Hue shifted ${Math.round(d)}°`,
      tipChromaOk: 'Muted tone spot-on ✓',
      tipSatOk: 'Saturation spot-on ✓',
      tipSatHigh: 'Too saturated',
      tipSatLow: 'Too muted',
      tipLightOk: 'Lightness spot-on ✓',
      tipLightHigh: 'Too bright',
      tipLightLow: 'Too dark',
      shareLine: 'Daily 5-Color Test',
      posterFooter: 'CHROMA MUSEUM EDITION · CIEDE2000 · by TaiOne',
      svAria: 'Saturation and brightness pad. Use arrow keys to fine-tune.',
      hueAria: 'Hue spectrum slider'
    }
  };

  /* =========================================================
     3. COLOR MATH: HEX / RGB / HSV / CIELAB / CIEDE2000
     ========================================================= */
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + (toHex(r) + toHex(g) + toHex(b)).toUpperCase();
  }

  function hsvToRgb(h, s, v) {
    const normH = ((h % 360) + 360) % 360;
    const c = v * s;
    const x = c * (1 - Math.abs(((normH / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (normH < 60)       { r = c; g = x; b = 0; }
    else if (normH < 120) { r = x; g = c; b = 0; }
    else if (normH < 180) { r = 0; g = c; b = x; }
    else if (normH < 240) { r = 0; g = x; b = c; }
    else if (normH < 300) { r = x; g = 0; b = c; }
    else                  { r = c; g = 0; b = x; }
    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = 60 * (((g - b) / d) % 6);
      else if (max === g) h = 60 * (((b - r) / d) + 2);
      else h = 60 * (((r - g) / d) + 4);
    }
    if (h < 0) h += 360;
    const s = max === 0 ? 0 : d / max;
    return { h, s, v: max };
  }

  function rgbToLab(rgb) {
    const lin = (c) => {
      c /= 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const r = lin(rgb.r), g = lin(rgb.g), b = lin(rgb.b);
    const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.95047;
    const y = (r * 0.2126729 + g * 0.7151522 + b * 0.0721750) / 1.00000;
    const z = (r * 0.0193339 + g * 0.1191920 + b * 0.9503041) / 1.08883;
    const f = (t) => t > 0.008856 ? Math.cbrt(t) : (7.787 * t) + 16 / 116;
    const fx = f(x), fy = f(y), fz = f(z);
    return {
      L: 116 * fy - 16,
      a: 500 * (fx - fy),
      b: 200 * (fy - fz)
    };
  }

  function ciede2000(lab1, lab2) {
    const deg2rad = (d) => d * Math.PI / 180;
    const rad2deg = (r) => r * 180 / Math.PI;
    const C1 = Math.sqrt(lab1.a * lab1.a + lab1.b * lab1.b);
    const C2 = Math.sqrt(lab2.a * lab2.a + lab2.b * lab2.b);
    const Cbar = (C1 + C2) / 2;
    const Cbar7 = Math.pow(Cbar, 7);
    const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + Math.pow(25, 7))));
    const a1p = (1 + G) * lab1.a;
    const a2p = (1 + G) * lab2.a;
    const C1p = Math.sqrt(a1p * a1p + lab1.b * lab1.b);
    const C2p = Math.sqrt(a2p * a2p + lab2.b * lab2.b);

    const hp = (b, ap) => {
      if (b === 0 && ap === 0) return 0;
      const deg = rad2deg(Math.atan2(b, ap));
      return deg >= 0 ? deg : deg + 360;
    };
    const h1p = hp(lab1.b, a1p);
    const h2p = hp(lab2.b, a2p);

    const dLp = lab2.L - lab1.L;
    const dCp = C2p - C1p;
    let dhp = 0;
    if (C1p * C2p !== 0) {
      if (Math.abs(h2p - h1p) <= 180) dhp = h2p - h1p;
      else if (h2p - h1p > 180) dhp = h2p - h1p - 360;
      else dhp = h2p - h1p + 360;
    }
    const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(deg2rad(dhp / 2));

    const Lbarp = (lab1.L + lab2.L) / 2;
    const Cbarp = (C1p + C2p) / 2;
    let hbarp = h1p + h2p;
    if (C1p * C2p !== 0) {
      if (Math.abs(h1p - h2p) <= 180) hbarp = (h1p + h2p) / 2;
      else if (h1p + h2p < 360) hbarp = (h1p + h2p + 360) / 2;
      else hbarp = (h1p + h2p - 360) / 2;
    }

    const T = 1
      - 0.17 * Math.cos(deg2rad(hbarp - 30))
      + 0.24 * Math.cos(deg2rad(2 * hbarp))
      + 0.32 * Math.cos(deg2rad(3 * hbarp + 6))
      - 0.20 * Math.cos(deg2rad(4 * hbarp - 63));

    const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
    const Cbarp7 = Math.pow(Cbarp, 7);
    const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + Math.pow(25, 7)));
    const L50 = Math.pow(Lbarp - 50, 2);
    const SL = 1 + (0.015 * L50) / Math.sqrt(20 + L50);
    const SC = 1 + 0.045 * Cbarp;
    const SH = 1 + 0.015 * Cbarp * T;
    const RT = -Math.sin(deg2rad(2 * dTheta)) * RC;

    const termL = dLp / SL;
    const termC = dCp / SC;
    const termH = dHp / SH;
    return Math.sqrt(Math.max(0, termL * termL + termC * termC + termH * termH + RT * termC * termH));
  }

  function deltaEToScore(de) {
    const raw = 100 * Math.exp(-Math.pow(de / 26, 1.35));
    return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
  }

  /* =========================================================
     4. SEEDED PRNG (Daily Deterministic 5-Color Selection)
     ========================================================= */
  function getTodayInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const dateKey = `${y}-${m}-${d}`;
    const epoch = new Date(2026, 0, 1);
    const todayMidnight = new Date(y, now.getMonth(), now.getDate());
    const diffDays = Math.max(1, Math.floor((todayMidnight - epoch) / 86400000) + 1);
    return { dateKey, issueNum: diffDays };
  }

  function mulberry32(seed) {
    return function() {
      let t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pickFiveColors(seedStr) {
    const rand = mulberry32(hashString(seedStr));
    const copy = COLOR_POOL.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 5);
  }

  /* =========================================================
     5. SUBTLE WEBAUDIO MICRO-SFX (Gesture-unlocked, zero keepalive)
     ========================================================= */
  const SOUND_KEY = 'chroma-daily.sound';
  const LANG_KEY = 'chroma-daily.language';
  const DAILY_KEY = 'chroma-daily.daily.v1';
  const SCHEMA_VERSION = 1;
  const OFFICIAL_URL = 'https://peterkuo.github.io/chroma-daily/';

  function readStore(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  function removeStore(key) {
    try { localStorage.removeItem(key); } catch {}
  }

  let audioCtx = null;
  let soundEnabled = readStore(SOUND_KEY) !== '0';

  function playTone(freq, duration = 0.08, type = 'sine', gainVal = 0.06, delay = 0) {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {}
  }

  function sfxLock() {
    playTone(523.25, 0.09, 'triangle', 0.07, 0);
    playTone(659.25, 0.14, 'triangle', 0.07, 0.06);
  }

  function sfxHighScore() {
    playTone(523.25, 0.12, 'sine', 0.06, 0);
    playTone(659.25, 0.12, 'sine', 0.06, 0.07);
    playTone(783.99, 0.22, 'sine', 0.07, 0.14);
  }

  function sfxClick() {
    playTone(440, 0.05, 'sine', 0.04, 0);
  }

  /* =========================================================
     6. DOM & LANGUAGE BOOTSTRAP
     ========================================================= */
  const el = (id) => document.getElementById(id);
  const language = el('language');
  const dialog = document.querySelector('dialog');
  const today = getTodayInfo();

  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  choice ||= matchLanguage(readStore(LANG_KEY));

  el('version').textContent = RELEASE;
  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) {
    language.add(new Option(text.name, code));
  }

  function currentLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  function gameText() {
    return currentLang() === 'zh-TW' ? GAME_I18N['zh-TW'] : GAME_I18N.en;
  }

  function isZh() {
    return currentLang() === 'zh-TW';
  }

  function renderRichText(node, raw) {
    node.textContent = '';
    const parts = raw.split(/\*\*([^*]+)\*\*/g);
    for (let i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2 === 1) {
        const strong = document.createElement('strong');
        strong.textContent = parts[i];
        node.appendChild(strong);
      } else {
        node.appendChild(document.createTextNode(parts[i]));
      }
    }
  }

  function applyChromeI18n() {
    const code = currentLang();
    const t = messages[code];
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) {
      el(id).setAttribute('aria-label', t[id]);
    }
    for (const node of document.querySelectorAll('[data-text]')) {
      const value = t[node.dataset.text];
      if (!value) continue;
      if (node.dataset.text.startsWith('howPlayStep') || node.dataset.text === 'howPlayPrefs') {
        renderRichText(node, value);
      } else {
        node.textContent = value;
      }
    }
  }

  /* =========================================================
     7. PERSISTENCE (isolated safe wrappers for history.mjs)
     ========================================================= */
  function saveDailyResult() {
    if (state.mode !== 'daily' || state.results.length !== 5) return;
    const payload = {
      schemaVersion: SCHEMA_VERSION,
      dateKey: today.dateKey,
      results: state.results.map(r => ({
        hex: r.target.hex,
        userHex: r.userHex,
        score: r.score,
        deltaE: r.deltaE
      }))
    };
    writeStore(DAILY_KEY, JSON.stringify(payload));
  }

  function loadDailyResult() {
    const raw = readStore(DAILY_KEY);
    if (!raw) return null;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      removeStore(DAILY_KEY);
      return null;
    }
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.schemaVersion !== undefined && parsed.schemaVersion !== SCHEMA_VERSION) return null;
    if (parsed.dateKey !== today.dateKey || !Array.isArray(parsed.results) || parsed.results.length !== 5) {
      return null;
    }
    const dailyColors = pickFiveColors('CHROMA-DAILY-' + today.dateKey);
    const restored = [];
    for (let i = 0; i < 5; i++) {
      const entry = parsed.results[i];
      if (!entry || entry.hex !== dailyColors[i].hex || !/^#[0-9A-F]{6}$/i.test(String(entry.userHex || ''))) return null;
      const score = Number(entry.score);
      const deltaE = Number(entry.deltaE);
      if (!Number.isFinite(score) || score < 0 || score > 100 || !Number.isFinite(deltaE) || deltaE < 0) return null;
      restored.push({
        target: dailyColors[i],
        userHex: entry.userHex.toUpperCase(),
        score,
        deltaE
      });
    }
    return { colors: dailyColors, results: restored };
  }

  function clearDailyResult() {
    removeStore(DAILY_KEY);
  }

  /* =========================================================
     8. APPLICATION STATE & LIFECYCLE
     ========================================================= */
  const state = {
    mode: 'daily', // 'daily' | 'practice'
    practiceRun: 0,
    colors: [],
    round: 0,
    phase: 'memorize', // 'memorize' | 'mix' | 'reveal' | 'summary'
    awaitingStart: false,
    results: [],
    userHSV: { h: 200, s: 0.35, v: 0.65 },
    timerId: null,
    timerEnd: 0,
    timerRemaining: 5000,
    timerPaused: false,
    pendingConfirm: null,
    pendingConfirmTimer: null
  };

  // Update guard for installed manual updates
  window.chromaCanUpdate = () =>
    state.phase === 'summary' || (state.phase === 'memorize' && state.round === 0 && state.results.length === 0);

  function clearPendingConfirm() {
    state.pendingConfirm = null;
    if (state.pendingConfirmTimer) {
      clearTimeout(state.pendingConfirmTimer);
      state.pendingConfirmTimer = null;
    }
    const replayLabel = el('btnReplayDaily')?.querySelector('.btn-label');
    if (replayLabel) replayLabel.textContent = gameText().replayDaily;
  }

  function armPendingConfirm(key, toastMsg) {
    clearPendingConfirm();
    state.pendingConfirm = key;
    if (key === 'replay-daily') {
      const replayLabel = el('btnReplayDaily')?.querySelector('.btn-label');
      if (replayLabel) replayLabel.textContent = gameText().confirmReplayDaily;
    }
    showToast(toastMsg);
    state.pendingConfirmTimer = setTimeout(clearPendingConfirm, 3500);
  }

  function clearTimer() {
    if (state.timerId) {
      cancelAnimationFrame(state.timerId);
      state.timerId = null;
    }
  }

  function startSession(mode, forceFresh = false, requireStartClick = false) {
    clearTimer();
    clearPendingConfirm();
    state.mode = mode;
    el('btnDaily').classList.toggle('active', mode === 'daily');
    el('btnDaily').setAttribute('aria-selected', String(mode === 'daily'));
    el('btnPractice').classList.toggle('active', mode === 'practice');
    el('btnPractice').setAttribute('aria-selected', String(mode === 'practice'));

    if (mode === 'daily') {
      if (forceFresh) clearDailyResult();
      const saved = forceFresh ? null : loadDailyResult();
      if (saved) {
        state.colors = saved.colors;
        state.results = saved.results;
        state.round = 4;
        state.phase = 'summary';
        state.awaitingStart = false;
        updateTopIssueTag();
        renderSummary();
        return;
      }
      state.colors = pickFiveColors('CHROMA-DAILY-' + today.dateKey);
    } else {
      state.practiceRun += 1;
      state.colors = pickFiveColors('PRACTICE-' + Date.now() + '-' + state.practiceRun);
    }

    state.round = 0;
    state.results = [];
    el('summaryStage').classList.add('hidden');
    el('gameStage').classList.remove('hidden');
    updateTopIssueTag();
    startRound(0, requireStartClick);
  }

  function startRound(idx, requireStartClick = false) {
    clearTimer();
    state.round = idx;
    state.phase = 'memorize';
    state.awaitingStart = requireStartClick;
    state.timerRemaining = 5000;
    state.timerPaused = false;
    state.userHSV = {
      h: Math.floor((idx * 73 + 35) % 360),
      s: 0.32,
      v: 0.68
    };
    renderProgress();
    renderCurrentRound();
    if (requireStartClick) {
      el('bigCountdown').textContent = '5.0';
      el('timerPillText').textContent = '5.0s';
      el('countdownBarFill').style.width = '100%';
    } else {
      startMemorizeCountdown(5000);
    }
  }

  function beginMemorizeFromReady() {
    if (!state.awaitingStart) return;
    sfxClick();
    state.awaitingStart = false;
    renderProgress();
    renderCurrentRound();
    startMemorizeCountdown(5000);
  }

  function startMemorizeCountdown(durationMs = 5000) {
    clearTimer();
    const TOTAL = 5000;
    const remInit = Math.max(0, Math.min(TOTAL, durationMs));
    state.timerRemaining = remInit;
    state.timerPaused = false;
    const secInit = (remInit / 1000).toFixed(1);
    el('bigCountdown').textContent = secInit;
    el('timerPillText').textContent = secInit + 's';
    el('countdownBarFill').style.width = ((remInit / TOTAL) * 100) + '%';

    if (dialog.open || document.visibilityState !== 'visible') {
      state.timerPaused = true;
      return;
    }

    state.timerEnd = performance.now() + remInit;

    function tick(now) {
      const rem = Math.max(0, state.timerEnd - now);
      state.timerRemaining = rem;
      const sec = (rem / 1000).toFixed(1);
      el('bigCountdown').textContent = sec;
      el('timerPillText').textContent = sec + 's';
      el('countdownBarFill').style.width = ((rem / TOTAL) * 100) + '%';

      if (rem <= 0) {
        state.timerId = null;
        enterMixPhase();
      } else {
        state.timerId = requestAnimationFrame(tick);
      }
    }
    state.timerId = requestAnimationFrame(tick);
  }

  function pauseMemorizeCountdown() {
    if (state.phase !== 'memorize' || state.awaitingStart) return;
    if (state.timerId) {
      state.timerRemaining = Math.max(0, state.timerEnd - performance.now());
      clearTimer();
      state.timerPaused = true;
    }
  }

  function resumeMemorizeCountdown() {
    if (state.phase !== 'memorize' || state.awaitingStart || !state.timerPaused) return;
    if (dialog.open || document.visibilityState !== 'visible') return;
    startMemorizeCountdown(state.timerRemaining);
  }

  function enterMixPhase() {
    clearTimer();
    sfxClick();
    state.phase = 'mix';
    renderCurrentRound();
    updatePickerUI();
  }

  function submitMix() {
    const target = state.colors[state.round];
    const rgb = hsvToRgb(state.userHSV.h, state.userHSV.s, state.userHSV.v);
    const userHex = rgbToHex(rgb.r, rgb.g, rgb.b);
    const targetRgb = hexToRgb(target.hex);

    const de = ciede2000(rgbToLab(targetRgb), rgbToLab(rgb));
    const score = deltaEToScore(de);

    state.results[state.round] = {
      target,
      userHex,
      score,
      deltaE: Math.round(de * 10) / 10
    };

    if (score >= 88) sfxHighScore();
    else sfxLock();

    state.phase = 'reveal';
    renderProgress();
    renderCurrentRound();
  }

  function nextStep() {
    sfxClick();
    if (state.round < 4) {
      startRound(state.round + 1);
    } else {
      state.phase = 'summary';
      if (state.mode === 'daily') saveDailyResult();
      renderSummary();
    }
  }

  function getRankForScore(score) {
    const list = gameText().ranks;
    return list.find(r => score >= r.min) || list[list.length - 1];
  }

  /* =========================================================
     9. RENDERERS (DOM API only — no dynamic innerHTML)
     ========================================================= */
  function updateTopIssueTag() {
    const t = gameText();
    const tag = el('issueTag');
    if (state.mode === 'daily') {
      tag.textContent = '#' + String(today.issueNum).padStart(3, '0');
      tag.classList.remove('practice');
    } else {
      tag.textContent = t.practiceTag;
      tag.classList.add('practice');
    }
  }

  function updateSoundButton() {
    const t = gameText();
    const btn = el('btnSound');
    const onIcon = btn.querySelector('.icon-sound-on');
    const offIcon = btn.querySelector('.icon-sound-off');
    if (onIcon) onIcon.classList.toggle('hidden', !soundEnabled);
    if (offIcon) offIcon.classList.toggle('hidden', soundEnabled);
    btn.setAttribute('aria-pressed', String(soundEnabled));
    btn.setAttribute('aria-label', soundEnabled ? t.soundOn : t.soundOff);
    btn.setAttribute('title', soundEnabled ? t.soundOn : t.soundOff);
  }

  function renderProgress() {
    const wrap = el('progressStrip');
    wrap.textContent = '';
    for (let i = 0; i < 5; i++) {
      const res = state.results[i];
      const chip = document.createElement('div');
      chip.className = 'prog-chip'
        + (i === state.round && state.phase !== 'summary' ? ' current' : '')
        + (res ? ' done' : '');
      const sw = document.createElement('div');
      sw.className = 'prog-swatch';
      if (res) {
        const left = document.createElement('div');
        left.className = 'prog-swatch-half';
        left.style.backgroundColor = res.target.hex;
        const right = document.createElement('div');
        right.className = 'prog-swatch-half';
        right.style.backgroundColor = res.userHex;
        sw.append(left, right);
      } else if (i === state.round && state.phase === 'memorize' && !state.awaitingStart && state.colors[i]) {
        sw.style.backgroundColor = state.colors[i].hex;
      }
      const lbl = document.createElement('span');
      lbl.className = 'prog-label';
      lbl.textContent = res ? `${Math.round(res.score)}%` : `0${i + 1}`;
      chip.append(sw, lbl);
      wrap.appendChild(chip);
    }
  }

  function renderCurrentRound() {
    const t = gameText();
    const color = state.colors[state.round];
    if (!color) return;

    const targetPane = el('targetPane');
    const userPane = el('userPane');
    const readyVeil = el('readyVeil');
    el('gameStage').dataset.phase = state.phase;

    el('panelMemorize').classList.toggle('hidden', state.phase !== 'memorize');
    el('panelMix').classList.toggle('hidden', state.phase !== 'mix');
    el('panelReveal').classList.toggle('hidden', state.phase !== 'reveal');

    const activeMem = state.phase === 'memorize' && !state.awaitingStart;
    el('timerPill').classList.toggle('hidden', !activeMem);
    el('countdownBarWrap').classList.toggle('hidden', !activeMem);
    readyVeil.classList.toggle('hidden', !(state.phase === 'memorize' && state.awaitingStart));

    if (state.phase === 'memorize' && state.awaitingStart) {
      targetPane.classList.add('hidden-pane');
      userPane.classList.add('hidden-pane');
      el('readyVeilTag').textContent = state.mode === 'daily'
        ? '#' + String(today.issueNum).padStart(3, '0')
        : t.practiceTag;
      el('pantoneCode').textContent = `0${state.round + 1} / 05`;
      el('colorName').textContent = t.readyCardName;
      el('colorLore').textContent = t.readyCardLore;
      el('kickerMem').textContent = t.kickerReady;
      el('titleMem').textContent = t.titleReady;
      el('hintMem').textContent = t.hintReady;
      el('btnSkipMem').textContent = t.startChallengeBtn;
    } else if (state.phase === 'memorize') {
      targetPane.classList.remove('hidden-pane');
      userPane.classList.add('hidden-pane');
      targetPane.style.backgroundColor = color.hex;
      el('targetBadge').textContent = t.targetBadge;
      el('targetHex').classList.add('hidden');
      el('pantoneCode').textContent = `0${state.round + 1} / 05`;
      el('colorName').textContent = t.memCardName;
      el('colorLore').textContent = t.memCardLore;
      el('kickerMem').textContent = t.kickerMem;
      el('titleMem').textContent = t.titleMem;
      el('hintMem').textContent = t.hintMem;
      el('btnSkipMem').textContent = t.skipMem;
    } else if (state.phase === 'mix') {
      targetPane.classList.add('hidden-pane');
      userPane.classList.remove('hidden-pane');
      el('userBadge').textContent = t.userBadge;
      el('userHex').classList.add('hidden');
      el('pantoneCode').textContent = t.blindCode;
      el('colorName').textContent = t.blindCardName;
      el('colorLore').textContent = t.blindCardLore;
    } else if (state.phase === 'reveal') {
      const res = state.results[state.round];
      el('pantoneCode').textContent = color.code;
      el('colorName').textContent = isZh() ? color.zh : color.en;
      el('colorLore').textContent = isZh() ? color.loreZh : color.loreEn;

      targetPane.classList.remove('hidden-pane');
      userPane.classList.remove('hidden-pane');
      targetPane.style.backgroundColor = res.target.hex;
      userPane.style.backgroundColor = res.userHex;
      el('targetBadge').textContent = t.targetBadge;
      el('userBadge').textContent = t.userBadge;
      el('targetHex').textContent = res.target.hex;
      el('userHex').textContent = res.userHex;
      el('targetHex').classList.remove('hidden');
      el('userHex').classList.remove('hidden');

      const rank = getRankForScore(res.score);
      el('revealScore').textContent = res.score.toFixed(1) + '%';
      el('revealDE').textContent = `ΔE ${res.deltaE.toFixed(1)}`;
      el('verdictRank').textContent = rank.title;
      el('verdictComment').textContent = rank.comment;
      el('verdictBox').style.borderInlineStartColor =
        res.score >= 88 ? '#16A34A' : res.score >= 78 ? '#CA8A04' : res.score >= 62 ? '#EA580C' : '#DC2626';

      renderDeltaTips(res.target.hex, res.userHex);
      el('btnNext').textContent = state.round < 4 ? t.nextBtn(state.round + 2) : t.finishBtn;
    }
  }

  function renderDeltaTips(targetHex, userHex) {
    const t = gameText();
    const tRgb = hexToRgb(targetHex);
    const uRgb = hexToRgb(userHex);
    const tHsv = rgbToHsv(tRgb.r, tRgb.g, tRgb.b);
    const uHsv = rgbToHsv(uRgb.r, uRgb.g, uRgb.b);

    let dH = uHsv.h - tHsv.h;
    if (dH > 180) dH -= 360;
    if (dH < -180) dH += 360;
    const dS = (uHsv.s - tHsv.s) * 100;
    const dV = (uHsv.v - tHsv.v) * 100;

    const lowChroma = tHsv.s < 0.22 || tHsv.v < 0.2;
    const hueTip = lowChroma
      ? (Math.abs(dS) <= 10 ? t.tipChromaOk : (dS > 0 ? t.tipSatHigh : t.tipSatLow))
      : (Math.abs(dH) <= 6 ? t.tipHueOk : t.tipHueShift(dH));

    const tips = [
      hueTip,
      Math.abs(dS) <= 8 ? t.tipSatOk : (dS > 0 ? t.tipSatHigh : t.tipSatLow),
      Math.abs(dV) <= 8 ? t.tipLightOk : (dV > 0 ? t.tipLightHigh : t.tipLightLow)
    ];

    const wrap = el('deltaTips');
    wrap.textContent = '';
    for (const txt of new Set(tips)) {
      const chip = document.createElement('span');
      chip.className = 'delta-chip';
      chip.textContent = txt;
      wrap.appendChild(chip);
    }
  }

  function updatePickerUI() {
    const { h, s, v } = state.userHSV;
    const rgb = hsvToRgb(h, s, v);
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);

    el('userPane').style.backgroundColor = hex;
    el('svPad').style.backgroundColor = `hsl(${h}, 100%, 50%)`;
    el('svCursor').style.left = (s * 100) + '%';
    el('svCursor').style.top = ((1 - v) * 100) + '%';
    el('svCursor').style.backgroundColor = hex;

    el('hueThumb').style.left = ((h / 360) * 100) + '%';
    el('hueThumb').style.backgroundColor = `hsl(${h}, 100%, 50%)`;
    el('hueBar').setAttribute('aria-valuenow', String(Math.round(h)));
    el('svPad').setAttribute('aria-valuetext', `S ${Math.round(s * 100)}%, B ${Math.round(v * 100)}%`);
  }

  function renderSummary() {
    const t = gameText();
    el('gameStage').classList.add('hidden');
    el('summaryStage').classList.remove('hidden');
    el('btnReplayDaily').classList.toggle('hidden', state.mode !== 'daily');
    renderProgress();

    const avgScore = state.results.reduce((acc, r) => acc + r.score, 0) / 5;
    const avgDe = state.results.reduce((acc, r) => acc + r.deltaE, 0) / 5;
    const overallRank = getRankForScore(avgScore);

    el('sumKicker').textContent = state.mode === 'daily' ? t.sumKicker : t.sumKickerPractice;
    el('sumTitle').textContent = state.mode === 'daily' ? t.sumTitleDaily : t.sumTitlePractice;
    el('sumScore').textContent = avgScore.toFixed(1) + '%';
    el('sumRankLine').textContent = `${overallRank.title} · ${t.avgDe(avgDe.toFixed(1))}`;

    const grid = el('galleryGrid');
    grid.textContent = '';
    for (const r of state.results) {
      const card = document.createElement('div');
      card.className = 'mini-pantone';

      const split = document.createElement('div');
      split.className = 'mini-split';
      const targetDiv = document.createElement('div');
      targetDiv.style.backgroundColor = r.target.hex;
      targetDiv.setAttribute('title', `Target ${r.target.hex}`);
      const userDiv = document.createElement('div');
      userDiv.style.backgroundColor = r.userHex;
      userDiv.setAttribute('title', `Mix ${r.userHex}`);
      split.append(targetDiv, userDiv);

      const info = document.createElement('div');
      info.className = 'mini-info';
      const name = document.createElement('div');
      name.className = 'mini-name';
      name.textContent = isZh() ? r.target.zh : r.target.en;
      const meta = document.createElement('div');
      meta.className = 'mini-meta';
      const scoreSpan = document.createElement('span');
      scoreSpan.textContent = `${r.score.toFixed(1)}%`;
      const deSpan = document.createElement('span');
      deSpan.textContent = `ΔE ${r.deltaE.toFixed(1)}`;
      meta.append(scoreSpan, deSpan);
      info.append(name, meta);

      card.append(split, info);
      grid.appendChild(card);
    }
  }

  function buildShareText() {
    const avgScore = state.results.reduce((acc, r) => acc + r.score, 0) / 5;
    const avgDe = state.results.reduce((acc, r) => acc + r.deltaE, 0) / 5;
    const overallRank = getRankForScore(avgScore);
    const squares = state.results.map(r => getRankForScore(r.score).emoji).join('');
    const tag = state.mode === 'daily' ? `#${String(today.issueNum).padStart(3, '0')}` : 'Practice';
    return `Chroma Daily ${tag} | ${avgScore.toFixed(1)}%\n${squares} (Avg ΔE ${avgDe.toFixed(1)})\n${overallRank.title}\n${getCleanShareUrl()}`;
  }

  /* =========================================================
     10. CANVAS POSTER EXPORT (1080×1350 Pantone Gallery Poster)
     ========================================================= */
  function saveBlob(blob, filename) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    link.setAttribute('href', url);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadPoster() {
    const t = gameText();
    const W = 1080, H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FCFCFB';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    const avgScore = state.results.reduce((acc, r) => acc + r.score, 0) / 5;
    const avgDe = state.results.reduce((acc, r) => acc + r.deltaE, 0) / 5;
    const overallRank = getRankForScore(avgScore);
    const tag = state.mode === 'daily' ? `#${String(today.issueNum).padStart(3, '0')}` : 'PRACTICE';

    ctx.fillStyle = '#18181B';
    ctx.font = '900 44px system-ui, -apple-system, sans-serif';
    ctx.fillText('CHROMA DAILY', 96, 146);

    ctx.fillStyle = '#71717A';
    ctx.font = '600 24px monospace';
    ctx.fillText(`${tag}  ·  ${today.dateKey}`, 96, 188);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#18181B';
    ctx.font = '900 76px monospace';
    ctx.fillText(`${avgScore.toFixed(1)}%`, W - 96, 166);
    ctx.fillStyle = '#52525B';
    ctx.font = '700 24px "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif';
    ctx.fillText(`${overallRank.title} · Avg ΔE ${avgDe.toFixed(1)}`, W - 96, 206);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#18181B';
    ctx.fillRect(96, 236, W - 192, 4);

    const startY = 278;
    const rowH = 172;
    const gap = 22;

    state.results.forEach((r, i) => {
      const y = startY + i * (rowH + gap);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(96, y, W - 192, rowH);
      ctx.strokeStyle = '#E4E4E7';
      ctx.lineWidth = 2;
      ctx.strokeRect(96, y, W - 192, rowH);

      const swW = 240;
      ctx.fillStyle = r.target.hex;
      ctx.fillRect(96, y, swW, rowH);
      ctx.fillStyle = r.userHex;
      ctx.fillRect(96 + swW, y, swW, rowH);

      ctx.fillStyle = 'rgba(24,24,27,0.72)';
      ctx.fillRect(110, y + rowH - 36, 108, 24);
      ctx.fillRect(96 + swW + 14, y + rowH - 36, 108, 24);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 15px monospace';
      ctx.fillText(r.target.hex, 120, y + rowH - 19);
      ctx.fillText(r.userHex, 96 + swW + 24, y + rowH - 19);

      const infoX = 96 + swW * 2 + 32;
      ctx.fillStyle = '#71717A';
      ctx.font = '700 18px monospace';
      ctx.fillText(`0${i + 1} · ${r.target.code}`, infoX, y + 46);

      ctx.fillStyle = '#18181B';
      ctx.font = '800 28px "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif';
      const label = isZh() ? r.target.zh : r.target.en;
      ctx.fillText(label, infoX, y + 90);

      ctx.fillStyle = '#52525B';
      ctx.font = '700 24px monospace';
      ctx.fillText(`${r.score.toFixed(1)}%   ΔE ${r.deltaE.toFixed(1)}`, infoX, y + 136);
    });

    ctx.fillStyle = '#71717A';
    ctx.font = '600 20px monospace';
    ctx.fillText(t.posterFooter, 96, H - 82);

    const filename = state.mode === 'daily'
      ? `chroma-daily-${today.dateKey}.png`
      : `chroma-daily-practice-${today.dateKey}.png`;
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(async (blob) => {
        if (blob) {
          const isTouch = matchMedia('(pointer: coarse)').matches;
          if (isTouch && typeof navigator.share === 'function' && typeof File === 'function') {
            try {
              const file = new File([blob], filename, { type: 'image/png' });
              if (!navigator.canShare || navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: t.appTitle, text: buildShareText() });
                showToast(t.posterSharedToast);
                return;
              }
            } catch (err) {
              if (err && err.name === 'AbortError') return;
            }
          }
          saveBlob(blob, filename);
        } else {
          const link = document.createElement('a');
          link.setAttribute('download', filename);
          link.setAttribute('href', canvas.toDataURL('image/png'));
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
        showToast(t.posterToast);
      }, 'image/png');
    } else {
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.setAttribute('href', canvas.toDataURL('image/png'));
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(t.posterToast);
    }
  }

  /* =========================================================
     11. POINTER & KEYBOARD HANDLERS
     ========================================================= */
  function bindDrag(target, onMove) {
    let dragging = false;
    const handle = (e) => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      onMove(x, y);
    };
    target.addEventListener('pointerdown', (e) => {
      dragging = true;
      target.classList.add('dragging');
      try { target.setPointerCapture(e.pointerId); } catch {}
      handle(e);
    });
    target.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      handle(e);
    });
    const end = () => {
      dragging = false;
      target.classList.remove('dragging');
    };
    target.addEventListener('pointerup', end);
    target.addEventListener('pointercancel', end);
  }

  bindDrag(el('svPad'), (x, y) => {
    state.userHSV.s = x;
    state.userHSV.v = 1 - y;
    updatePickerUI();
  });

  bindDrag(el('hueBar'), (x) => {
    state.userHSV.h = x * 360;
    updatePickerUI();
  });

  el('svPad').addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.05 : 0.02;
    let handled = true;
    if (e.key === 'ArrowLeft') state.userHSV.s = Math.max(0, state.userHSV.s - step);
    else if (e.key === 'ArrowRight') state.userHSV.s = Math.min(1, state.userHSV.s + step);
    else if (e.key === 'ArrowUp') state.userHSV.v = Math.min(1, state.userHSV.v + step);
    else if (e.key === 'ArrowDown') state.userHSV.v = Math.max(0, state.userHSV.v - step);
    else handled = false;
    if (handled) {
      e.preventDefault();
      updatePickerUI();
    }
  });

  el('hueBar').addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 3;
    let handled = true;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') state.userHSV.h = (state.userHSV.h - step + 360) % 360;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') state.userHSV.h = (state.userHSV.h + step) % 360;
    else handled = false;
    if (handled) {
      e.preventDefault();
      updatePickerUI();
    }
  });

  /* =========================================================
     12. APPLY ALL LANGUAGE STRINGS & WIRE EVENTS
     ========================================================= */
  function setBtnLabel(id, text) {
    const btn = el(id);
    if (!btn) return;
    const lbl = btn.querySelector('.btn-label');
    if (lbl) lbl.textContent = text;
    else btn.textContent = text;
  }

  function applyAllI18n() {
    applyChromeI18n();
    const t = gameText();
    document.title = t.pageTitle;
    el('appTitle').textContent = t.appTitle;
    el('btnDaily').textContent = t.daily;
    el('btnPractice').textContent = t.practice;
    el('kickerMix').textContent = t.kickerMix;
    el('titleMix').textContent = t.titleMix;
    el('btnLock').textContent = t.lockBtn;
    el('kickerRev').textContent = t.kickerRev;
    el('titleRev').textContent = t.titleRev;
    setBtnLabel('btnCopyShare', t.copyBtn);
    setBtnLabel('btnDownloadPoster', t.downloadBtn);
    setBtnLabel('btnPlayPractice', t.replayPractice);
    setBtnLabel('btnReplayDaily', state.pendingConfirm === 'replay-daily' ? t.confirmReplayDaily : t.replayDaily);
    el('svPad').setAttribute('aria-label', t.svAria);
    el('hueBar').setAttribute('aria-label', t.hueAria);
    updateSoundButton();
    updateTopIssueTag();
    if (state.phase === 'summary') renderSummary();
    else renderCurrentRound();
  }

  let toastTimer = null;
  function showToast(msg) {
    const node = el('toast');
    node.textContent = msg;
    try {
      if (typeof node.showPopover === 'function') node.showPopover();
    } catch {}
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      node.classList.remove('show');
      try {
        if (typeof node.hidePopover === 'function') node.hidePopover();
      } catch {}
    }, 1800);
  }

  function getCleanShareUrl() {
    if (location.protocol === 'https:' && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
      return location.origin + location.pathname;
    }
    return OFFICIAL_URL;
  }

  function copyPlainText(text, okMsg, failMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => fallbackCopy(text, okMsg, failMsg)
      );
    } else {
      fallbackCopy(text, okMsg, failMsg);
    }
  }

  async function shareAction(includeResult) {
    const ct = messages[currentLang()] || messages.en;
    const gt = gameText();
    const url = getCleanShareUrl();
    const fullText = includeResult ? buildShareText() : url;
    const payload = includeResult
      ? { title: gt.appTitle, text: fullText }
      : { title: gt.appTitle, url };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(payload);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyPlainText(
      fullText,
      includeResult ? gt.copiedToast : ct.shareCopied,
      includeResult ? gt.copyFailToast : ct.shareFailed
    );
  }

  function openHelpDialog() {
    pauseMemorizeCountdown();
    if (!dialog.open) dialog.showModal();
  }

  function requestModeSwitch(targetMode) {
    const inProgress = state.phase !== 'summary' && state.results.length > 0;
    if (inProgress) {
      const key = 'switch-' + targetMode;
      if (state.pendingConfirm !== key) {
        armPendingConfirm(key, gameText().confirmSwitchToast);
        return;
      }
    }
    sfxClick();
    startSession(targetMode, false, false);
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    if (choice) writeStore(LANG_KEY, choice);
    else removeStore(LANG_KEY);
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    applyAllI18n();
  };

  window.addEventListener('languagechange', () => {
    if (!choice) applyAllI18n();
  });

  dialog.addEventListener('close', resumeMemorizeCountdown);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') resumeMemorizeCountdown();
    else pauseMemorizeCountdown();
  });

  el('help').onclick = openHelpDialog;
  el('shareApp').addEventListener('click', () => shareAction(false));
  el('btnSkipMem').addEventListener('click', () => {
    if (state.awaitingStart) beginMemorizeFromReady();
    else enterMixPhase();
  });
  el('btnLock').addEventListener('click', submitMix);
  el('btnNext').addEventListener('click', nextStep);
  el('btnDaily').addEventListener('click', () => requestModeSwitch('daily'));
  el('btnPractice').addEventListener('click', () => requestModeSwitch('practice'));
  el('btnPlayPractice').addEventListener('click', () => { sfxClick(); startSession('practice', false, false); });
  el('btnReplayDaily').addEventListener('click', () => {
    if (state.pendingConfirm !== 'replay-daily') {
      armPendingConfirm('replay-daily', gameText().confirmReplayToast);
      return;
    }
    sfxClick();
    startSession('daily', true, false);
  });

  el('btnSound').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    writeStore(SOUND_KEY, soundEnabled ? '1' : '0');
    updateSoundButton();
    if (soundEnabled) sfxClick();
  });

  el('btnCopyShare').addEventListener('click', () => shareAction(true));

  function fallbackCopy(text, okMsg, failMsg) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? okMsg : failMsg);
    } catch {
      showToast(failMsg);
    }
  }

  el('btnDownloadPoster').addEventListener('click', downloadPoster);

  /* Global error escape hatch */
  function showErrorBanner() {
    const banner = el('errorBanner');
    if (banner) banner.hidden = false;
  }
  function safeReload() {
    history.go(0);
  }
  el('btnErrorReset').addEventListener('click', () => {
    removeStore(LANG_KEY);
    removeStore(SOUND_KEY);
    removeStore(DAILY_KEY);
    safeReload();
  });
  el('btnErrorReload').addEventListener('click', safeReload);
  window.addEventListener('error', (event) => {
    if (event && event.message && /ResizeObserver loop/i.test(event.message)) return;
    showErrorBanner();
  });
  window.addEventListener('unhandledrejection', () => {
    showErrorBanner();
  });

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (!dialog.open && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key === '?') {
      e.preventDefault();
      openHelpDialog();
      return;
    }
    if (dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      if (tag === 'BUTTON' || tag === 'SELECT' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (state.phase === 'memorize') {
        e.preventDefault();
        if (state.awaitingStart) beginMemorizeFromReady();
        else enterMixPhase();
      }
      else if (state.phase === 'mix') { e.preventDefault(); submitMix(); }
      else if (state.phase === 'reveal') { e.preventDefault(); nextStep(); }
    }
  });

  applyAllI18n();
  startSession('daily', false, true);
})();
