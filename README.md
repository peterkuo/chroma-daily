# Chroma Daily

[Open Chroma Daily](https://peterkuo.github.io/chroma-daily/) · [App directory](https://peterkuo.github.io/webApps/)

A minimalist daily 5-color memory challenge scored with true **CIEDE2000 (ΔE00)** perceptual color difference. Zero sign-ups, zero ads, instant load, and 100% offline-ready.

> Current release: **v002 · Beta** (English & Traditional Chinese game UI; 18-language help/share/error/install chrome).

## Features

- **Daily 5 (Deterministic Seed):** Everyone shares the same 5 curated iconic swatches each day via a Mulberry32 date-seeded PRNG. Completed daily runs persist locally for the day and can be replayed anytime.
- **Practice Mode:** Unlimited randomized 5-color runs for warm-ups or training.
- **5-Second Memorize → Blind Mix → Dual-Swatch Reveal:** Study the swatch (or tap to jump right in), recreate it with the touch-friendly 2D saturation/brightness pad and hue spectrum bar (also supports keyboard arrow keys), and compare side by side.
- **True CIEDE2000 (ΔE00) Scoring:** Exact sRGB → D65 XYZ → CIELAB → CIEDE2000 color difference mapped to a 0–100% accuracy score with hue, saturation, and lightness shift diagnostics.
- **Shareable Results (Client-Side Only):** Copy a spoiler-free Wordle-style text summary, export a `1080×1350` Pantone-style PNG gallery poster generated locally via HTML5 Canvas, or use the one-tap **Share** button (native share sheet with clean URL clipboard fallback).
- **Subtle WebAudio Micro-SFX:** Gesture-unlocked, zero external audio assets, toggleable mute with no silent keep-alive audio.

## Platforms & Install

Works on iPhone, iPad, Android phones and tablets, and desktop browsers.

- **iPhone / iPad (Safari):** Tap **Share → Add to Home Screen → Add**.
- **Android (Chrome):** Open the **⋮** menu → **Install** or **Add to Home screen**.
- **Offline HTML:** Press **Ctrl+S / ⌘S** or open **? → Download offline HTML** to save a standalone single-file snapshot (`offline.html`).

## Updates & Offline Scope

- **Browser / Directory visits:** Automatically check for updates when opened online and keep the last complete cache offline.
- **Installed Home Screen app:** Updates manually via **? → Check for updates and install** without interrupting an active round.
- **Downloaded HTML:** Fixed snapshot — never updates itself, even online. Download a newer copy when needed.

## Languages

`v002 · Beta` provides full game UI translations in **English** (`en`) and **Traditional Chinese (`zh-TW`)** (other locales fall back to English for gameplay text), while the Help, share, recovery, install, update, history, and directory labels support all 18 languages.

## Privacy & Analytics

- Gameplay data, sound preference, and language choice stay exclusively in your browser's `localStorage`.
- On the official site (`https://peterkuo.github.io/chroma-daily/`), [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/chroma-daily/` with a fixed title and random cache buster. URL parameters, fragments, color picks, and scores are never sent. Local previews, offline launches, and downloaded HTML skip counting.

## Development

Requires Node.js 22.15+ or 24+ and Git.

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs 4173
```

## Author & License

I write under the pen name **TaiOne**, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Rights](docs/RIGHTS.md) · [Handoff](docs/HANDOFF.md)
