<div align="center">

<img src="docs/banner.png" alt="Motion UI Studio" width="720" />

# Motion UI Studio

**Design phone screens with 216 animated UI parts. Drag, drop, export.**

[**Open the live app**](https://exodusssss7.github.io/motion-ui-studio/) &nbsp;|&nbsp; [Report a bug](https://github.com/exodusssss7/motion-ui-studio/issues) &nbsp;|&nbsp; [Ideas](https://github.com/exodusssss7/motion-ui-studio/issues)

![License: MIT](https://img.shields.io/badge/license-MIT-e5663a)
![React](https://img.shields.io/badge/React-18-2a2118)
![TypeScript](https://img.shields.io/badge/TypeScript-5-2a2118)
![No backend](https://img.shields.io/badge/backend-none-7d9a68)

</div>

Motion UI Studio is a small browser tool for building mobile screens out of parts that already move: liquid-fill buttons, day/night switches, ring counters, blob tab bars, pricing cards, confetti. Drop them on a phone canvas, change text and colour, then take the result with you as clean HTML + CSS, JSON, or a prompt you can hand to an AI coding agent.

No sign-up. No install. No server. It runs entirely in your browser.

<p align="center">
  <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/drag-buttons.mp4"><img src="docs/clips/drag-buttons.jpg" alt="Drag a button onto the phone" width="760" /></a><br />
  <sub>Drag a button onto the phone. <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/drag-buttons.mp4">Download the MP4</a></sub>
</p>

<p align="center">
  <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/build-a-screen.mp4"><img src="docs/clips/build-a-screen.jpg" alt="Build a screen" width="760" /></a><br />
  <sub>Build a screen. <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/build-a-screen.mp4">Download the MP4</a></sub>
</p>

<p align="center">
  <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/preview-element.mp4"><img src="docs/clips/preview-element.jpg" alt="Preview an element" width="760" /></a><br />
  <sub>Preview an element. <a href="https://github.com/exodusssss7/motion-ui-studio/raw/main/docs/clips/preview-element.mp4">Download the MP4</a></sub>
</p>

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Motion UI Studio on desktop" width="760" />
</p>

## What you can do

- **Build a screen fast.** Tap a part to add it, or press and hold and drag it onto the phone. On a phone the page auto-scrolls while you drag, so you can pick a part far down the library and carry it up to the canvas.
- **Browse 216 designs in 14 categories.** Buttons, toggles, sliders, loaders, progress, cards, navigation, inputs, feedback, text and backdrops, charts, sheets and menus, paper-craft controls, and modern motion. Many parts open a set of variants.
- **Make them yours.** Edit text, resize with the corner handle or the size slider, tint with six colour themes, duplicate, undo and redo (up to 60 steps).
- **Line things up.** Centre guides and snapping to margins and neighbouring elements.
- **Try it live.** Switches flip, sliders slide, hold buttons really hold, copy buttons really copy. Preview the whole screen without editing chrome.
- **Pick a screen size.** Phone 19.5:9, phone 16:9, small phone, tablet 4:3.
- **Pin favourites.** Star any part to keep it in a Favourites category.
- **Export three ways.**
  - **HTML + CSS:** one self-contained file, no libraries.
  - **JSON:** positions, sizes, text and colours. Import it later to restore the layout.
  - **AI prompt:** layout, motion descriptions and full code, ready to paste to an agent.

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="Motion UI Studio on a phone" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshot-mobile-library.png" alt="Part library on a phone" width="260" />
</p>

## Run it locally

You need Node 18 or newer.

```bash
git clone https://github.com/exodusssss7/motion-ui-studio.git
cd motion-ui-studio
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

Build a production copy:

```bash
npm run build     # type-checks, then writes dist/
npm run preview   # serves dist/ locally
```

## Deploy your own copy

The site is plain static files, so any static host works. For GitHub Pages from a gh-pages branch:

```bash
npm run deploy
```

Then in your repo, open Settings, Pages, and pick the `gh-pages` branch. The build uses relative asset paths, so it works under any sub-path.

## How it is built

| Piece | Choice |
| --- | --- |
| UI | React 18 + TypeScript |
| Build | Vite |
| Parts | Hand-written HTML and CSS per part, no animation library |
| Saving | Your screen and favourites are stored in your browser's localStorage |

```
src/
  App.tsx        editor: canvas, drag and drop, selection, exports
  library.ts     collects every part into one list
  lib*.ts        the parts, grouped by theme (each has its own CSS)
  storage.tsx    localStorage hook and copy button
  style.css      editor styling
```

Every part is a small record: id, category, name, size, HTML and scoped CSS. Adding one is a few lines in a `lib*.ts` file.

## Saving and privacy

Your screen is saved only in the browser you use, on that device. Nothing is sent anywhere. Clearing site data removes it, so use **Export, JSON** to keep a backup copy.

## Known limits

- Tested with mouse and touch input in Chromium. Safari on iOS has had less testing, so please open an issue if something misbehaves there.
- Layouts do not sync between devices.

## Contributing

Bug reports and new part ideas are welcome. Open an issue, or send a pull request with a new part and a screenshot.

## Licence

[MIT](LICENSE). If Motion UI Studio is useful to you, a star helps other people find it.
