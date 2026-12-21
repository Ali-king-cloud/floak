# RetroOS — Complete Lesson

> Ek browser ke andar chalne wala fake desktop OS. Ye project React 19 + Vite par bana hai, aur ismein 7 mini-apps, custom window manager, themes, localStorage persistence aur mobile responsive layout hai.
>
> Ye lesson har layer ko seedha-seedha samjhati hai: project structure se shuru karke state management, window dragging, har app ke kaam, CSS/theming tak. Code ke actual lines ko seekhne ke liye file ke relevant section dekho.

---

## 0. 30-second summary

- **RetroOS** ek virtual desktop hai jo sirf browser ke andar chalta hai. Koi backend, database ya server nahi.
- Desktop par windows khulte hain (Files, Terminal, Notes, Paint, Calculator, Settings, Browser).
- Windows ko drag, resize, minimize, maximize/focus kar sakte ho. Ye sab custom code hai — koi third-party drag library nahi.
- Settings mein **Modern Dark Glass** aur **Classic Retro 95** themes, wallpapers, accent color, music widget toggle, boot replay, window reset aur data clear hain.
- State localStorage mein save hota hai: system settings (`retroos_system_v1`), window layout (`retroos_windows_v1`) aur notes (`retroos_notes_v1`). Refresh karne se baat bachi rehti hai.
- Mobile mein (<768px) desktop ke bajaye ek tabbed app shell chalta hai.
- Commands: `npm install`, `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`.

---

## 1. Project kya hai?

RetroOS ek "desktop in the browser" demo/project hai. Iska idea ye hai:

1. Browser window ko OS ka desktop samjho.
2. Top bar, taskbar, start menu, desktop icons aur floading windows wala complete UI banao.
3. Har "app" ek normal React component ho.
4. Window ka position/size/state alag rakhna (window manager), aur app ka andar ka data app ke andar.

Isse ek simple rule nikalti hai: **window manager sirf window ka box state rakhta hai** (x, y, width, height, open/minimized/maximized, zIndex). App ke andar ka data (notes text, paint canvas, terminal lines) app component ke paas rehta hai. Isse window move/resize karne se app ka data reset nahi hota.

### 1.1 Implemented features

| Feature | Kya karta hai | Kahan hai |
|---|---|---|
| Floating windows | Drag, resize, minimize, maximize, focus, close | `src/components/Window.jsx`, `src/hooks/useDraggable.js`, `src/hooks/useResizable.js`, `src/context/windowReducer.js` |
| Start menu | Pinned/all apps, search, power/reset/clear actions | `src/components/StartMenu.jsx` |
| Taskbar + dock | Pinned/open apps, active/minimized indicator, clock | `src/components/Taskbar.jsx` |
| Top bar | Brand, status icons, live date/time (hidden in Retro 95) | `src/components/TopBar.jsx` |
| Desktop icons | This PC / My Files / Recycle Bin se Files kholna | `src/components/DesktopIcon.jsx`, `src/data/apps.js` |
| My Files | Virtual folders, back/forward, search, preview, wallpaper set | `src/app/FilesApp.jsx`, `src/data/filesystem.js` |
| Terminal | Tabs, command history, Tab completion, matrix rain, easter eggs | `src/app/TerminalApp.jsx` |
| Notes | Multiple notes, checklist/text mode, add/delete/toggle items, autosave | `src/app/NotesApp.jsx` |
| Paint | Brush/eraser/line/rect/circle, colors, size, undo, clear, PNG export | `src/app/PaintApp.jsx` |
| Calculator | Basic 4-operation calculator + keyboard input | `src/app/CalculatorApp.jsx` |
| Browser | Offline `retroos://` pages: home/docs/projects, app launch cards | `src/app/BrowserApp.jsx` |
| Settings | Theme, wallpaper, accent, music widget, boot/windows/data actions | `src/app/SettingsApp.jsx`, `src/data/wallpapers.js` |
| Music widget | Fake music player UI with progress/shuffle/repeat/seek | `src/components/MusicWidget.jsx`, `src/data/filesystem.js` |
| Mobile shell | <768px par tabbed home/app view/drawer + bottom tab bar | `src/components/MobileShell.jsx` |
| Boot screen | Short fake boot sequence, click se skip | `src/components/BootScreen.jsx` |
| Persistence | Settings, windows, notes localStorage mein | contexts + NotesApp |

### 1.2 Kya nahi hai (scope aur limitations)

Ye ek frontend demo/MVP hai, isliye kuch cheezein intentionally simple hain:

- Koi real backend/auth/database nahi. Sab browser ke localStorage mein.
- Music widget ka UI/progress simulated hai; actual audio stream/playback code nahi hai.
- Paint mein layers, fill tool, selection, text tool, 8-corner resize nahi hai. Sirf bottom-right resize handle hai.
- Files app virtual data dikhata hai; real file read/write/download nahi. Preview text/description hai.
- Browser app external websites nahi kholta; sirf `retroos://home`, `retroos://docs`, `retroos://projects` pages hain.
- Koi test framework nahi hai. Verification lint + build + manual checklist se hota hai.
- `badgeColor` app metadata mein hai, current UI mein iska koi direct use nahi.

---

## 2. Setup aur commands

### 2.1 Requirements

- Node.js ka modern LTS version. Vite 8 ke liye Node 20.19+ ya 22.12+ recommended hai (Vite ke requirement ke hisaab se).
- npm (Node ke saath aata hai).
- Project ka root: `D:\Floak\retro-os` (ya jahan project clone/kiya hai).

### 2.2 Install aur run

```bash
cd retro-os
npm install
npm run dev
```

`npm run dev` Vite dev server shuru karta hai (usually `http://localhost:5173`). HMR ke saath — file save karke turant refresh dekho.

Production build:

```bash
npm run build
npm run preview
```

- `build` dist/ mein static production bundle banata hai.
- `preview` us build ko locally serve karta hai (dev server jaisa HMR nahi).

Lint:

```bash
npm run lint
```

Ye `oxlint` chalata hai. Is project mein ye pass hota hai, sirf 2 warnings aate hain (`react/only-export-components` in context files) — errors nahi.

Is project ka current build verify ho chuka hai: 45 modules transformed, JS ~293 kB raw (~89 kB gzip), CSS ~32 kB raw (~6.6 kB gzip), wallpaper ~1.5 MB.

### 2.3 Scripts (package.json)

| Script | Command | Kaam |
|---|---|---|
| `dev` | `vite` | Development server + HMR |
| `build` | `vite build` | Production build |
| `lint` | `oxlint` | Lint |
| `preview` | `vite preview` | Build preview |

---

## 3. Tech stack

| Tech | Version / use | Kyun |
|---|---|---|
| React | 19.3.1 | UI, components, hooks, context, useReducer |
| React DOM | 19.3.1 | `createRoot` se `#root` mein render |
| Vite | 8.4.x | Dev server, bundling, HMR, asset handling |
| @vitejs/plugin-react | 6.3.x | React Fast Refresh/JSX transform (Oxc-based) |
| Oxlint | 1.97.x | Fast JS/JSX linting |
| CSS | Vanilla CSS | Custom properties, glassmorphism, responsive layout |

Important points:

- **TypeScript nahi hai.** `@types/react` aur `@types/react-dom` dependencies mein hain, par `.ts`/`.tsx` files nahi hain aur `tsconfig` bhi nahi. Isliye ye JS/JSX project hai.
- **No CSS framework** (Tailwind/Bootstrap nahi). Styles `src/styles/themes.css` aur `src/styles/apps.css` mein hain.
- **No router** (React Router nahi). Browser app ka "routing" internally `url` state se hota hai, real URL nahi.
- **No Redux/Zustand.** Global state ke liye React Context + `useReducer` kaafi hai.
- **No UI library.** Sab buttons, icons, layouts custom hain. Icons `src/components/Icons.jsx` ke SVG components hain.

Ye choices MVP ke liye sahi hain: kam dependencies, fast dev loop, aur simple mental model. Bade project mein TypeScript/state library/router add kiya ja sakta hai, par current architecture unhe zaroori nahi maanta.

---

## 4. Project structure

```text
retro-os/
├── index.html                 # Vite entry HTML: #root + main.jsx
├── package.json               # deps + scripts
├── package-lock.json
├── vite.config.js             # Vite config (react plugin)
├── .oxlintrc.json             # Oxlint config (react plugin, rules-of-hooks)
├── README.md                  # Original Vite template README
├── public/
│   ├── favicon.svg
│   └── icons.svg              # Public SVG asset
├── src/
│   ├── main.jsx               # React root render + CSS imports
│   ├── App.jsx                # Desktop shell, providers, wallpaper, app routing
│   ├── index.css              # Reset, scrollbar, drag/resize cursor classes
│   ├── assets/
│   │   ├── wallpaper.png      # Default Golden Ring wallpaper (1.5 MB)
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── styles/
│   │   ├── themes.css         # Theme tokens, top bar, desktop, windows, taskbar, start menu, boot, mobile, Retro 95 overrides
│   │   └── apps.css           # Per-app layouts (Files, Terminal, Notes, Settings, Paint, Calculator, Browser)
│   ├── context/
│   │   ├── SystemContext.jsx      # System settings + UI state (start menu, boot, files folder, mobile app, etc.)
│   │   ├── WindowContext.jsx      # Window state + actions + persistence
│   │   └── windowReducer.js       # Pure window state transitions + initial layout
│   ├── data/
│   │   ├── apps.js            # APP_REGISTRY, DESKTOP_ICONS, getAppById
│   │   ├── filesystem.js      # FILE_SYSTEM, SIDEBAR_LOCATIONS, TRACKS
│   │   └── wallpapers.js      # WALLPAPERS, ACCENTS, getters + wallpaper.png import
│   ├── components/
│   │   ├── Window.jsx         # Window frame, titlebar, controls, resize handle
│   │   ├── DesktopIcon.jsx    # Single desktop icon (click select, double-click/Enter open)
│   │   ├── Taskbar.jsx        # Bottom taskbar + dock + clock
│   │   ├── StartMenu.jsx      # Start menu (Home/Apps/Settings/Power + search)
│   │   ├── TopBar.jsx         # Top status bar (hidden in Retro 95)
│   │   ├── BootScreen.jsx     # Boot overlay
│   │   ├── MobileShell.jsx    # Mobile tabbed shell
│   │   ├── MusicWidget.jsx    # Floating music player widget
│   │   └── Icons.jsx          # SVG icon components (SystemIcon, AppIcon, RetroLogo)
│   ├── app/
│   │   ├── FilesApp.jsx
│   │   ├── TerminalApp.jsx
│   │   ├── NotesApp.jsx
│   │   ├── SettingsApp.jsx
│   │   ├── PaintApp.jsx
│   │   ├── CalculatorApp.jsx
│   │   └── BrowserApp.jsx
│   └── hooks/
│       ├── useDraggable.js   # Window dragging via pointer events
│       ├── useResizable.js   # Bottom-right resize via pointer events
│       ├── useClock.js       # Live time/date (15s interval)
│       └── useMediaQuery.js  # Responsive breakpoint via useSyncExternalStore
└── dist/                      # Production output (build ke baad)
```

### 4.1 Folder ka quick meaning

- `src/context`: global state. System context = "desktop ki settings/UI", Window context = "windows ka state".
- `src/data`: static mock data — app list, virtual filesystem, tracks, wallpapers/accent palettes. Yahan database ka role hai.
- `src/components`: chrome (desktop ke pieces) — windows, taskbar, start menu, boot, mobile shell, music widget.
- `src/app`: actual mini-apps. Inmein app-specific state hai.
- `src/hooks`: reusable behavior — drag/resize (window-level), clock, media query.
- `src/styles`: shell/themes vs app layouts. `themes.css` desktop chrome aur theme tokens, `apps.css` app interiors.

### 4.2 `main.jsx` ka order matter karta hai

`main.jsx` in order mein CSS import karta hai:

```jsx
import "./index.css";
import "./styles/themes.css";
import "./styles/apps.css";
import App from "./App.jsx";
```

- `index.css`: reset, base fonts, custom scrollbar, drag/resize cursor classes.
- `themes.css`: `.retro-os-root`, theme tokens, shell components, Retro 95 overrides.
- `apps.css`: app-specific styles. Ye last mein hai, taaki app ke styles shell overrides ke saath clash karein to app ke rules dominate ho sakein (specificity ke hisaab se).

`StrictMode` dev mein effects ko double chalata hai (mount/unmount/mount). Is project ke timers/effects cleanup ke saath likhe hain, isliye ye problematic nahi hai.
---

## 5. Entry point aur boot sequence

### 5.1 `index.html`

Ye Vite ka HTML entry hai:

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

- `#root` React ka mounting point hai.
- `type="module"` se ES module load hota hai, isliye `main.jsx` mein `import` kaam karta hai.
- Title: `RetroOS — Desktop in the Browser`.
- Favicon `public/favicon.svg`, viewport meta responsive hai (mobile ke liye zaroori).

### 5.2 `main.jsx`

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/themes.css";
import "./styles/apps.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- `createRoot(...)` se React root banate hain.
- `<StrictMode>` development mein render/effects ko extra check karne ke liye double chalata hai. Production mein ye extra behavior nahi hai.
- CSS import order: base → themes → apps. Isse shell styles pehle, app styles baad mein aate hain.

### 5.3 Boot screen

`BootScreen.jsx` ka flow:

1. `SystemContext` mein `isBooting` default `true` hai (`useState(true)`).
2. `App` hamesha `<BootScreen />` render karta hai; jab `isBooting` true ho tab overlay dikhta hai.
3. `BootOverlay` ke andar do timers hain:
   - 1100ms baad `fading` true → CSS `opacity: 0` (fade).
   - 1480ms baad `onDone` → `setIsBooting(false)` → overlay remove.
4. Overlay par click karne par turant `onDone` chalta hai — user ko wait nahi karna padta ("Click anywhere to skip").
5. Timers cleanup hote hain (`useEffect` return function), isliye unmount hone par stale callback nahi chalta.
6. Settings app aur Start Menu ka Power panel se "Replay Boot Screen" se `isBooting` dobara `true` hota hai.

Ye boot sequence functionally zaroori nahi; ye desktop ka first impression/feel ke liye hai. Iska state global hai isliye replay poore desktop par lagta hai.

---

## 6. App shell: desktop ka chrome

`src/App.jsx` poore desktop ka orchestrator hai. Do layers hain:

- `App` — providers: `SystemProvider` andar, `WindowProvider` andar, phir `RetroOSDesktop`.
- `RetroOSDesktop` — actual desktop: wallpaper, top bar, workspace, icons, windows, start menu, taskbar (ya mobile shell).

### 6.1 Providers ka order

```jsx
<SystemProvider>
  <WindowProvider>
    <RetroOSDesktop />
  </WindowProvider>
</SystemProvider>
```

- `SystemProvider` pehle: settings/theme/wallpaper/UI state.
- `WindowProvider` baad: window state. `WindowProvider` ko `SystemProvider` ke andar isliye rakha hai ki agar future mein window actions system settings depend karein to order sahi rahe. Current code mein providers cross-depend nahi karte.
- Dono contexts ka provider hierarchy React tree ke hisaab se hai; component jo `useSystem`/`useWindows` use karta hai woh apne provider ke andar hona chahiye.

### 6.2 RetroOSDesktop ka kaam

```jsx
const isMobile = useMediaQuery("(max-width: 767px)");
const wp = getWallpaperById(wallpaper);
const acc = getAccentById(accent);
```

- `useMediaQuery` `<768px` par `true` return karta hai. Desktop UI ke liye breakpoint `max-width: 767px` hai.
- Wallpaper getter default pehle wallpaper par fall back karta hai (`golden-ring`).
- Accent getter default `amber` par fall back karta hai.

Root element:

```jsx
<div
  className={`retro-os-root theme-${theme}`}
  style={{ ...wallpaperStyle, ...cssVars }}
  onClick={() => { setIsStartMenuOpen(false); setSelectedDesktopIcon(null); }}
>
```

- Class `theme-dark-glass` ya `theme-retro95` CSS ke through lagti hai.
- Inline style mein wallpaper ka background image/gradient/color aur `--os-accent` / `--os-accent-soft` CSS variables aate hain.
- Retro 95 mein accent navy (`#000080`) use hota hai, selected accent ki jagah.
- Root par click start menu band kar deta hai aur desktop icon selection clear karta hai. Isliye start menu/taskbar/window ke andar click `stopPropagation` se root click ko rokte hain.

Wallpaper style logic:

- `type: "image"` → `backgroundImage: url(...)`, cover/center.
- `type: "gradient"` ya `"solid"` → inline `background`.

Isse wallpaper data CSS mein hardcode nahi, data-driven hai: `wallpapers.js` mein add karke settings se select kar sakte ho.

### 6.3 Desktop layout (non-mobile)

```text
<div class="retro-os-root theme-...">
  <div class="wallpaper-vignette" />        (non-retro95 only)
  <TopBar />
  <main class="desktop-workspace">
    <div class="desktop-icons-col"> ... DesktopIcon ... </div>
    <MusicWidget />
    ... open windows ...
    <StartMenu />
  </main>
  <Taskbar />
  <BootScreen />
</div>
```

- `TopBar` 36px height ka top status bar hai. Retro 95 mein component khud `return null` karta hai.
- `desktop-workspace` wallpaper ke upar content area hai; desktop icons left column mein hain.
- `MusicWidget` desktop mein floating hai; mobile shell mein nahi render hota.
- Windows `APP_REGISTRY` ke through map hote hain, lekin sirf `win.isOpen` true ho tab render hote hain. `Window` component aur bhi `isMinimized` par `null` return karta hai.
- `StartMenu` aur `Taskbar` desktop mein hamesha mounted hain (StartMenu andar internally `if (!isStartMenuOpen) return null`).
- `BootScreen` root ke andar hamesha hai, lekin `isBooting` false par nada. Hm! Ye `retro-os-root` ke andar hai, desktop branch ke bahar — isliye mobile pe bhi boot dikhta hai.

Desktop icons:

```jsx
{DESKTOP_ICONS.map((icon) => (
  <DesktopIcon
    key={icon.id}
    icon={icon.icon}
    label={icon.label}
    selected={selectedDesktopIcon === icon.id}
    onSelect={() => setSelectedDesktopIcon(icon.id)}
    onOpen={() => {
      if (icon.folder) setFilesTargetFolder(icon.folder);
      openWindow(icon.appId);
    }}
  />
))}
```

- `DESKTOP_ICONS` mein 3 icons: This PC, My Files, Recycle Bin — sab `appId: "files"` ke saath.
- `folder` value Files app ko batata hai ki kis folder mein kholna hai (This PC / Home / Recycle Bin).
- Single click: selection. Double click (ya Enter/Space): open.
- `DesktopIcon` button hai, isliye keyboard accessible hai; Enter/Space par `onOpen` call hota hai.

### 6.4 Top bar

`TopBar.jsx`:

- `useClock` se `time` aur `date`.
- `theme === "retro95"` par `null`.
- Brand button click par start menu toggle (andar `stopPropagation`).
- Right side: wifi/volume/battery icons (static) + date/time.
- Clock 15 second interval se update hota hai (`useClock.js`), seconds dikhta nahi. Isliye 15s mein refresh hota hai, har second nahi.

### 6.5 Taskbar

`Taskbar.jsx`:

- Dock apps: `APP_REGISTRY.filter(app => app.pinnedDock || state.windows[app.id]?.isOpen)`.
- Yaani pinned apps hamesha dikhte hain; koi bhi open (unpinned bhi) dock mein add hota hai. Band unpinned app dock se hat jata hai.
- `toggleDockWindow(app.id)` call hota hai: band → open, minimized → restore, topmost → minimize, koi doosri → focus.
- Active indicator: app open, not minimized, aur `zIndex === topZIndex`. Minimized par alag `is-minimized` indicator.
- Retro 95 mein brand dock item nahi, start trigger ka label "Start", aur dock items ke saath labels hote hain.
- Right side: static wifi/volume/battery icons + time/date.
- Footer par click start menu se rokta hai (`stopPropagation`).

### 6.6 Start menu

`StartMenu.jsx`:

- Band hone par `return null` (conditional render).
- Tabs: **Home**, **Apps**, **Settings** (launch), **Power**.
- Home: pinned start apps (dashboard ke pinned ones) + "See all".
- Apps: saare apps.
- Search: app title/description par filter; search kuch dikhane par Home/Apps view replace ho jata hai; Power tab par search type karne par Apps tab pe jaata hai.
- Launch: `openWindow(id)`, start menu band, query clear.
- Power panel: "Restart RetroOS Boot" (`replayBoot`), "Reset Window Positions" (`resetWindows` + close menu), "Clear Saved Data & Reload" (`clearAllSavedData`).
- Header: user name "Ali Ibrahim", greeting "Good afternoon!", power button (replay boot).
- Search clear button jab query ho.

Pinned logic `apps.js` mein `pinnedStart` se aati hai. Settings/Notes/Terminal/Paint/Calculator/Browser/Files ka flags different hain (neeche `apps.js` table dekho).

### 6.7 DesktopIcon interaction

`DesktopIcon.jsx`:

- `<button>` with `onClick` → `onSelect` (selection).
- `onDoubleClick` → `onOpen`.
- `onKeyDown`: Enter/Space → `onOpen` (preventDefault).
- Single click se open nahi hota; double click/Enter se hota hai.
- Root click selection band karta hai; icon ke andar click `stopPropagation` karta hai.

### 6.8 Mobile shell

`MobileShell.jsx` desktop ke bajaye `<768px` par render hota hai. Ismein:

- Header: brand/logo + current app title (ya "RetroOS"), right mein clock.
- Home view: hero time/date + saare apps ke cards (`APP_REGISTRY.map`).
- App view: `renderApp(currentApp.id)` — yani `App.jsx` ka `renderAppContent` function.
- Bottom tab bar: Home + `showOnMobileBar` wale apps ki pehli 3 + **More** drawer.
- `More` drawer: saare apps ke cards; click se app khulta hai aur drawer band.
- State: `activeMobileApp` global (`SystemContext`) mein; drawer ka local state.
- Mobile mein top bar, taskbar, desktop icons, start menu aur music widget nahi hote. Sirf mobile shell + boot screen.

`showOnMobileBar` ke hisaab se Files/Notes/Terminal true hain, Calculator/Paint/Browser false. Isliye tab bar mein inhe seedhe nahi aate, More drawer mein aate hain.

### 6.9 End-to-end: desktop icon se app tak

1. `DesktopIcon` par double click → `onOpen`.
2. `if (icon.folder) setFilesTargetFolder(icon.folder)` — Files app ko current folder bataya jaata hai.
3. `openWindow("files")` → WindowContext dispatch `OPEN_WINDOW`.
4. Reducer window ko `isOpen: true`, `isMinimized: false`, naya zIndex deta hai.
5. `App.jsx` ka map render karta hai; `Window` mount hota hai aur `FilesApp` render hota hai.
6. `FilesApp` `filesTargetFolder` padhta hai (`currentFolder`) aur us folder ki entries dikhati hai.
7. Root/start menu ka state alag hai; window ka data `WindowContext` mein.

---

## 7. State architecture (sabse important part)

Project mein do major state systems hain:

1. **System state** — theme, wallpaper, accent, music widget, sound, boot/start menu/files folder/mobile app.
2. **Window state** — har window ka position/size/flags/zIndex.

Aur chhoti state app ke andar: terminal tabs/lines, notes list, paint tool/canvas, calculator numbers, browser URL, files search/back stacks.

Do contexts isse organize karte hain. App-specific state app components ke andar rehta hai. Isse separation clear rehti hai: "desktop ka kya hoga" vs "app ke andar kya likha hai".

### 7.1 SystemContext

File: `src/context/SystemContext.jsx`

Default settings:

```js
const DEFAULT_SYSTEM = {
  theme: "dark-glass",      // "dark-glass" | "retro95"
  wallpaper: "golden-ring",
  accent: "amber",
  showMusicWidget: true,
  soundEnabled: false,
};
```

State:

- `settings` (theme/wallpaper/accent/showMusicWidget/soundEnabled)
- `isStartMenuOpen`
- `isBooting`
- `filesTargetFolder` (default `"Home"`)
- `selectedDesktopIcon`
- `activeMobileApp` (default `"home"`)

Persist:

```js
const STORAGE_KEY = "retroos_system_v1";

function loadSystem() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SYSTEM;
    return { ...DEFAULT_SYSTEM, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SYSTEM;
  }
}
```

- `useState(loadSystem)` lazy initializer se first render par localStorage padhta hai.
- Effect `settings` badle par `localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))`.
- `try/catch` isliye agar storage blocked/full ho to app crash na ho.
- Merge `{ ...DEFAULT_SYSTEM, ...saved }` isliye purana data mein koi nayi field missing ho to default rahegi.

Actions/setters:

- `setTheme(theme)` — theme set karta hai; agar `retro95` chuna to wallpaper `retro-teal` kar deta hai; agar dark-glass mein laut kar current wallpaper `retro-teal` hai to `golden-ring` kar deta hai. Isliye theme switch ke saath wallpaper compatibility maintain hoti hai.
- `setWallpaper(id)`, `setAccent(id)`, `setShowMusicWidget(bool)`.
- `toggleSound()` — `soundEnabled` flip karta hai (current UI mein sound playback isse connected nahi; setting exist karti hai).
- `replayBoot()` — start menu band + `isBooting = true`.
- `clearAllSavedData()` — teen keys remove karta hai (`retroos_windows_v1`, `retroos_system_v1`, `retroos_notes_v1`) aur `window.location.reload()`.
- UI setters: `setIsStartMenuOpen`, `setIsBooting`, `setFilesTargetFolder`, `setSelectedDesktopIcon`, `setActiveMobileApp`.

`useSystem()` hook context check karta hai: provider ke bahar use karo to error dega (`"useSystem must be used inside SystemProvider"`).

System context ka value settings + actions + UI state ka object hai. Ismein functions `useCallback` se memoized hain taaki unnecessary rerenders thoda kam hon (dependencies ke saath).

### 7.2 WindowContext

File: `src/context/WindowContext.jsx`

- `useReducer(windowReducer, undefined, loadInitialWindows)` — lazy init se initial state banta hai.
- `loadInitialWindows()`:
  - current `window.innerWidth/innerHeight` leta hai.
  - `createInitialWindowState(vw, vh)` se defaults banta hai.
  - localStorage se `retroos_windows_v1` padhta hai.
  - agar data valid nahi (`!parsed.windows`) to defaults.
  - har known window id ke liye: saved mila to defaults ke saath merge, warna default.
  - `x/y` clamp karta hai (screen ke bahar zyada nahi), `width/height` min/max ke beach, `zIndex` number maanta hai.
  - `topZIndex` saved windows ke max zIndex se update karta hai.
  - `try/catch` → corrupted data par defaults.
- Effect: `state` badle par localStorage mein save karta hai. Isliye drag/resize/maximize har action par persist hota hai (thoda frequent writes, par MVP ke liye theek).
- Actions API: `openWindow`, `closeWindow`, `minimizeWindow`, `toggleMaximize`, `focusWindow`, `toggleDockWindow`, `moveWindow`, `resizeWindow`, `resetWindows`.
- `resetWindows` current viewport size ke saath `RESET_WINDOWS` dispatch karta hai.
- `useWindows()` hook provider check karta hai.

### 7.3 windowReducer (pure logic)

File: `src/context/windowReducer.js`

State shape:

```js
{
  topZIndex: number,
  windows: {
    files: { id, title, isOpen, isMinimized, isMaximized, x, y, width, height, minWidth, minHeight, zIndex },
    terminal: { ... },
    notes: { ... },
    settings: { ... },
    paint: { ... },
    calculator: { ... },
    browser: { ... }
  }
}
```

Initial windows (`createInitialWindowState`):

- `files`, `terminal`, `notes` open hain; settings/paint/calculator/browser closed.
- Position/size viewport ke hisaab se calculate hote hain (files left up, terminal center-ish bottom, notes right bottom; chhoti screen par positions adjust hote hain).
- `topZIndex` start mein 3: terminal 3, notes 2, files 1.
- Har window ki `minWidth/minHeight` define hai (jaise files 380×260, terminal 360×240, notes 300×240, settings 380×320, paint 380×300, calculator 260×370, browser 380×300).

Actions:

| Action | Kya karta hai |
|---|---|
| `RESET_WINDOWS` | Naye viewport size ke saath `createInitialWindowState` se poori state reset |
| `OPEN_WINDOW` | `isOpen: true`, `isMinimized: false`, naya top zIndex; position/size same rehta hai |
| `CLOSE_WINDOW` | `isOpen: false`, minimized/maximized false; box/position same rehta hai |
| `MINIMIZE_WINDOW` | Sirf `isMinimized: true` |
| `TOGGLE_WINDOW_FROM_DOCK` | Closed → open; minimized → restore + top; topmost → minimize; koi doosri → focus/top |
| `TOGGLE_MAXIMIZE` | `isMaximized` flip, minimized false, top zIndex |
| `FOCUS_WINDOW` | Agar already top aur non-minimized to kuch nahi; warna top zIndex par le jaata hai |
| `MOVE_WINDOW` | `x`, `y` update (clamping hook ke paas, reducer generic) |
| `RESIZE_WINDOW` | `width/height` update, `minWidth/minHeight` se neeche nahi jaata (fallback 280/200) |

zIndex logic:

- `topZIndex` sabse upar wale window ka zIndex hai.
- Naya focus/close-to-front ke liye `topZIndex + 1` use hota hai (kuch cases mein `getNextZ()` window ke current zIndex ke hisaab se).
- `FOCUS_WINDOW` agar window already top hai aur minimized nahi hai to same state return karta hai (no-op).
- `isFocused` UI class `win.zIndex === state.topZIndex && !win.isMinimized` se nikalti hai.

Reducer pure hai: state ko mutate nahi karta, naya object return karta hai. Isse React predictable rerender aur testing easy rehti hai. Actions ke liye `action.id` window id hota hai; agar id invalid hai to reducer same state return karta hai.

Important nuance: `OPEN_WINDOW` position/size reset nahi karta. Isliye window band karke dobara kholo to purana box wapas aata hai (agar persist se aaya) ya initial box (persist na ho). Maximize/restore ke baad bhi original box restore hota hai kyunki `isMaximized` flip hota hai aur size same rehta hai.

### 7.4 Persistence summary

| Key | Kya save hota hai | Kahan |
|---|---|---|
| `retroos_system_v1` | theme, wallpaper, accent, showMusicWidget, soundEnabled | SystemContext |
| `retroos_windows_v1` | poora window state (positions, sizes, flags, zIndex, topZIndex) | WindowContext |
| `retroos_notes_v1` | notes array (titles, checklist items, body, timestamps) | NotesApp |

- Settings/windows load hote hain first render par; notes bhi `useState(loadNotes)` se.
- Windows load karte waqt screen size se clamp/merge hote hain, isliye window screen ke bahar nahi rehte (normal resize ke baad bhi safe).
- `clearAllSavedData` teen keys hata deta hai aur reload karta hai; notes bhi reset ho jayenge.
- Storage per origin (scheme+host+port) hai. `localhost:5173` aur production ka alag storage hai. Incognito mein close hone ke baad save vanish ho sakta hai.
- JSON parse/put `try/catch` ke saath; corrupt data par defaults/ignore.

### 7.5 Kaun sa state kahan rehta hai (cheat sheet)

| Cheez | State kahan | Kyu |
|---|---|---|
| Theme/wallpaper/accent/music toggle | SystemContext | Poore desktop par chahiye |
| Boot/start menu/files folder/desktop selection/mobile app | SystemContext | Multiple components ko chahiye |
| Window positions/sizes/flags/zIndex | WindowContext + reducer | Sirf window manager ke liye, apps ko nahi |
| Terminal tabs/lines/history | TerminalApp ke andar | Sirf terminal ke liye |
| Notes list/active note | NotesApp ke andar (localStorage sync) | Sirf notes ke liye |
| Paint tool/color/size/undo stack | PaintApp ke andar (refs) | Sirf paint ke liye |
| Calculator numbers/operation | CalculatorApp ke andar | Sirf calculator ke liye |
| Browser URL/bookmarks/drafts | BrowserApp ke andar | Sirf browser ke liye |
| Files folder/back/forward/search/preview | FilesApp ke andar, folder global SystemContext mein | Folder desktop icons se share karna hai |

Window manager ko app ka internal state nahi pata hona chahiye. Isliye `Window` ko children ke andar ka data handle nahi karta; sirf box/focus/controls handle karta hai.
---

## 8. Window manager aur drag/resize hooks

Window manager ka core idea simple hai: **poora desktop ek z-order stack hai**, aur har window ka apna box (position/size/flags) hai. App ka content alag state mein hota hai. Window drag karne par sirf box badlega, content ka internal state disturb nahi hoga.

### 8.1 `Window.jsx` ka role

`Window` ek reusable "window chrome" hai. Props:

- `win` — window state object (id, title, x/y/width/height, min/min, flags, zIndex).
- `icon` — AppIcon ka name (files/notes/terminal/etc.).
- `isFocused` — highlighted border/active look.
- `children` — actual app component ka content.

Kaam:

1. `useWindows()` se actions lo: close, minimize, toggleMaximize, focus, move, resize.
2. `useSystem()` se theme lo (retro95 mein top bar nahi hai, isliye maximize/drag bounds badalte hain).
3. `if (!win.isOpen || win.isMinimized) return null` — band ya minimized window DOM mein hi nahi hota (unmount). Isliye `Window` ko remount hota hai jab dobara khola; content state ke andar rehta hai jab tak unmount na hoote. (Note: jab app band hota hai to unmount hota hai; isliye app ke andar ki state local ho to band/darwaza ke baad vanish ho sakti hai. Window state safe rehta hai.)
4. Style:
   - Normal: `left: win.x`, `top: win.y`, `width`, `height`.
   - Maximized: `top` 36px (dark/glass) ya 0 (retro95), `left: 0`, `width: 100%`, `height: calc(100% - 94px)` ya `calc(100% - 48px)`. Isliye maximized window taskbar/top bar ka space chhaanta hai.
5. Drag/titlebar:
   - `.window-titlebar` par `useDraggable` handlers.
   - Titlebar par double click → `toggleMaximize`.
   - Minimize/maximize/close buttons par `stopPropagation` aur `pointerdown` stop, taaki drag/focus interfere na kare.
6. Window root par `onPointerDown={handleFocus}` aur `onClick` stopPropagation. Isliye click par window focus/front aati hai, aur desktop/start menu ka click event nahi pehchanta.
7. Resize handle: `.window-resize-handle` sirf non-maximized par render hota hai, bottom-right corner par. `useResizable`.
8. `aria-label={win.title}` accessibility ke liye; controls par `aria-label` minimize/restore/maximize/close.

### 8.2 `useDraggable`

Hook ka signature:

```js
useDraggable({
  x, y,
  disabled = false,
  topBound = 32,
  bottomBound = 62,
  onMove,
  onFocus,
})
```

Flow:

1. `pointerdown` par: sirf left button (`e.button === 0`), phir `onFocus()` (window front aane ke liye).
2. `disabled` ho (maximized) to drag nahi hota, par focus hota hai.
3. `e.preventDefault()` se text selection/click default rok deta hai.
4. `dragRef` mein start pointer aur window ki original `(x, y)` save hoti hai.
5. `document.body.classList.add("is-dragging-window")` — CSS cursor/behaviour ke liye.
6. `pointermove`, `pointerup`, `pointercancel` ko **window** par listen karte hain (titlebar par nahi). Isliye fast movement ya titlebar se bahar nikalne par bhi drag continue hota hai. Ye hook ka "golden rule" hai.
7. Naya position:

```text
dx = clientX - startX
dy = clientY - startY
nextX = clamp(originX + dx, -180, innerWidth - 110)
nextY = clamp(originY + dy, topBound, innerHeight - bottomBound - 40)
onMove(round(nextX), round(nextY))
```

- `maxX = max(40, innerWidth - 110)`: window ka 110px bacha hua hissa screen ke andar rehta hai.
- `nextX` min `-180` allows part of window ko left se bahar karne deta hai, lekin poora bahar nahi.
- `nextY` min `topBound` (34 ya 0 retro95), max `innerHeight - bottomBound - 40` (taskbar/overlay ke liye space).
8. `pointerup`/`pointercancel` par listeners remove, `dragRef` null, body class remove. Cleanup `useEffect` bhi deta hai.
9. `onMove` lazily context dispatch karta hai (`moveWindow`), isliye pointer har event par rerender hoti hai; ye acceptable hai windows ke liye. Performance ke liye throttle nahi laga, kyunki drag events aur small state kaam chalate hain.

### 8.3 `useResizable`

- Signature: `width`, `height`, `minWidth`, `minHeight`, `disabled`, `onResize`, `onFocus`.
- `pointerdown` par: left button, disabled nahi, `e.stopPropagation()` + `preventDefault()` (resize handle pe click drag na ho), `onFocus`.
- Origin width/height save, `is-resizing-window` class.
- `pointermove`: `dw/dh`, clamp:

```text
nextW = clamp(originW + dw, minWidth, max(innerWidth - 24, minWidth))
nextH = clamp(originH + dh, minHeight, max(innerHeight - 96, minHeight))
```

- `minWidth/minHeight` reducer mein bhi double check hote hain (`Math.max(action.width, win.minWidth || 280)`).
- `pointerup`/`pointercancel` cleanup. `pointercancel` important hai: browser drag/tab switch cancel ho jaye to listeners na rehne.
- Sirf bottom-right corner handle hai. Isliye Project files mein "8-corner resize draft" Recycle Bin mein hai — MVP decision hai, bug nahi.

### 8.4 `useClock`

- `useState(() => new Date)` se initial time.
- `setInterval(..., 15000)` — 15 second마다 `new Date()`. Isliye seconds live nahi; top bar/time widget mein seconds nahi dikhte.
- Cleanup `clearInterval`.
- `toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })` → jaise `8:45 PM`.
- `toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })` → jaise `Mon, Dec 21`.
- `now` bhi return karta hai (kisi app ke liye future use ke liye).
- Important: interval client-side hai; tab background par bhi chal sakta hai (browser throttling ke hisaab se). Time correct rehta hai kyunki har tick `new Date()` leta hai, `setTimeout` accumulation nahi.

### 8.5 `useMediaQuery`

- `useSyncExternalStore` use karta hai:
  - `subscribe` → `window.matchMedia(query).addEventListener("change", callback)` + cleanup.
  - `getSnapshot` → `window.matchMedia(query).matches`.
  - `getServerSnapshot` → `false` (SSR/offline safety; is app mein browser-only hai).
- Isse media query ka state React ke external store pattern se update hota hai, effect ke `setState` se zyada predictable.
- `App.jsx` `<768px` ke liye `useMediaQuery("(max-width: 767px)")` use karta hai. Mobile shell vs desktop branch.
- `matchMedia` har render mein naya object banata hai, par `getSnapshot` boolean return karta hai; `useSyncExternalStore` shallow-ish compare ke liye boolean kaam karta hai.

### 8.6 Window manager ki rules (summary)

- Har window ka zIndex alag; `topZIndex` global counter.
- Focus/close-to-front: `topZIndex + 1` (ya `getNextZ` jab window already top hai to wahi).
- Minimized window `isMinimized: true` aur DOM se hata; dock se restore.
- Closed window `isOpen: false` aur unmount; config box state rehta hai (x/y/w/h) — phir dobara kholne par wahi box (persist load hote waqt).
- Maximize `isMaximized: true`; restore par original box bachta hai (reducer size na badalta).
- Drag/resize zIndex nahi badalte (par pointerdown focus se window front aa jati hai).
- Window width/height reducer mein min se neeche nahi; hooks bhi max clamp karte hain. Dono layers defensive hain.
- Invalid action id: reducer same state return karta hai (no crash).
- `resetWindows` current viewport se initial layout banata hai (Settings/Start Menu Power se).

---

## 9. Data layer: apps, filesystem, wallpapers

Components ko logic nahi, data dena better rehta hai. Is project mein data modules `src/data/` mein hain: `apps.js`, `filesystem.js`, `wallpapers.js`. Ye static/hardcoded hain (backend nahi); isliye app offline chalti hai.

### 9.1 `apps.js` — APP_REGISTRY

`APP_REGISTRY` ek array hai, 7 apps:

| id | title | short | pinnedStart | pinnedDock | mobileBar | badgeColor |
|---|---|---|---:|---:|---:|---|
| files | My Files | Files | false | true | true | `#eab36b` |
| notes | Notes | Notes | true | true | true | `#f3c74d` |
| terminal | Terminal | Terminal | true | true | true | `#4ade80` |
| calculator | Calculator | Calc | true | false | false | `#a8b2be` |
| paint | Paint | Paint | true | true | false | `#f09c8a` |
| settings | Settings | Settings | true | true | true | `#9aa3b2` |
| browser | Browser | Browser | true | false | false | `#5ea3f2` |

Har entry ke fields:

- `id` — stable key, reducer/desktop/registry mein isi se use hota hai.
- `title` / `shortTitle` — full title aur compact title (mobile/taskbar ke liye).
- `description` — start menu search/description ke liye.
- `icon` — AppIcon component ka name (`files`, `notes`, `terminal`, `calculator`, `paint`, `settings`, `browser`).
- `pinnedStart` — Start menu home/launch list mein pin.
- `pinnedDock` — taskbar dock mein always visible.
- `showOnMobileBar` — mobile bottom tab bar mein tab.
- `badgeColor` — future/UI badge ke liye color. **Current UI mein ye use nahi hota**; isliye dead data hai (lint/behaviour par aapru nahi). Isse apps mein status badge add karna ho to `badgeColor` kaam aayega.

`DESKTOP_ICONS`:

```js
[
  { id: "this-pc", label: "This PC", icon: "pc", appId: "files", folder: "This PC" },
  { id: "my-files", label: "My Files", icon: "files", appId: "files", folder: "Home" },
  { id: "recycle-bin", label: "Recycle Bin", icon: "trash", appId: "files", folder: "Recycle Bin" },
]
```

Teeno desktop par Files app kholte hain, bas starting folder alag. `DesktopIcon` par `folder` hai to Files app ko `setFilesTargetFolder(folder)` bhi karte hain, isliye double click se sahi folder khulta hai.

`getAppById(id)` registry se lookup karta hai; missing par `undefined`. Isliye render se pehle app ka existence check karna safe rehta hai. (Current `renderAppContent` registry se content render karta hai; unknown id ke liye null/fallback ka behaviour dekhna ho to app code check kare.)

### 9.2 `filesystem.js` — FILE_SYSTEM

Ye ek plain object hai: **folder name → entries array**. Har entry ka shape:

- `id` — unique key (within folder; navigation key ke liye).
- `name` — display name.
- `type` — `"folder" | "file" | "app"`.
- `icon` — icon name.
- `target` — folder type ke liye kahan jaana hai.
- `appId` — app type ke liye kaunsa app kholen.
- `meta` — size/date/count jaisa text (UI mein right column).
- `preview` — file preview text/content.
- `action` — optional `{ label, wallpaper }`; Pictures ke wallpaper files par "Set Wallpaper" action ke liye.

Folders:

- `Home`: Documents, Pictures, Music, Projects (4 items).
- `Desktop`: This PC, My Files (shortcut to Home), Quick Notes.note (app → notes), Retro Shell.sh (app → terminal).
- `Documents`: roadmap, architecture, demo script, terminal commands (4 files, previews with content).
- `Downloads`: icon pack zip, theme JSON (2 files).
- `Pictures`: 3 wallpaper images, har par `action.setWallpaper`.
- `Music`: 3 mp3 entries (UI only; koi real audio file nahi).
- `Projects`: RetroOS (browser), RetroShell CLI (terminal), Pixel Canvas (paint), Cloudless Notes (notes) — 4 app shortcuts.
- `This PC`: System (C:), Floak Drive (D:) → Home, Display Settings (app → settings).
- `Recycle Bin`: 2 deleted drafts (UI only).

`SIDEBAR_LOCATIONS` 8 locations: Home, Desktop, Documents, Downloads, Pictures, Music, This PC, Recycle Bin. `FilesApp` sidebar isi se render karta hai; `currentFolder` har location ke valid hona chahiye. `Recycle Bin` aur `This PC` bhi normal folder jaisa hai.

Navigation rules:

- Folder entry click → `openFolder(target)`.
- App entry click → `openWindow(appId)`.
- File entry click → preview panel (ya details). Preview text hota hai, actual file open nahi hota.
- Wallpaper file par action → `setWallpaper(wallpaper)`.
- Files app ka back/forward stack `currentStack`/`targetStack` ke saath manage hota hai; duplicate folder clicks par stack logic sensible rehti hai.

Is data se desktop icons, sidebar, files grid, projects shortcuts sab derive hote hain. Ye "mock OS" ka data layer hai: actual disk/network nahi.

### 9.3 `filesystem.js` — TRACKS

`TRACKS` 3 tracks hain:

- `dream-bigger` — "Dream Bigger" by Synthwave, 236s, freq `[110, 164.81, 220, 261.63]`, art gradient.
- `midnight-horizon` — "Midnight Horizon" by Lo-Fi Retro, 252s, freq `[98, 146.83, 196, 246.94]`.
- `amber-dunes` — "Amber Dunes" by Chillwave, 208s, freq `[130.81, 164.81, 196, 246.94]`.

`freq` MIDI-ish/audio-frequency values hain (Hz range) jo future audio graph ya visual oscillator ke liye useful hain. `art` gradient string hai MusicWidget/cover ke liye. `duration` seconds. MusicWidget isi data se now-playing/controls bana sakta hai; current playback progress simulated hai (real audio/Web Audio nahi). Isliye track pause/play UI dikhti hai, par sound nahi aata.

### 9.4 `wallpapers.js` — WALLPAPERS aur ACCENTS

`WALLPAPERS` 5 entries:

| id | name | type | source/background |
|---|---|---|---|
| golden-ring | Golden Ring | `image` | `src/assets/wallpaper.png` import |
| obsidian-aurora | Obsidian Aurora | `gradient` | multi-radial + linear background |
| cyber-dusk | Cyber Dusk | `gradient` | coral/violet radial background |
| deep-ocean | Deep Ocean | `gradient` | teal/blue radial background |
| retro-teal | Classic 95 Teal | `solid` | `#008080` |

- `golden-ring` ke liye `preview` CSS gradient string hai (thumbnail/fallback), actual `src` imported image hai.
- Gradient/solid entries mein `background` full CSS value hai; image entry mein `src` hai.
- `getWallpaperById(id)` `WALLPAPERS.find` karta hai, missing par first wallpaper (`golden-ring`) fallback.
- `ACCENTS` 4 entries: amber (`#e5a96c`), emerald (`#5cd68d`), sky (`#70b8ff`), violet (`#b794f6`). Har mein `color` aur `soft` (glass/background use ke liye rgba) hai.
- `getAccentById(id)` missing par `amber` fallback.

`App.jsx` wallpaper getter se `wp` leta hai; `type: "image"` par `wp.src` use karta hai, gradient/solid par `wp.background`. Accent getter se `acc.color/soft` CSS variables (`--os-accent`, `--os-accent-soft`) mein aate hain. Retro 95 mode mein accent override navy hota hai. Isliye naya wallpaper/accent add karna data entry jaisa hai, CSS mein hardcode nahi.

`public/icons.svg` bhi repo mein exist karta hai, par actual icons `src/components/Icons.jsx` ke inline SVG components se aate hain. Isliye icons.svg extra asset hai (possible unused/legacy); `AppIcon`/`SystemIcon` registry use karte hain. Asset bundler ke liye image import (`wallpaper.png`) hashed/bundled ho jata hai; public folder ka favicon static rahta hai.
---

## 10. Files app: virtual file browser

`src/app/FilesApp.jsx` poora app ka data `src/data/filesystem.js` se leta hai. Koi real filesystem/network nahi; ye ek "mock OS" browser hai. Iska kaam: navigate karna, search karna, preview karna, aur wallpaper set karna.

### 10.1 State aur sources

```js
const {
  filesTargetFolder,
  setFilesTargetFolder,
  setWallpaper,
  setActiveMobileApp,
} = useSystem();
const { openWindow } = useWindows();

const [backStack, setBackStack] = useState([]);
const [forwardStack, setForwardStack] = useState([]);
const [search, setSearch] = useState("");
const [previewItem, setPreviewItem] = useState(null);

const currentFolder = filesTargetFolder || "Home";
```

- Current folder **global** hai (`SystemContext.filesTargetFolder`), isliye desktop icons aur Files app same folder share karte hain.
- Window-level state: back/forward stacks, search text, preview item.
- `filesTargetFolder` default `"Home"` (SystemContext).
- `setActiveMobileApp` mobile shell ko bhi app par le jaata hai jab app entry se khola jaaye.

Important: Files window dobara kholne par tab last folder par rehta hai, kyunki folder state global persist hota hai. Dock se kholne par folder reset nahi hota. Desktop icons (This PC/My Files/Recycle Bin) folder set karte hain.

### 10.2 Navigation (back/forward)

```js
const navigate = (folder) => {
  if (folder === currentFolder) return;
  setBackStack((prev) => [...prev, currentFolder]);
  setForwardStack([]);
  setFilesTargetFolder(folder);
  setPreviewItem(null);
  setSearch("");
};
```

- Same folder par navigate karne par kuch nahi (early return).
- Current folder ko back stack mein push, forward stack clear (classic browser behavior: naya navigation future history kha jaata hai).
- Folder, preview, search reset.
- `goBack`:

```js
const prevFolder = backStack[backStack.length - 1];
setBackStack((prev) => prev.slice(0, -1));
setForwardStack((prev) => [currentFolder, ...prev]);
setFilesTargetFolder(prevFolder);
setPreviewItem(null);
```

- Last back entry pop, current ko forward ke front mein push. Isliye back/forward balanced rehte hain.
- `goForward` ulta: forward ke first pop, current ko back mein push, folder set.
- Search/preview navigation se clear hote hain (back/forward bhi).
- **File/preview history nahi hai**: back/forward sirf folders. File kholne ya search karne se stack nahi badlega; back par pichla folder aayega, pichla preview nahi.

Sidebar buttons `navigate(loc.id)` call karte hain. `SIDEBAR_LOCATIONS` 8 entries hai; `currentFolder` match karne par `is-active`.

### 10.3 Data aur search

```js
const entries = FILE_SYSTEM[currentFolder] || [];
const q = search.trim().toLowerCase();
const visibleEntries = q
  ? Object.values(FILE_SYSTEM).flat().filter((it) => it.name.toLowerCase().includes(q))
  : entries;
```

- `currentFolder` invalid/missing ho to `[]` → "No matching items found."
- Search **current folder se nahi**, poore `FILE_SYSTEM` ke saare folders ko flat karke search karta hai. Isliye "Documents" naam Home folder ka item bhi dikhega. Ye intentional simplicity hai; breadcrumb current folder dikhta hai, par results global hain.
- Sirf `name` match hota hai; `meta`/`preview`/`id` nahi. Search trim + case-insensitive.
- Search ke saat folder/app/file sab results mein aate hain; `openEntry` unka type dekh kar act karta hai.
- `navigate` search ko reset karta hai, isliye result se folder kholne par search band.

### 10.4 Item actions

```js
const openEntry = (item) => {
  if (item.type === "folder" && item.target) navigate(item.target);
  else if (item.type === "app" && item.appId) {
    openWindow(item.appId);
    setActiveMobileApp(item.appId);
  } else {
    setPreviewItem(item);
  }
};
```

- Folder → `navigate(item.target)`. `target` missing ho to file jaise preview mein chala jayega (data consistency ke liye).
- App → `openWindow(appId)` + mobile active app. Window already open ho to reducer focus/front karta hai (naya nahi).
- File → preview panel. Isme wallpaper action bhi shamil hai (Pictures ke files).
- Tile key `${item.id}-${item.name}`; item ki identity ke liye id + name.
- Tile selected look: `previewItem?.id === item.id`.
- Tiles `<button>` hain, isliye Enter/Space se activate hote hain; click handler same `openEntry`.

### 10.5 UI structure

- Toolbar: back/forward buttons (disabled stack ke empty par), breadcrumb (`home` icon + `currentFolder` + chevron), search input (search icon + text).
- Main: sidebar (8 locations) + content.
- Content: empty state ya `.files-grid` mein tiles. Har tile: icon (28px), name, meta (optional).
- Preview panel: head (name + close button), `<pre className="files-preview-body">{previewItem.preview}</pre>`, aur agar `previewItem.action.wallpaper` ho to action button (`label`) jo `setWallpaper(action.wallpaper)` call karta hai.
- Preview `<pre>` hai, isliye newlines/indent preserve hote hain. Text plain hai, HTML/markdown render nahi hota.
- File ka action "Set Wallpaper" par wallpaper turant badal jaata hai (SystemContext effect CSS vars/wallpaper style update). Window ke andar koi confirmation nahi.
- No drag/drop, no rename/delete/upload/create, no multi-select, no tabs, no sorting/filter dropdowns. Ye intentionally small MVP hai.
- Files app ka window controls standard (minimize/maximize/close) Window component se aate hain.

### 10.6 Example flow

Desktop par "My Files" double click:

1. `setFilesTargetFolder("Home")`, `openWindow("files")`.
2. `FilesApp` mount, `currentFolder = "Home"`, entries 4 folders.
3. "Documents" click → `navigate("Documents")`: back `[Home]`, forward `[]`, folder Documents, search/preview clear.
4. "RetroOS-Roadmap.md" click → `previewItem` set; preview text + meta dikhta hai.
5. Back click → `currentFolder` (`Documents`) forward mein, back mein `Home`; folder Home.
6. Sidebar "Music" click → navigate: back `[Home, Documents]`, forward `[]`, folder Music.

Search example: type "wall" → results Pictures ke golden-ring/obsidian-aurora/cyber-dusk + koi aur name matching; click wallpaper file → preview + "Set Wallpaper" → `setWallpaper(...)`.

---

## 11. Terminal app: tabs, commands, matrix

`src/app/TerminalApp.jsx` ek CLI emulator hai. Real shell nahi; command whitelist/switch hai. Features: multiple tabs, per-tab history, arrow-up/down recall, Tab completion, matrix rain overlay, easter eggs (`roast`), theme switching, app launching, uptime/meofetch.

### 11.1 Constants aur initial state

- `ROASTS`: 5 developer jokes (random `roast`).
- `COMMAND_LIST`: 16 command names (`help`, `whoami`, `projects`, `skills`, `date`, `clear`, `matrix`, `meofetch`, `neofetch`, `roast`, `ls`, `open`, `theme`, `echo`, `history`, `uptime`) — Tab completion ke liye. Ye command dispatch switch se alag list hai; dono sync rakhna zaroori hai.
- `createWelcomeLines()`: banner `RetroOS v1.0.0` + muted `Type 'help' to see available commands.`
- `createInitialHelp()`: welcome + `help` command echo + help rows (8 basic commands). Initial tab isi se start hota hai.
- State:

```js
const [tabs, setTabs] = useState([
  { id: 1, title: "Terminal", lines: createInitialHelp(), history: ["help"] },
]);
const [activeTabId, setActiveTabId] = useState(1);
const [input, setInput] = useState("");
const [historyIdx, setHistoryIdx] = useState(-1);
const [matrixMode, setMatrixMode] = useState(false);
```

- `tabs` array: har tab ka `{ id, title, lines, history }`.
- `lines` array of line objects: `{ type, text }` ya `{ type: "help", rows }` ya `{ type: "fetch", rows }`.
- `history` string array per tab.
- `activeTab` `tabs.find` karta hai; missing par `tabs[0]` fallback.
- `historyIdx = -1` matlab "naya input"; ArrowUp se last command, ArrowDown se aage.
- `mountTime` ref: terminal mount ka timestamp; `meofetch`/`uptime` ke liye. Har remount par reset (window band/darwaza ya terminal unmount).

### 11.2 Tabs

- Tab bar: `tabs.map` → `<button class="term-tab">` title + close `<span>` (role=button, tabIndex -1, onClick stopPropagation). Active `is-active`.
- Add tab: `id = Date.now()`, title `Shell ${prev.length + 1}`, lines welcome (initial help nahi), history `[]`, active tab naya, `historyIdx = -1`.
- Close tab: `e.stopPropagation()`. Agar sirf 1 tab hai to close nahi karte; us tab ke lines ko `createWelcomeLines()` se reset karte hain (window close nahi hota). Warna tab remove, active agar usi tab thi to last tab.
- Tab click `stopPropagation` (terminal div click input focus rokne ke liye) aur active id set.
- `updateTab(tabId, updater)` functional update: sirf matching tab replace, baaki unchanged.
- Tabs **persist nahi** hote: terminal window band karke dobara kholne par fresh single tab. LocalStorage mein terminal state nahi hai.
- Tab close nested `<span role="button">` hai, asli `<button>` nahi; keyboard accessibility limited hai (tabIndex -1). Click kaam karta hai.

### 11.3 Command execution

```js
const trimmed = rawCmd.trim();
if (!trimmed) return;
const [cmdRaw, ...rest] = trimmed.split(/\s+/);
const cmd = cmdRaw.toLowerCase();
const arg = rest.join(" ");
```

- Command ka naam lower-case, arguments original case ke saath joined (isliye `theme RETRO` error dega, kyunki `arg` case-sensitive compare hota hai; `open` ke liye arg lower-case kiya jaata hai).
- `clear` special early return: lines = welcome, history append "clear"; command echo nahi dikhta. (Output reset + history.)
- Baaki: `output` array banao, `switch (cmd)` se push line objects. End mein tab update:

```js
lines: [...t.lines, { type: "command", text: trimmed }, ...output],
history: [...t.history, trimmed],
```

Isliye har successful command par command echo + output lines aate hain, aur history mein current command add hota hai. `history` command ise append karne se pehle chalta hai, isliye `history` apne aage wali entry nahi dikhata.

Commands:

| Command | Behavior |
|---|---|
| `help` | 15-row help table (initial tab ke 8 rows se zyada: roast/ls/open/theme/echo/history/uptime) |
| `whoami` | `Ali Ibrahim — RetroOS Builder · React Window-Manager Architect` |
| `projects` | 4 projects (RetroOS, RetroShell, Cloudless Notes, Pixel Canvas) |
| `skills` | 3 skill lines (Frontend/Engine/Survival) |
| `date` | `new Date().toString()` |
| `matrix` | `matrixMode = true`; muted "Matrix rain launched..." |
| `meofetch`/`neofetch` | fetch rows: OS, Shell, Kernel, WM, Storage, Uptime seconds (mountTime se) |
| `roast` | random `ROASTS` item (warn style) |
| `ls` | static apps list: `files/ notes/ terminal/ settings/ paint/ calculator/ browser/` |
| `open <app>` | map: files/notes/terminal/settings/paint/calc/calculator/browser; `openWindow(target)` + `setActiveMobileApp`; success; unknown error |
| `theme <id>` | retro/retro95/95 → `setTheme("retro95")`; dark/glass/dark-glass → `setTheme("dark-glass")`; warna error usage |
| `echo <msg>` | `arg` ko info line mein print (empty ho to khaali line) |
| `history` | active tab ki purani history numbered, ya `(empty)` |
| `uptime` | `up Xm Ys` from mountTime |

- Unknown command → error `Command not found: '<cmd>'. Type 'help'...`.
- Pipes, redirects, quotes, globbing, env vars, filesystem commands (`cd`, `cat`) nahi hain. `open` extra args ignore karta hai (map lookup exact first arg). `echo` sab rest join karta hai.
- Command names case-insensitive; `theme` ki argument case-sensitive. `open` ke app argument lower-case hota hai.
- `history` current command ko include nahi karta (update switch ke baad hota hai), aur per-tab hai.
- `clear` window/browser refresh nahi karta; sirf lines reset.

### 11.4 Input, history, Tab completion

- Poora `.terminal-app` click → `inputRef.current?.focus()` (chahe click anywhere, input active). Tabs/add/close buttons `stopPropagation` karte hain.
- `<input className="term-input" ... spellCheck={false} autoComplete="off" aria-label="Terminal command input" />`.
- Enter: `runCommand(input)`, clear input, `historyIdx = -1`.
- ArrowUp: preventDefault; history empty kuch nahi; `historyIdx === -1` → last index; warna `max(0, idx-1)`; input us command.
- ArrowDown: if `historyIdx === -1` kuch nahi; next index; agar length par pohanch gaya → `-1` aur input "" (naya command); warna us command.
- Tab: preventDefault; `COMMAND_LIST.find(c => c.startsWith(input.toLowerCase()))`; agar mile to poora input command se replace (arguments nahi). Pehla match use hota hai, fuzzy matching nahi. No match → kuch nahi.
- Input controlled (`value`/`onChange`).
- `historyIdx` tab switch par reset nahi hota (add/close par haan), isliye tab change ke baad arrow behavior ke liye potential minor inconsistency. Current code par yahi hai.
- Scroll effect: `endRef` par `scrollIntoView({ block: "end" })` jab `activeTab.lines.length` ya activeTabId badle. Matrix overlay ke saath bhi viewport scroll ho sakta hai.
- Enter/Arrow keys input ke through; global Esc/q matrix ke liye listener.

### 11.5 Matrix overlay

`MatrixOverlay` terminal ke andar render hota hai:

- `canvas` parent ke size par set hota hai (mount par `clientWidth/clientHeight`, fallback 500/280). **Resize listener nahi hai**, isliye window resize par canvas stale ho sakta hai (terminal remount par fix).
- `fontSize = 14`; `cols = floor(width/14)`; `drops = Array(cols).fill(1)`.
- `chars = "01RETROOSアイウエオカキクケコ"` (binary + RetroOS + katakana).
- `draw` har 48ms:
  - `ctx.fillStyle = "rgba(7, 12, 8, 0.14)"` aur full rect fill → trail/effect (poora black nahi, translucent dark).
  - `fillStyle = "#ff0000"` (red, green nahi), font monospace 14px.
  - har column: random char `fillText` at `(i*14, drops[i]*14)`; agar drop height se neeche hai aur `Math.random() > 0.96` to reset 0; phir `drops[i] += 1`.
- Cleanup interval clear. Overlay par click aur exit button → `onExit` (`setMatrixMode(false)`). Global keydown: `Escape` ya `q` → exit.
- Matrix mode ke baad terminal input/lines rehte hain; overlay overlay hai (terminal visible behind? CSS z-index depend). Exit par canvas unmount.
- Matrix animation UI-only hai; koi audio/data stream nahi.

### 11.6 Rendering lines

Har line type ke liye alag markup:

- `banner`: `.term-banner` bold/accent style.
- `command`: prompt `retroos>` + `.term-cmd-echo`.
- `help`: `.term-help-grid` + rows (`cmd` + `- desc`).
- `fetch`: ASCII art `<pre>` + `.term-fetch-info` rows (meofetch style).
- Baaki (`info`, `warn`, `error`, `success`, `muted`, `text`): `.term-line.term-<type>` aur text. CSS classes styling ke liye.
- Keys line index `i` (static per render; React key ke liye acceptable, kyunki lines append/clear hote hain, reorder nahi).

### 11.7 End-to-end example

1. Terminal kholo → initial welcome/help, history `["help"]`.
2. `open notes` → `openWindow("notes")`, mobile active notes, output success. Notes window frontend aata hai.
3. `theme retro` → `setTheme("retro95")`; desktop retro95 (taskbar/top bar ke saath). `theme dark` wapas.
4. `matrix` → overlay; Esc ya click → exit.
5. `echo hello world` → info line `hello world`.
6. Up arrow → last command, dobara Enter. Tab `he` → `help` (pehla prefix match).
7. `roast` → random joke. `clear` → welcome lines (command echo nahi), history mein `clear` add.

---

## 12. Notes app: checklists aur autosave

`src/app/NotesApp.jsx` notes/checklist app hai. Data localStorage key `retroos_notes_v1` mein. Design: sidebar lists notes, main area editable note with title/body/checklist; autosave har mutation par. Ye app ka sabse clear "state + persistence + derived UI" example hai.

### 12.1 Default data aur loading

- `STORAGE_KEY = "retroos_notes_v1"`.
- `DEFAULT_NOTES` 3 notes:

1. `Ideas` — icon `lightbulb`, mode `checklist`, 4 items (`Build something amazing` done true, `Improve UI/UX`, `Add more apps`, `Make it responsive` false), body `""`, updatedAt `"12:40 PM"`.
2. `Todo` — icon `check-square`, mode `checklist`, 3 items (first done, two false), updatedAt `"12:42 PM"`.
3. `Personal` — icon `heart`, mode `text`, items `[]`, body ek paragraph: "RetroOS keeps all your notes inside localStorage..." updatedAt `"12:30 PM"`.

- `nowStamp()` → `toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })` → jaise `12:40 PM`. Sirf time, date nahi.
- `loadNotes()`:

```js
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return DEFAULT_NOTES;
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_NOTES;
} catch {
  return DEFAULT_NOTES;
}
```

- `useState(loadNotes)` lazy init: first render par localStorage padhta hai. `activeId` bhi `useState(() => loadNotes()[0]?.id || "ideas")` — isliye `loadNotes` dobara call hota hai (notes ke liye aur activeId ke liye). Data same hai, par storage read twice.
- Validation minimal: array hai aur length > 0. Har item ka schema check nahi; corrupt/partial array (e.g. `{}` items) app mein crash kar sakta hai. Invalid JSON/corrupt data → defaults. Empty array `[]` → defaults (isliye "saare notes delete" possible nahi hai; last delete block bhi hai).
- Effect: `useEffect` par `localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))` try/catch. Isliye initial mount par bhi defaults save ho sakte hain (agar koi data nahi tha). Har `notes` change par pura array write hota hai — debouncing nahi.
- `try/catch` quota/security errors ignore karta hai; tab app in-memory chalti rahegi, refresh par loss.

### 12.2 State aur derived values

```js
const [notes, setNotes] = useState(loadNotes);
const [activeId, setActiveId] = useState(() => loadNotes()[0]?.id || "ideas");
const [newItemText, setNewItemText] = useState("");
const [showAddTask, setShowAddTask] = useState(false);

const activeNote = notes.find((n) => n.id === activeId) || notes[0];
```

- `notes` source of truth; `activeId` sirf selected note ka id.
- `activeNote` derived: `activeId` match ya pehla note. `notes` empty nahi hota (load/validation/delete rules), isliye fallback safe.
- `newItemText` add-input ka text; `showAddTask` form visibility.
- Note object: `{ id, title, icon, mode, items: [{ id, text, done }], body, updatedAt }`.
- `mode`: `"checklist"` ya `"text"`. Checklist mode mein `body` ignore hota hai; text mode mein `items` ignore. Dono fields data mein rehte hain, mode switch par migrate nahi hote.

### 12.3 Mutations

Common helper:

```js
const mutateNote = (id, fn) => {
  setNotes((prev) =>
    prev.map((n) => (n.id === id ? { ...fn(n), updatedAt: nowStamp() } : n))
  );
};
```

- Functional update: latest `prev` par map, matching note ko `fn(n)` se replace, phir `updatedAt` abhi ka time. Non-matching notes same reference (rerender minimal).
- `fn` hamesha note ko clone/return karta hai (spread); direct mutate nahi.
- `updatedAt` har mutation par (title keystroke, body keystroke, toggle, add/remove) update hota hai. Footer "Last saved" dikhata hai, par ye actual localStorage write event nahi — last edit time hai. Autosave effect render ke baad run hota hai.

Actions:

- `handleAddNote`: id `note-${Date.now()}`, title `Note ${notes.length + 1}`, icon `doc`, mode `text`, items `[]`, body `""`, updatedAt abhi. `setNotes([...prev, newNote])`, `setActiveId(id)`. Koi modal/confirm nahi; turant naya empty note.
  - Title number current length par based hai; notes delete karne ke baad duplicate title ban sakta hai (e.g. `Note 3` pehle se ho to). Defaults ke saath aksar unique.
- `handleDeleteNote(id)`: agar `notes.length <= 1` return (last note delete nahi). Warna filter, `setNotes`; agar active note delete hai to `remaining[0].id`. No confirmation, no undo.
- `toggleItem(itemId)`: `mutateNote(activeNote.id, n => ({ ...n, items: n.items.map(it => it.id === itemId ? { ...it, done: !it.done } : it) }))`.
- `addChecklistItem(e)`: form `onSubmit`, `preventDefault`; `newItemText.trim()`; empty return; item `{ id: String(Date.now()), text: trimmed, done: false }` append; input clear; `showAddTask` false. Duplicate IDs possible hai same millisecond par, practically rare.
- `removeChecklistItem(itemId)`: filter out; mutate (timestamp update).
- Title input: `onChange` → mutate title (har keystroke par timestamp + storage write).
- Textarea: `onChange` → mutate body (har keystroke).
- Mode button: checklist ↔ text toggle; `items`/`body` migrate nahi hote. Label inverse: checklist mode par button "Text", text mode par "List".
- Checklist item text edit nahi ho sakta (sirf toggle/delete); delete item ke liye close button.
- Add form: `autoFocus`, `onBlur` agar empty ho to form band; submit par add. Enter submit, Escape kuch nahi (form ke andar default? Escape form submit nahi karta; input blur nahi hota unless click bahar).

### 12.4 UI aur interactions

- Sidebar:
  - `.notes-list`: har note `<button class="notes-nav-item">` icon + title; active `is-active`; click `setActiveId`.
  - `.notes-sidebar-actions`: New note (plus) hamesha; Delete (trash) sirf `notes.length > 1`. Delete active note.
- Editor:
  - Head: title input (`aria-label="Note title"`) + mode toggle button (`title="Switch between Checklist and Text"`).
  - Checklist: rows `.notes-check-row` (`is-done` if done):
    - checkbox `<button class="notes-checkbox">` with `✓` if done; `aria-label` "Mark complete"/"Mark incomplete"; click toggle.
    - text `<span class="notes-check-text" onClick={toggle}>` — click se toggle, par asli button nahi; keyboard se ye span focus/select nahi hota (accessibility limitation). Checkbox button keyboard accessible hai.
    - delete button `.notes-check-del` with close icon, `aria-label="Remove item"`.
    - Add form ya "Add item" trigger. Form input autoFocus; submit add; blur empty hide.
  - Text: `<textarea class="notes-textarea" placeholder="Start typing your note...">` controlled body.
  - Footer: `✓ Last saved: {activeNote.updatedAt}`.
- No search/filter, no drag reorder notes, no nested checklists, no due dates/tags, no markdown, no sync across tabs. Ye focused MVP hai.

### 12.5 Persistence behavior aur edge cases

- Har mutation par full notes array localStorage mein likha jaata hai; notes chhote hain to theek, par typing ke har keystroke par write (no debounce). Slow storage par noticeable ho sakta hai.
- `updatedAt` time-only hai; do notes same minute par same stamp. Date/relative time nahi.
- Multiple tabs/browser windows: har tab apna `notes` state; localStorage events listen nahi karte, isliye do tabs mein sync nahi. Last write wins; dobara refresh par latest stored state.
- Window/terminal band: Notes app unmount hota hai, par autosave effect har change par chal chuka hai; state memory mein loss nahi (jb tak tab open). Agar app band karke page reload, saved notes aate hain.
- `clearAllSavedData` (Settings/Start Menu) `retroos_notes_v1` hata deta hai aur reload; Notes next load par defaults.
- Corrupt array (valid JSON par schema galat) par minimal validation nahi; `activeNote.items.map` etc. crash ho sakta hai. Isliye real app mein schema sanitization chahiye.
- Default notes ki `updatedAt` hardcoded times hain; localStorage khaali ho to wahi dikhte hain.

---

## 13. Paint app: canvas drawing, shapes, undo, export

`src/app/PaintApp.jsx` HTML5 Canvas based sketchbook. Tools: brush, eraser, line, rect, circle; 8 colors; size 2–24; undo (max 20 snapshots); clear; Save as PNG. Ye state/refs, pointer events, ImageData undo, export ka example hai.

### 13.1 Constants aur state

- `COLORS` 8: `#f4efe6` (off-white), `#e5a96c` (amber), `#f26d5b` (coral), `#f4c95d` (yellow), `#4ade80` (green), `#60a5fa` (blue), `#a78bfa` (violet), `#171717` (near-black).
- State: `tool` (`brush` default, options `eraser`, `line`, `rect`, `circle`), `color` (`#e5a96c`), `size` (5).
- Refs (re-render ke bagar mutable):
  - `canvasRef`, `drawingRef` (bool), `startRef` ({x,y}), `snapshotRef` (ImageData for shape preview), `undoStackRef` (array of ImageData).
- Canvas element fixed bitmap 920×540 (`width={920} height={540}`), CSS se responsive ho sakta hai. Isliye pointer coords ko bitmap coords mein scale karna padta hai.

### 13.2 Mount aur coordinate mapping

- `useEffect` mount (empty deps): `ctx.fillStyle = "#0000002e"` (black ~18% alpha), full canvas fill, `lineCap = "round"`, `lineJoin = "round"`.
  - Canvas background white nahi; ek translucent black layer hai. Isliye Save/PNG mein background transparent-white jaisa nahi, halka dark/alpha hoga. Clear bhi opaque `#181715` hai, transparency nahi. (Dev mein StrictMode effect double run ho sakta hai; dobara fill se initial alpha thoda zyada ho sakta hai.)
- `getPos(e)`:

```js
const rect = canvas.getBoundingClientRect();
return {
  x: ((e.clientX - rect.left) / rect.width) * canvas.width,
  y: ((e.clientY - rect.top) / rect.height) * canvas.height,
};
```

- CSS scaling/responsive canvas ke liye sahi: bitmap 920×540, display size alag ho to coords scale hote hain. Touch/pen pointer events bhi isi `clientX/clientY` se aate hain.

### 13.3 Undo stack

- `pushUndo()`: `ctx.getImageData(0, 0, canvas.width, canvas.height)` → full snapshot (920×540×4 ≈ ~2 MB per frame), stack mein push, agar length > 20 to `shift()` (purana hatao). Isliye max 20 snapshots, approx ~40 MB worst-case memory (actual per-pixel data compressed nahi). Ye performance/memory consideration hai.
- `pushUndo` pointerdown se pehle call hota hai (stroke/clear se pehle), isliye undo us action se pehle ki state par le jaata hai.
- `handleUndo`: stack se `pop`, `putImageData(prev, 0, 0)`. Empty stack par kuch nahi. Redo nahi hai; undo karne ke baad wali action undo stack se hati hai (redo stack nahi). Undo shape/brush/clear/sab ke liye same.
- Snapshot `ImageData` full-res hai; tile/delta compression nahi. 20 cap memory-control ke liye.

### 13.4 Pointer flow

`onPointerDown(e)`:

1. `pos = getPos(e)`.
2. `pushUndo()` (current state save).
3. `drawingRef.current = true`; `startRef.current = pos`; `snapshotRef.current = ctx.getImageData(...)` (shape preview ke liye current state).
4. `canvas.setPointerCapture(e.pointerId)` — canvas se bahar bhi move events milte hain, up to pointer release/cancel.
5. Brush/eraser: `beginPath`, `moveTo(pos)`, `strokeStyle = eraser ? "#181715" : color`, `lineWidth = eraser ? size * 2.5 : size`, `lineTo(pos.x + 0.1, pos.y + 0.1)`, `stroke()` (dot/start).
   - Eraser `#181715` (near-black) opaque paint karta hai, transparency nahi. Isliye eraser se transparent hole nahi banta; background color jaisa pixel aata hai.
   - Brush size raw, eraser 2.5×.
6. Shape tools (line/rect/circle): pointerdown par kuch draw nahi; sirf start/snapshot. Preview move par.

`onPointerMove(e)`:

- Agar `drawingRef` false kuch nahi.
- Brush/eraser: current color/width set, `lineTo(pos)`, `stroke()` — continuous line.
- Shape: `snapshotRef` ko `putImageData` se restore (preview clean), phir `strokeStyle = color`, `lineWidth = size`:
  - `line`: moveTo(start) → lineTo(pos) → stroke.
  - `rect`: `strokeRect(sx, sy, pos.x - sx, pos.y - sy)` (raw dx/dy; drag direction ke hisaab se rectangle).
  - `circle`: radius `Math.hypot(pos.x - sx, pos.y - sy)`, `arc(sx, sy, r, 0, 2π)`, stroke.
- Preview har move par snapshot restore + shape redraw, isliye line/shape accumulate nahi hota. Shape ka final path pointerup par bhi last move ka hissa hai; agar move ke bina click kiya ho to shape nahi draw hoga (sirf pointerdown/up, koch draw nahi).
- `onPointerUp`/`onPointerCancel`: `drawingRef = false`. Pointer capture release browser se. Cancel bhi same (drawing stop).

### 13.5 Tools/colors/size UI

- Tool buttons: Brush, Eraser, Line, Rect, Circle (label capitalize). Active `is-active` per `tool`.
- Color swatches: 8 buttons with inline `background: c`; active tab `color === c && tool !== "eraser"` (eraser par koi swatch active nahi). Color click: `setColor(c)`; agar tool eraser tha to `setTool("brush")` (color choose karte hi eraser se brush switche ho jata hai). `aria-label={`Color ${c}`}` (hex, descriptive nahi).
- Size range: min 2, max 24, default 5, `value={size}`, `onChange` Number; title `Brush size: ${size}px`. Eraser ke liye effective width 2.5× (range value same).
- Actions: Undo, Clear, Save (`is-primary`).
  - Undo: `handleUndo`.
  - Clear: `handleClear` — pushUndo, then `fillStyle = "#181715"` full rect (opaque, not transparency). Isliye clear/eraser dono same dark color; canvas ke paas transparent background nahi.
  - Save: `handleDownload`.

### 13.6 Export

- `handleDownload`: `canvas.toDataURL("image/png")` → data URL; `<a>` create, `href` data URL, `download = "retroos-sketch.png"`, `a.click()`.
- Export canvas ka exact 920×540 bitmap hai (CSS scaling nahi); toDataURL canvas ke current pixels (including undo/clear/eraser) leta hai. No JPEG quality, no watermark, no metadata. Browser download permission/settings se save ho sakta hai.
- `toDataURL` large canvas par sync hai; 920×540 chhota hai, isliye acceptable. Very large canvas par block ho sakta.

### 13.7 Limitations (honest)

- Text tool, fill, layers, selection, transform, eyedropper, grid, keyboard shortcuts, autosave/localStorage nahi.
- Eraser/clear opaque `#181715`; transparency/export alpha design ka part nahi (initial background bhi translucent black).
- Undo max 20, redo nahi; snapshot memory ~2 MB each.
- Shape preview single layer; negative/rotated rect canvas semantics par depend; no rounded corners/options.
- No persistence: page reload par canvas blank (initial translucent background). Sirf download file mein.
- Pointer capture good hai, par pen/touch pressure/tilt use nahi; `pointercancel` handled.
- StrictMode dev double effect initial background fill kar sakta hai (prod single).
- Color swatch active state eraser par hidden; eraser ka color state irrelevant (#181715 fixed).
---

## 14. Calculator app: state machine aur keyboard

`src/app/CalculatorApp.jsx` ek simple four-function calculator hai (+, −, ×, ÷). State machine: display, accumulator, pending operation, "waiting for operand" flag, expression string. Keyboard support global window listener.

### 14.1 Helper functions

```js
function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "−": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? "Error" : a / b;
    default: return b;
  }
}
```

- Unicode operators `−`, `×`, `÷` (ASCII `-`, `*`, `/` nahi) state mein hote hain. UI buttons bhi ye use karte hain.
- Division by zero → `"Error"` string. Unknown op → `b` (default), isliye logic ke liye operator validated hona chahiye.
- Result number ya `"Error"` dono ho sakta hai; callers handle karte hain.

```js
function formatNum(val) {
  if (val === "Error") return "Error";
  const str = String(Number(Number(val).toPrecision(10)));
  return str.length > 13 ? Number(val).toExponential(5) : str;
}
```

- `toPrecision(10)` se 10 significant digits, phir `Number` normalise karta hai (trailing zeros/exponential clean), phir String.
- Result string ki length > 13 ho to exponential notation (`toExponential(5)`, 5 decimals). Isliye display compact rehta hai, par precision 10 sig digits.
- `"Error"` passthrough. `NaN`/`Infinity` par special case nahi: `String(Number(...))` → `"NaN"`/`"Infinity"` (division by zero handled, par overflow `Infinity` aa sakta hai; length check ke baad exponential? `Infinity` length 8, to `"Infinity"` dikhega). Edge behavior.

### 14.2 State

```js
const [display, setDisplay] = useState("0");
const [acc, setAcc] = useState(null);
const [op, setOp] = useState(null);
const [waiting, setWaiting] = useState(false);
const [expr, setExpr] = useState("");
```

- `display` string (digits/dot/sign/Error). Numbers string ke roop mein hain, parsing `Number(display)` se.
- `acc` number|null: pehla operand (ya pending result).
- `op` `+|−|×|÷|null`: pending operator.
- `waiting` boolean: agla digit naya number start karega (operator/equals ke baad true). Isliye `2 +` phir `3` → 3 replace, append nahi.
- `expr` expression line (display ke upas): jaise `"12 +"`, `"12 + 7 ="`. Display value alag.

### 14.3 Input handlers

`inputDigit(d)`:

- Agar display `"Error"` ya `waiting` true → display = d, waiting false. (Error reset, acc/op/expr clear nahi; error ke baad digit display replace karta hai par expression purana reh sakta hai jab tak operator/equals na use kare.)
- Warna: display `"0"` → d; warna `display.length < 13` ? append : kuch nahi (13 char cap). Length sign/dot shaamil.
- Note: `waiting` ke baad digit new number start; agar acc/op pending hai to result replace, append nahi.

`inputDot()`:

- Waiting/Error → `"0."`, waiting false.
- Warna agar display mein `.` nahi hai → `${display}.`; warna kuch nahi (double dot blocked).
- `0.` valid; agla digit `0.5`.

`clear()`:

- display `"0"`, acc null, op null, waiting false, expr `""`. Poora reset.

`backspace()`:

- waiting/Error → kuch nahi (return).
- Warna display length > 1 → last char cut; warna `"0"`. Isliye `"0"` par backspace `"0"` rehta hai.
- Edge: display `"0."` → `"0"`; toggleSign ke saath `"-0"`/`"-"` jaisi edge state ban sakti hai (no sanitization); `Number("-")` → NaN and display weird ho sakta hai. Real app mein parse validation chahiye.

`toggleSign()`:

- display `"0"` ya `"Error"` → return.
- Warna leading `-` hatao, warna `-` lagao. Isliye `"5"` → `"-5"`, `"-5"` → `"5"`.
- `waiting` ko touch nahi karta; equals ke baad (waiting true) par ± display result toggle kar sakta hai, par waiting true rehta hai (agla digit replace karega). Edge.

`percent()`:

- Error return; warna `display = formatNum(Number(display) / 100)`.
- Ye absolute current/100 hai; expression-aware percent (jaise `200 + 10%` = 220) nahi. `50 + 10 %` → display 0.1 (aur pending 50 + 0.1). Simple behavior.

`handleOp(nextOp)`:

1. Error return.
2. `current = Number(display)`.
3. Agar `acc === null`: acc = current; expr = `${display} ${nextOp}` (raw display, not formatted).
4. Warna agar `!waiting && op` (naya operand enter hua): result = compute(acc, current, op); agar `"Error"` → display `"Error"`, acc/op/expr reset, return. Warna formatted = formatNum(result); display = formatted; acc = Number(formatted); expr = `${formatted} ${nextOp}`.
5. Warna (waiting true ya koi edge): expr = `${formatNum(acc)} ${nextOp}` (acc replace nahi; operator change).
6. `op = nextOp`, `waiting = true`.

- Chaining: `2 + 3 ×` → 2+3 turant calculate, display 5, expr `"5 ×"`. Precedence nahi (left-to-right). `2 + 3 × 4` = 20, not 14.
- Operator repeat: `2 + ×` → waiting true, acc 2, op change to ×, expr `"2 ×"`.
- After equals: acc/op null, waiting true, expr `"5 + 3 ="`. Naya digit display replace karta hai (expr purana until next op); operator se acc naya current, expr replace. Equals phir se kuch nahi (op null).

`equals()`:

- Agar op/acc null ya Error → return.
- current = Number(display); result = compute(acc,current,op); expr = `${formatNum(acc)} ${op} ${display} =`; display = formatNum(result); acc/op null; waiting true.
- Division by zero: result `"Error"`, expr `5 ÷ 0 =`, display `"Error"`. Acc/op reset. Next digit reset display (expr stale until next action).
- After equals, repeat equals kuch nahi karta (op null). Consecutive equals nahi repeat karta.

### 14.4 Keyboard effect (aur quirks)

```js
useEffect(() => {
  const onKey = (e) => { ... };
  window.addEventListener("keydown", onKey);
  return () => window.removeEventListener("keydown", onKey);
}); // no dependency array
```

- `e.target.tagName === "INPUT" || "TEXTAREA"` → return (typing inputs ke andar calculator shortcuts trigger nahi). Buttons ke focus par ye check nahi; button focus par Enter/Space native click ke saath calculator key handler bhi chal sakta hai (double action possible).
- Keys: `0-9` digit; `.` dot; `+` handleOp("+"); `-` handleOp("−"); `*` ×; `/` ÷; `Enter`/`=` equals; `Backspace` backspace; `Escape` clear.
- Numpad bhi same `e.key` deta hai (`+`, `-`, `*`, `/`, digits, `.`, Enter), isliye kaam karta hai. `Delete`, `%`, `±` keyboard se nahi (UI buttons only).
- **Effect dependency array nahi hai** — har render ke baad effect re-run hota hai: purana listener remove, naya add. Correct rehta hai (fresh handlers), par state har change par listener churn; performance negligible for calculator, par best practice `[]` ya deps with handlers (handlers not memoized, isliye [] se stale closure ka risk). Current behavior sahi hai kyunki no deps.
- Global listener: calculator window open ho to bhi koi bhi focused input/textarea na ho to keys calculator ko jayengi, chahe focus doosre app/window par. Example: Paint canvas par focus aur "5" dabao to calculator bhi 3? Calculator window closed hone par effect cleanup hota hai (component unmount), to nahi. Lekin dono windows open ho to keyboard shared global hai; focused app ke input/textarea check karke, otherwise dono? Sirf Calculator ka listener hai, isliye calculator respond karta hai even if Paint focused. Ye global hotkey behavior hai. Isliye calculator keyboard shortcuts global hain (window-level), isliye doosre app ke shortcuts ke saath conflict ho sakta hai.
- Key repeat (hold key) multiple inputs; standard.

### 14.5 UI aur layout

- `.calc-display`: `.calc-expr` (expr ya non-breaking space) + `.calc-value` (display). Expr small/secondary, value large; Error red style CSS.
- Grid 4 columns:
  - Row 1: AC, ±, %, ÷
  - Row 2: 7, 8, 9, ×
  - Row 3: 4, 5, 6, −
  - Row 4: 0 (wide), ., =
- Operators active class: `op === "÷"/"×"/"−"/"+"` par `is-active` (pressed state). After equals op null → none.
- Buttons `type="button"`, onClick handlers. 0 button `is-wide`; = `is-eq`; functions `is-fn`; ops `is-op`.
- No keyboard labels/aria beyond text; display `aria-live` nahi (screen reader mein live updates automatic nahi). No history, no memory keys (M+/M-), no scientific functions, no parentheses/precedence.
- State not persisted: window band/darwaza ya reload par fresh 0. (Window config persists, app state nahi.)

---

## 15. Settings app: theme, wallpaper, accent, system actions

`src/app/SettingsApp.jsx` desktop preferences ka UI. Data `wallpapers.js` (WALLPAPERS/ACCENTS) se, actions `SystemContext` (theme/wallpaper/accent/music widget/replay boot/clear data) aur `WindowContext` (`resetWindows`) se.

### 15.1 Sections

1. **Appearance Theme** — 2 cards:
   - Modern Dark Glass (`dark-glass`): swatch glass, description "Translucent obsidian & warm amber"; active agar theme dark-glass.
   - Classic Retro 95 (`retro95`): swatch retro, description "Teal desktop & beveled gray chrome"; active agar retro95.
   - Click → `setTheme(id)`. SystemContext theme setter wallpaper compatibility apply karta hai (retro95 → retro-teal; dark-glass par agar current retro-teal → golden-ring).
2. **Wallpaper** — `WALLPAPERS.map` cards; preview `style={{ background: wp.preview }}`, label `wp.name`, active `wallpaper === wp.id`; click `setWallpaper(wp.id)`.
   - 5 wallpapers: Golden Ring (image, preview gradient), Obsidian Aurora, Cyber Dusk, Deep Ocean, Classic 95 Teal (solid #008080). Image ka actual `src` Settings preview mein nahi, `preview` CSS gradient hai; asli wallpaper App root mein `wp.src` se aata hai.
3. **Accent Color** — sirf `theme === "dark-glass"` par render. `ACCENTS.map` pills: dot `acc.color`, label `acc.name`, active `accent === acc.id`; click `setAccent(acc.id)`. 4: Amber Gold, Terminal Green, Ice Blue, Dusk Violet. Retro95 mein accent section hidden; accent state rehta hai, switch back par wahi.
4. **Desktop & System**:
   - Checkbox "Show floating Music Widget" bound `showMusicWidget` / `setShowMusicWidget`.
   - Buttons: "Replay Boot Screen" (`replayBoot`), "Reset Window Layout" (`resetWindows`), "Clear Saved Data" (`clearAllSavedData`, `is-danger`).
   - No confirm dialog for clear; click turant keys remove + reload. (SystemContext implementation confirm nahi karta.)
   - No sound toggle UI despite `soundEnabled` in settings; no font/size/shortcut settings.

### 15.2 Behavior/edge details

- Theme switch ke baad wallpaper automatically badal sakta hai; user phir Wallpaper section se choose kar sakta hai. Retro95 pe accent hidden; dark-glass par wapas.
- Wallpaper preview cards CSS background hain; actual image wallpaper (`golden-ring`) ka preview gradient hai, exact photo nahi. Retro-teal solid preview `#008080`.
- `resetWindows` `RESET_WINDOWS` dispatch karta hai current `innerWidth/innerHeight` ke saath. Isse sirf positions nahi: initial window set (Files/Terminal/Notes open, settings/paint/calculator/browser closed, zIndex/boxes defaults) ban jata hai. Windows save persist ho jate hain (effect).
- `clearAllSavedData` SystemContext mein 3 keys remove karta hai (`retroos_windows_v1`, `retroos_system_v1`, `retroos_notes_v1`) aur `window.location.reload()`. Isliye notes, window layout, theme/wallpaper/accent/music widget reset; app defaults. No confirmation; mobile/desktop par reload.
- `replayBoot` start menu band + `isBooting = true`; BootScreen 1.1/1.48s timings ya click skip. State persist nahi hota (boot ephemeral).
- Settings window ka own state nahi; sab global context se. Isliye settings band karke dobara kholne par current values wapas (localStorage). No unsaved changes.
- All controls accessible as buttons/checkbox; no custom confirm. `is-danger` styling only.
- Settings app ki localStorage writes: SystemContext effect settings par; resetWindows WindowContext effect; clear removes keys. No direct storage in SettingsApp.

---

## 16. Browser app: offline intranet pages

`src/app/BrowserApp.jsx` fake browser hai. `PAGES` object mein 3 static pages: `retroos://home`, `retroos://docs`, `retroos://projects`. Address bar normalization, bookmarks, cards se app launch. Real network/native browser nahi.

### 16.1 PAGES data

- `retroos://home` — title "RetroOS Hub"; body welcome; 4 cards:
  - Open Terminal → action `terminal`
  - Customize Theme → `settings`
  - Launch Paint → `paint`
  - Notes & Todos → `notes`
- `retroos://docs` — title "Window Engine Docs"; body + 5 bullets (reducer only box state, window listeners, stopPropagation, single resize handle, mobile <768px). No cards.
- `retroos://projects` — title "Projects Showcase"; body + 4 cards:
  - RetroOS v1.0 → `files`
  - RetroShell CLI → `terminal`
  - Pixel Canvas → `paint`
  - Cloudless Notes → `notes`
- Unknown URL → fallback `{ title: "Page Not Found", body: "RetroOS Browser runs sandboxed offline pages. Try retroos://home, retroos://docs, or retroos://projects." }`. Fallback mein cards/bullets nahi.
- Data static object; no markdown/HTML rendering; text/arrays only. Keys unique cards titles (React key).

### 16.2 State aur navigation

```js
const [url, setUrl] = useState("retroos://home");
const [draftUrl, setDraftUrl] = useState("retroos://home");
const page = PAGES[url] || fallback;
```

- `url` current page; `draftUrl` address bar ka editing text. Dono initial home.
- `page` derived; unknown → fallback.
- `go(target)`:

```js
const normalized = target.trim().toLowerCase() || "retroos://home";
const full = normalized.startsWith("retroos://") ? normalized : `retroos://${normalized}`;
setUrl(full);
setDraftUrl(full);
```

- Trim + lowercase; empty → home. Agar `retroos://` prefix already hai to use, warna prepend. Isliye `"home"`, `"DOCS"`, `" retroos://Projects "` → valid pages. Scheme/path lower-case hota hai.
- Ye simple string normalize hai, URL parser/validate nahi. `"https://example.com"` → `retroos://https://example.com` (unknown fallback). Query/hash `"retroos://docs?x"` → unknown. `retroos://` alone → unknown (not exact key).
- Address bar form: `onSubmit` preventDefault, `go(draftUrl)`; Enter submit. Input controlled; typing se url badal nahi tab tak submit/bookmark/refresh na ho.
- Home button `go("retroos://home")`; Refresh `go(url)` (same page; static pages ke liye effectively no-op, draft sync). Bookmarks: `Object.keys(PAGES)` 3 buttons, label address minus `retroos://` (`home`, `docs`, `projects`), active if `url === addr`; click `go(addr)`.
- No back/forward stack, no new tab, no tab strip, no reload spinner, no external links, no network requests. `window.location` ki jagah internal state.
- `launch(appId)`: `openWindow(appId)` + `setActiveMobileApp(appId)`. Cards buttons; already open window focus/front (reducer). Desktop par activeMobileApp mostly irrelevant; mobile shell app switch karta hai.
- Browser window band karo to url/state lose (localStorage nahi); dobara kholna home. Bookmarks static data, per-user bookmarks nahi.

### 16.3 UI/UX notes

- Top bar: home icon button, refresh icon button, URL form (input aria-label "Browser address bar").
- Bookmarks row: 3 chips; active chip style.
- Page area: `<h2>` title, `<p>` body, bullets `<ul>` if page.bullets, cards `<div class="browser-cards">` if page.cards. Har card `<button class="browser-card">` with strong title + span desc; click launch.
- Fallback page shows title/body only (no cards/bullets), address bar unknown URL.
- Accessibility: buttons have text/icon + title; input aria-label; cards buttons. No route focus management/page title update; no loading/error states beyond fallback.
- No persistent history; browser state per window mount. Theme/wallpaper global settings browser page ke through bhi apply (theme card opens settings; wallpaper directly not).
---

## 17. MobileShell and MusicWidget

### 17.1 `MobileShell` — tabbed phone shell

`src/components/MobileShell.jsx` (116 lines) is the entire mobile experience. `App.jsx` swaps it in for the desktop shell when `useMediaQuery("(max-width: 767px)")` is true:

```jsx
const isMobile = useMediaQuery("(max-width: 767px)");

{isMobile ? (
  <MobileShell renderApp={renderAppContent} />
) : (
  <>
    <TopBar />
    <main className="desktop-workspace">...</main>
    <Taskbar />
  </>
)}
```

So on phones/narrow windows there is no `TopBar`, `Taskbar`, `StartMenu`, desktop icon column, or `MusicWidget`. The same `SystemProvider`, `WindowProvider`, boot screen, and window reducer still exist, but the desktop window boxes are not rendered on mobile. Apps are full-screen content views, not OS windows.

#### State and flow

- `useClock()` supplies `time` and `date` for the header and home hero.
- `activeMobileApp` comes from `SystemContext` (initial `"home"`). It is **not** part of the saved settings object, so a reload returns to Home. `setActiveMobileApp` is the only way the shell changes apps.
- Local state is only `drawerOpen`.
- `barApps = APP_REGISTRY.filter((app) => app.showOnMobileBar)` → Files, Notes, Terminal, Settings (registry order).
- The tabbar renders `barApps.slice(0, 3)` → **Files, Notes, Terminal**. Settings is therefore not one of the first three main tabs; it is in the home grid/drawer. The main tabbar has five equal slots: Home, Files, Notes, Terminal, More.
- `openMobile(id)` sets the active app and closes the drawer. `"home"` or an unknown id renders Home.

Layout:

- `.mobile-header` (48px): brand button (RetroLogo + current app title, or `"RetroOS"` if invalid) on the left; time on the right. Clicking the brand goes Home. No date in the header.
- `.mobile-stage` (flex, `min-height: 0`, `overflow: hidden`):
  - **Home**: `.mobile-hero` with a large 40px time and `date · RetroOS Mobile`, then `.mobile-grid` (3 columns) showing **all 7 apps** in registry order: Files, Notes, Terminal, Calculator, Paint, Settings, Browser. Each card is a `<button>` with `AppIcon` + `shortTitle`.
  - **App view**: `renderApp(currentApp.id)` fills the stage. Apps receive no props; they mount fresh for that app.
- `.mobile-drawer`: absolute overlay (`rgba(0,0,0,.5)`) aligned to the bottom, with a sheet that stops click propagation. "All Apps" grid also shows all 7 apps. Backdrop click closes; app click calls `openMobile` and closes. The More tab toggles the drawer and shows `.is-active`.
- `.mobile-tabbar` (62px, 5-column CSS grid): Home + three bar apps + More. Active app/tab uses `var(--os-accent)`.

There are no swipe gestures, edge back gestures, app switching animations, window controls, resize handles, maximize/minimize, desktop icons, or taskbar. Mobile is a tabbed app launcher, not a window manager.

#### App-local state and persistence

Because switching apps unmounts the old app component, app-local `useState` is lost. Global/persisted data survives:

- **Lost on switch**: Files folder/back-stack/forward-stack/search/preview; Paint canvas, tool, color, undo/redo; Terminal tabs, input, command history (unless the app keeps global state); Browser URL/draft; Calculator expression/result.
- **Survives**: Notes content/checklists (stored globally in `retroos_notes_v1`), Settings theme/wallpaper/accent/music-widget visibility (`retroos_system_v1`), and window boxes (window storage exists but mobile does not use them).
- `activeMobileApp` itself resets to Home on reload.
- Music widget is not rendered in MobileShell at all, and `theme === "retro95"` also hides it on desktop.

Responsive behavior comes from `apps.css` media query `max-width: 767px`: Files sidebar narrows to 106px, Files search is hidden, Settings theme cards and Browser cards become one column. Apps still use internal flex/overflow layouts; there is no separate mobile code path per app.

### 17.2 `MusicWidget` — fake player with a real-looking UI

`src/components/MusicWidget.jsx` (157 lines) is a fixed desktop widget, not a mobile app. It uses `TRACKS` from `src/data/filesystem.js` (3 tracks: durations 236s / 252s / 208s, with `title`, `artist`, `art` gradient, etc.).

State:

```js
const [trackIndex, setTrackIndex] = useState(0);
const [isPlaying, setIsPlaying] = useState(false);
const [elapsed, setElapsed] = useState(84); // starts at 1:24, not 0
const [shuffle, setShuffle] = useState(false);
const [repeat, setRepeat] = useState(false);
const audioRef = useRef(null);
```

Important: `audioRef` is never assigned an `HTMLAudioElement`, `AudioContext`, or Web Audio graph. The comment `"Gentle synthesized ambient chord pad when user actively hits Play"` is misleading. There is no audio playback at all. Play/pause only toggles a timer and the pulsing art/icon. The cleanup closes `audioRef.current.ctx` if something were there, but it is always null.

Timer behavior:

- When `isPlaying` is true, a 1-second `window.setInterval` increments `elapsed`.
- When `prev + 1 >= track.duration`:
  - If `repeat` is true → elapsed resets to 0 and the same track repeats.
  - Otherwise → next track. Sequential: `(idx + 1) % TRACKS.length`. Shuffle: `idx + 1 + Math.floor(Math.random() * (TRACKS.length - 1))`, modulo length. For 3 tracks this picks +1 or +2; it never stays on the same track. Shuffle is not a full uniform playlist shuffle and repeat takes precedence at the end.
  - Elapsed resets to 0 on every track change.
- The effect dependency is `[isPlaying, repeat, shuffle, track.duration]`; `trackIndex` is not a direct dependency, but the updater uses the functional index. If the next track has a different duration, the effect restarts when `track.duration` changes.
- Cleanup clears the interval on pause/unmount. The separate unmount effect closes the audio ref if present.

Rendering:

- Returns `null` when `showMusicWidget` is false or `theme === "retro95"`.
- Art uses `track.art` as a CSS background and a `.music-art-sun` that pulses while playing (`pulseSun`, 2.2s).
- Title/artist come from the track; hide button (sliders icon) sets `showMusicWidget` false. Restore it in Settings → Desktop & System.
- Scrubber: `<input type="range" min=0 max=duration value=elapsed onChange=...>`; CSS uses `--progress` for the fill. It can be dragged while paused, so `elapsed` becomes an arbitrary position without any audio. Time labels use `formatTime` (`m:ss`, floor).
- Controls: shuffle, previous, play/pause, next, repeat. `changeTrack(dir)` does modulo arithmetic with `+ TRACKS.length` to stay positive, resets elapsed to 0, and does **not** change `isPlaying`. Previous/next while paused only changes the track/position; it does not start playback.
- Progress is clamped to 100%; the range max is the current track duration.
- No volume, mute, loop toggle (separate from playlist repeat), playlist/queue, media keys, media session, or persistence. Track index/elapsed/shuffle/repeat reset on reload. The widget is fixed at top 66/right 24, width 266, `z-index: 2`; windows can cover it when they have a higher z-index. It is hidden in Retro 95 by CSS/component logic.

---

## 18. CSS and theming architecture

CSS is plain CSS, no Tailwind/CSS-in-JS/design framework. `src/main.jsx` imports in this order:

```js
import "./index.css";
import "./styles/themes.css";
import "./styles/apps.css";
```

Order matters for cascade: base reset → shell/theme tokens/layout → app-specific components.

### 18.1 `src/index.css` (58 lines, 949 bytes)

Global reset/base only:

- `box-sizing: border-box` on all elements and pseudo-elements.
- `html, body, #root`: margin/padding 0, width/height 100%, `overflow: hidden`, font stack `"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`, antialiasing.
- Buttons/inputs/textareas inherit font/color.
- `body.is-dragging-window` / `body.is-resizing-window`: disable text selection and force `grabbing` / `nwse-resize` cursors on all descendants with `!important`.
- WebKit scrollbars: 6px, transparent track, subtle white thumb (`rgba(255,255,255,.16)`, hover `.28`), rounded.

`src/App.css` is a leftover Vite template (`.counter`, `.hero`, `#center`, etc.). It is **not imported** by `App.jsx`/`main.jsx`; ignore/delete it if cleaning up.

### 18.2 `src/styles/themes.css` (1180 lines, 22.65 KB)

This file owns the desktop/mobile shell, window frame, taskbar, start menu, boot screen, and both theme palettes.

**Root/layout**

- `.retro-os-root`: relative, 100% width/height, `overflow: hidden`, base text `#f4efe6`, background `#090807`, `user-select: none`. `App` puts the wallpaper `background-image`/`background` and inline `--os-accent`/`--os-accent-soft` here.
- `.wallpaper-vignette`: absolute inset 0, top-to-bottom dark gradient, `pointer-events: none`, `z-index: 0`; hidden in Retro 95.
- `.theme-dark-glass`: glass tokens — translucent `#10100e` at .76/.88, warm borders, text `#f4efe6`, muted/dim alphas, 14px window radius / 9px small radius, shadow.
- `.theme-retro95`: `#c0c0c0` windows, black text, `#000080` focus, 0 radius, no blur/shadow, bevel borders. App also forces `--os-accent`/`--os-accent-soft` to navy for Retro 95.
- `.top-bar`: 36px, blurred dark strip, `z-index: 5000`, brand/status/clock.
- `.desktop-workspace`: height `calc(100% - 36px - 56px)`; Retro 95 uses `calc(100% - 44px)`.
- `.desktop-icons-col`: absolute top/left, vertical column; `.desktop-icon` 78px wide, hover/selected styles, label text-shadow.
- `.music-widget`: fixed top 66/right 24, 266px, glass, blur, z-index 2; art 52px, pulsing sun, controls, scrubber, times.

**Window frame**

- `.os-window`: fixed flex column, radius, glass background, `backdrop-filter: blur(24px) saturate(140%)`, border, shadow, `overflow: hidden`, focus transition.
- `.is-focused`: stronger border/shadow. `.is-maximized`: radius 0; `Window.jsx` supplies full-bleed geometry (`top: 36` or 0 Retro, height `calc(100% - 94px)` or `calc(100% - 48px)` Retro).
- `.window-titlebar`: 38px, gradient, bottom border, `cursor: grab`, `touch-action: none`; contains icon/title/controls. Retro 95: 28px, gray, focused blue gradient.
- `.window-body`: flex 1, `min-height: 0`, `overflow: hidden`, text selection allowed.
- `.window-resize-handle`: 14×14 bottom-right, diagonal shine, `nwse-resize`, `touch-action: none`; only rendered when not maximized. Single corner only.
- `.win-btn`: 26×24, hover; close turns reddish. Retro 95: 20×18 beveled buttons.

**Taskbar / start menu / boot**

- `.taskbar`: fixed bottom, 56px (Retro 44), blur, z-index 6000, flex between left/right. `.start-trigger` 36px pill; `.taskbar-dock` 44px; `.dock-item` 38×36 with hover lift/active/indicator; `.dock-indicator` 12×2.5 accent line, smaller when minimized. Tray icons and clock/date.
- `.start-menu`: fixed left 16/bottom 66, 392px, strong glass, blur 28, z-index 6500, `popUp` 150ms. Contains header/user/power, sidebar tabs, app grid, search. Retro 95: gray bevel, bottom 46/left 4, active nav blue.
- `.boot-screen`: fixed inset, z-index 9999, radial dark background, centered emblem/title/bar; fades over 380ms; bar animation 1.1s; click/skip behavior is in `BootScreen.jsx`.

**Mobile**

- `.mobile-shell`: full-height flex column, z-index 2.
- `.mobile-header`: 48px blurred bar; brand/time.
- `.mobile-stage`: flex 1, min-height 0, overflow hidden.
- `.mobile-home`: 100% height, padding, column, gap, `overflow-y: auto`; hero time 40px; `.mobile-grid` 3 columns; `.mobile-app-card` glass/16px.
- `.mobile-app-view`: full height, strong glass/blur.
- `.mobile-drawer`: absolute inset overlay, bottom-aligned sheet with 20px top radius.
- `.mobile-tabbar`: 62px, 5 equal columns, blurred dark top border; `.mobile-tab` column icon/label, active accent.

**Retro 95 overrides** are grouped at the bottom of `themes.css`: gray/black tokens, 0 radius, bevel borders, 28px titlebar, focused blue title, 20×18 buttons, gray desktop labels/blue selection, 44px taskbar, start menu/bevel, dock labels, clock bevel, search bevel, etc. Most visual chrome is overridden; app content still uses glass variables but Retro sets them to opaque gray/black.

### 18.3 `src/styles/apps.css` (1147 lines, 19.29 KB)

App-specific component styles, prefixed by app:

- Files: `.files-app`, toolbar/nav buttons, breadcrumb, search, sidebar/locations, grid/tiles, preview, action buttons.
- Terminal: `.terminal-app`, tabs/close/add, viewport/lines, banner, prompt/command echo, help grid, info/success/warn/error, fetch art, input row, matrix canvas/exit.
- Notes: sidebar/list/nav items/icon buttons, editor head/title/mode, checklist rows/add form, textarea/footer.
- Settings: sections, theme cards/swatches, wallpaper grid/previews, accent pills, toggle rows, button rows/danger.
- Paint: toolbar/groups/actions/buttons/swatches, canvas wrap/canvas.
- Calculator: display/expression/value, 4-column grid, button variants (`is-fn`, `is-op`, `is-eq`, `is-wide`).
- Browser: bar/tool buttons/URL form/bookmarks/page/bullets/cards.
- Shared shell-ish patterns: scrollable flex bodies, glass-soft surfaces, dividers, focus/hover states, Retro 95 overrides (e.g. white calculator display, gray file tiles).

There is only one media query in `apps.css` (`max-width: 767px`): Files sidebar 106px, Files search hidden, Settings theme row and Browser cards one column. Other responsiveness is intrinsic to app layouts/flex/grid. Class names are global, not CSS-modules scoped; Retro 95 overrides use `.theme-retro95 .class` specificity. `--os-accent`, `--glass-*`, `--text-*`, `--radius-*` come from themes.css/root inline vars.

---

## 19. End-to-end flows

### 19.1 Boot and first load

1. `main.jsx` renders `StrictMode → App → SystemProvider → WindowProvider → RetroOSDesktop`.
2. `SystemContext` initializes `isBooting = true` and loads `retroos_system_v1`; `WindowProvider` calls `loadInitialWindows()` (reads `retroos_windows_v1`, validates/merges defaults, clamps boxes, computes max z). `BootScreen` stays until the 1.48s timer or click/skip.
3. Boot overlays everything (`z-index: 9999`). `BootScreen` shows RetroOS emblem/title/bar, then fades. Replay Boot (Start menu power/Settings) sets `isBooting` true again and closes the Start menu; boot state is not persisted.
4. After boot, desktop renders restored windows (Files/Terminal/Notes open if saved; others may be open from saved state), theme/wallpaper/accent, music visibility, and desktop icons. On mobile, the boot overlay still appears, then Home. `activeMobileApp` resets to `"home"` on reload.
5. Corrupt/unparseable window or system JSON falls back to defaults (`try/catch`). Unknown saved window ids are ignored; known ids missing from old saves get defaults via merge.

### 19.2 Launch, focus, minimize/restore, close, maximize

Launch paths all converge on `openWindow(id)` or `toggleDockWindow(id)`:

- Desktop icon: `openWindow(icon.appId)`; if it is a Files shortcut, first `setFilesTargetFolder(icon.folder)`.
- Start menu: `openWindow(id)` and close menu/clear search.
- Taskbar dock: `toggleDockWindow(id)`; unpinned apps appear when open.
- Terminal `open <app>`, Browser cards/links, and desktop app launches call the same context function.
- Mobile app switches call `setActiveMobileApp` instead of opening a desktop window.

Window reducer behavior:

- `OPEN_WINDOW`: marks open/unminimized, sets z to `topZIndex + 1`, increments top. It preserves the saved box/min sizes.
- `TOGGLE_WINDOW_FROM_DOCK`: closed → open/raise; minimized → restore/raise; focused top → minimize; otherwise focus/raise. This is why clicking a running dock icon can minimize it.
- `FOCUS_WINDOW` / pointerdown on any window: raises z and un-minimizes. Clicking inside a window stops propagation so the desktop click does not deselect icons/close the Start menu.
- Close: sets `isOpen:false`, `isMinimized:false`, `isMaximized:false`; keeps x/y/width/height/z. Reopening restores the same box and re-raises.
- Minimize: only `isMinimized:true` (keeps z/open); restore via dock or the app's dock toggle. There is no taskbar window list/Alt-Tab.
- Maximize: double-click titlebar or maximize button. Drag/resize are disabled. It uses full-width fixed geometry; it does **not** overwrite the stored width/height, so Restore returns to the last non-maximized box.
- Drag: pointerdown on titlebar (left button), focus, window-level pointermove/up/cancel; x clamped `[-180, width - 110]`, y clamped `[34, viewport - 58 - 40]` (Retro top 0); rounded; body gets dragging class. Max y leaves the taskbar area. It can go partially off the left edge (negative x is allowed), but not below the top/taskbar.
- Resize: single bottom-right handle; pointer events on window; width/height clamped to min sizes and viewport minus 24/96; maximized disabled. No 8-corner/family handles, snap, tiling, or edge resizing.
- `RESET_WINDOWS` rebuilds defaults using current viewport (Settings/Start Power). It does not clear notes/system settings.

### 19.3 Settings, persistence, and reset

- Theme/wallpaper/accent/music visibility are in `retroos_system_v1`; `SystemProvider` writes the whole settings object on change. `activeMobileApp`, start-menu state, boot state, and files target folder are session-only and not persisted.
- Changing theme to Retro 95 forces wallpaper `retro-teal`; leaving Retro 95 from `retro-teal` restores `golden-ring`; other wallpapers stay. Accent remains selected but the Settings accent row is hidden in Retro 95; the desktop accent is navy.
- Window state is written by `WindowProvider` on every state change, including drag/resize/focus/close. That means frequent localStorage writes during dragging/resizing; quota errors are ignored. Notes write their array on every notes state change (no debounce). Paint has no autosave.
- Settings "Reset Window Layout" dispatches `RESET_WINDOWS` with current innerWidth/innerHeight; windows return to defaults, notes/theme remain. Start Power has the same plus replay boot/clear data.
- "Clear Saved Data" removes exactly `retroos_windows_v1`, `retroos_system_v1`, and `retroos_notes_v1`, then reloads. There is no confirm. After reload: default theme/wallpaper/accent/music widget, default windows (Files/Terminal/Notes open), Home on mobile, boot screen. Notes/music playback state/window boxes are gone.
- No export/import/backup; editing localStorage in DevTools is the only manual recovery. Quota/private-mode failures are mostly swallowed, so features may silently not persist.

### 19.4 Mini-app flows (summary)

- **Notes**: create/rename/delete notes, text mode, checklist add/toggle/delete, active-note switching. Notes live in one global array under `retroos_notes_v1`; each change is serialized. Reload restores them. No rich text/attachments/conflict sync.
- **Files**: virtual `FILE_SYSTEM` tree; sidebar locations, breadcrumb, back/forward, search, tiles, preview pane; file/folder actions include opening apps, setting wallpaper from Pictures previews, and simulated archive/metadata. No real filesystem reads/writes, rename/delete/upload, or file history. Search filters the current view/list rather than crawling the whole disk.
- **Paint**: canvas pointer drawing with brush/eraser/colors/shapes/fill, undo/redo, clear, and "Export PNG" via canvas `toDataURL` + anchor download. No autosave/backend; the canvas is remounted/lost on app switch/reload. Clear/background behavior is as implemented in `PaintApp.jsx` (not transparent by default).
- **Terminal**: virtual shell; commands (`help`, `ls`, `open`, `theme`, `matrix`, `meofetch`, `roast`, etc.), tabbed sessions, matrix canvas, easter eggs. No real process/PTY/network; `open` opens a window, `theme` changes the theme. Tabs/command history are app-local and lost on switch/reload; matrix canvas is not resized on viewport changes.
- **Browser**: static `PAGES` for `retroos://home|docs|projects`; address normalization/trim/lowercase/prepend scheme; bookmarks; cards launch apps. No network, real navigation history/back/new tabs, or persistent bookmarks; closing the window loses URL/page. Unknown URLs show a fallback page.
- **Calculator**: button grid + global keyboard input, expression/result display, operations/percent/sign/clear/backspace; no persistence or complex expression engine. Keyboard handling is global, so focus/modifier edge cases can differ from a dedicated calculator.
- **Settings**: change theme/wallpaper/accent/music visibility, replay boot, reset windows, clear data; all global and immediate. No settings for sound (though `soundEnabled` exists in storage), font size, or shortcuts.

### 19.5 Mobile end-to-end

Boot → Home (hero time/date + 7 app cards) → tap app → full-screen app view → switch via Home/Files/Notes/Terminal tabs or More drawer. Home/drawer show all 7; the main tabbar shows only the first three `showOnMobileBar` apps plus More. Opening Settings goes through Home/More, not the main three. Theme/wallpaper changes apply globally and persist; notes persist. Files/Paint/Terminal/Browser/Calculator app-local state is discarded when leaving; returning starts that app fresh (except global data). No window controls, app-state restoration, gestures, or music widget. The desktop window layout/storage is untouched by mobile use, so switching to desktop restores whatever boxes/focus were last saved (including windows that were open before narrowing the viewport).
---

## 20. Adding a new mini-app (extension guide)

The desktop and mobile shells are registry-driven, but windows and rendering are not fully automatic. To add a real app, update five integration points; missing one produces a silent no-op or a blank window.

### 20.1 Create the component

Create `src/app/MyApp.jsx` and export a default/function component, e.g.:

```jsx
import { useState } from "react";

export function MyApp() {
  const [value, setValue] = useState("");
  return (
    <div className="myapp-app">
      <header className="myapp-toolbar">
        <h1>My App</h1>
        <button type="button" onClick={() => setValue("")}>Clear</button>
      </header>
      <textarea value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  );
}
```

Apps are rendered inside `.window-body`, so use a height of 100% and internal flex/overflow. They do **not** receive the window object, dimensions, or a win prop. If you need global state, use `SystemContext`/`WindowContext`; if you need your own window geometry, the current architecture does not pass it (you would have to extend `App.jsx`/the renderer).

### 20.2 Register the app

Add an entry to `APP_REGISTRY` in `src/data/apps.js`, in the desired desktop/mobile order:

```js
{
  id: "myapp",
  title: "My App",
  shortTitle: "App",
  description: "Short description for Start search",
  icon: "myapp",
  pinnedStart: false,
  pinnedDock: false,
  showOnMobileBar: false,
  badgeColor: "#8899aa",
}
```

Effects of the flags:

- `pinnedStart`: appears in Start → Home; Start → Apps always lists every app.
- `pinnedDock`: appears in the taskbar dock even when closed; unpinned apps appear only while open.
- `showOnMobileBar`: eligible for the mobile tabbar, but the tabbar uses only the first three matching apps (Files/Notes/Terminal). If you add a fifth, it will appear in Home/drawer, not the main tabbar.
- `badgeColor`: currently **not consumed** by any UI code; it is metadata only. Ignore it unless you add badge rendering.
- `DESKTOP_ICONS` is separate. Add `{ id, label, icon, appId, folder? }` only if you want a desktop shortcut. For a Files shortcut, `folder` sets the initial Files folder via `setFilesTargetFolder`.

### 20.3 Add the initial window state

In `src/context/windowReducer.js`, add a key inside the returned `windows` object of `createInitialWindowState`. Without this, `OPEN_WINDOW` finds no window and returns the current state unchanged, so clicking the app does nothing.

```js
myapp: {
  id: "myapp",
  title: "My App",
  isOpen: false,
  isMinimized: false,
  isMaximized: false,
  x: Math.round(safeW * 0.3),
  y: 120,
  width: 520,
  height: 420,
  minWidth: 380,
  minHeight: 300,
  zIndex: 0,
},
```

The window title comes from this reducer object, not from `APP_REGISTRY.title`, so keep them consistent. `safeW`/`safeH` are available in `createInitialWindowState` (it enforces minimum 960×620 for layout math). `topZIndex` starts at 3; a closed new window at `zIndex: 0` is fine. If you want it open at boot, set `isOpen: true`, but that changes the first-run desktop. Existing users with an old saved state get this default merged in when the id is missing; old ids not in defaults are ignored.

### 20.4 Add the render case and icon

In `src/App.jsx`:

```jsx
import { MyApp } from "./app/MyApp";

function renderAppContent(id) {
  switch (id) {
    // ...
    case "myapp":
      return <MyApp />;
    default:
      return null;
  }
}
```

In `src/components/Icons.jsx`, add a `case "myapp"` to `AppIcon` before the default fallback (which renders a folder). The icon receives `size` and `className`; use a 40×40 viewBox like the others. If the icon is missing, `AppIcon` silently falls back to a folder, which is a common “why is it a folder?” bug.

If the app needs system/toolbar icons, add cases to `SystemIcon` too; that is separate from app icons.

### 20.5 Style it

Add styles to `src/styles/apps.css`, preferably prefixed `.myapp-`, using theme tokens (`var(--glass-bg-soft)`, `var(--glass-divider)`, `var(--text-main)`, `var(--text-muted)`, `var(--os-accent)`, `var(--radius-sm)`) rather than hardcoded light/dark colors. Add `.theme-retro95 .myapp-*` overrides if the app must look native in Retro 95. Add a `max-width: 767px` rule only if the app needs a mobile-specific layout; `apps.css` currently has one shared mobile media query.

### 20.6 Verify

- `npm run build` and `npm run lint`.
- Launch from Start (Home/Apps), desktop icon (if added), dock (if pinned/open), and mobile Home/drawer. Check that the window appears and is not blank.
- Open/close/minimize/restore/maximize/resize; drag it; reload and confirm the box/open state persists (old saves merge the new default).
- Switch mobile apps and return: global data persists, app-local state resets as designed.
- Switch to Retro 95 and back; check contrast/bevels and that accent behavior is expected.
- Add app data to `FILES`/`DESKTOP_ICONS`/Start search expectations if the app should be discoverable from those surfaces. Run `clearAllSavedData` to test defaults.

---

## 21. Verification, limitations, and next steps

### 21.1 Current verification (run during this pass)

- `npm run build` — passes. Vite 8.4.4, 45 modules, 648 ms:
  - `dist/index.html` 0.48 kB (0.31 gzip)
  - `dist/assets/wallpaper-*.png` 1,577.74 kB
  - `dist/assets/index-*.css` 32.19 kB (6.60 gzip)
  - `dist/assets/index-*.js` 293.48 kB (89.02 gzip)
- `npm run lint` (oxlint) — passes with 2 warnings, both `react(only-export-components)`:
  - `src/context/WindowContext.jsx:104`
  - `src/context/SystemContext.jsx:109`
  These are Fast Refresh warnings because context modules also export hooks; not build errors.
- No test script/test suite exists (`package.json` has dev/build/lint/preview only). Verification is manual plus build/lint. `npm run preview` can serve the production build.

### 21.2 Manual checklist

1. Boot, skip/click through, replay boot, confirm Start closes and timing.
2. Drag/resize/maximize/restore/minimize/close/reopen windows; confirm z-order/focus and saved boxes after reload.
3. Switch Modern/Retro 95, choose all wallpapers/accents, toggle Music Widget, reset layout; reload and confirm `retroos_system_v1`.
4. Create/edit/delete Notes and checklist items; reload; confirm `retroos_notes_v1`.
5. Paint: draw, undo/redo, clear, export PNG; switch apps/reload and confirm canvas resets (expected no autosave).
6. Terminal: help/ls/open/theme/matrix/meofetch/roast, tab add/close, clear; confirm simulated behavior and no real execution.
7. Files: navigate/back/forward/search/preview, set wallpaper from Pictures; confirm virtual data and wallpaper change.
8. Browser: home/docs/projects, unknown URL, bookmarks, card launches; confirm no network/history.
9. Calculator: buttons and keyboard, operations/errors; confirm no persistence.
10. Mobile at 375/390/430/767/768px: Home grid, main tabs, More drawer, Settings via Home/More, app switching, no desktop chrome; check 768px switches to desktop.
11. Clear Saved Data from Settings/Start; confirm reload to defaults and notes/windows/system gone.
12. Build preview and check console/network for missing assets; the 1.5MB wallpaper is the largest asset.

### 21.3 Known limitations/quirks

- **Simulation only**: no backend, real filesystem, real networking, real audio/MP3 playback, or OS integration. Browser pages, terminal commands, Files data, Paint canvas, and Music UI are frontend state.
- **MusicWidget**: no sound despite the play UI; `audioRef` is always null and the “synthesized pad” comment is false. Starts at 84s, playback is a timer, scrubbing while paused works, and all playback state resets on reload. Hidden on Retro 95 and mobile.
- **Mobile**: app-local state is lost on every switch/reload; `activeMobileApp` is not persisted; Settings is not one of the first three tabbar apps; no gestures/window management/music widget. Narrowing to desktop restores saved desktop window boxes/focus, but mobile apps have no window state.
- **Window manager**: single bottom-right resize handle (no 8-corner/edge), no snap/tiling/zen mode/Alt-Tab/taskbar window list. Drag can leave the window partially off the left edge (x ≥ −180); y is clamped above the taskbar. Maximize does not mutate the stored box, so Restore returns to the previous non-maximized box. Focus/minimize/close are standard; closing is not destructive to app data (except apps with no persistence).
- **Paint**: no autosave/backend; undo stack is memory-only and bounded by implementation; export is a client-side PNG download. Clear/background/eraser behavior is whatever `PaintApp.jsx` implements (not a true transparent layer by default).
- **Terminal**: tabs/input/history are app-local; matrix canvas has no resize observer; commands are not real; `open`/`theme` are handled by the virtual shell. Some edge cases (history index on tab switch, close button nested markup, theme argument casing) exist.
- **Files**: virtual/static tree; no rename/delete/upload/create/real file history; search is a filtered view, not a filesystem crawl; previews are text/metadata/actions. Wallpaper actions work through `setWallpaper`.
- **Browser**: static pages; no real URL parsing/history/back/new tabs/network refresh; unknown URLs fallback; state is per window mount. Address normalization is intentionally simple (trim/lowercase/prepend `retroos://`).
- **Calculator**: global keyboard listener/button focus interactions can have edge cases; no persistence; expression evaluation is limited to the implemented operations.
- **Persistence/errors**: localStorage writes are best-effort (quota/private mode swallowed); corrupted JSON falls back per context; there is no schema versioning/migration/import/export. Clearing data has no confirmation. `badgeColor` is unused, and `src/App.css` is unused Vite scaffold.
- **Accessibility/performance**: not a formal WCAG audit; icon-only controls mostly have `aria-label`/`title`, but canvas/terminal/matrix interactions are not fully keyboard/screen-reader modeled, and the Start menu does not implement focus trapping. The app bundles everything (no code splitting), uses a 1.5MB wallpaper, writes localStorage frequently during window drag/resize and notes changes, and uses interval timers for clock/music/matrix. Fine for an MVP/demo, not a production OS.

### 21.4 Safe next improvements

- Add Vitest + React Testing Library for reducer/window, notes, files search, browser normalization, and music timer logic; add `npm test`.
- Real audio via `<audio>`/Web Audio, or remove the fake-play UI; persist playback optionally.
- 8-corner/edge resize, snap layouts, taskbar window list/Alt-Tab, focus trap/ARIA for Start menu, mobile gestures and app-state restoration.
- Versioned localStorage schemas/migrations and export/import; avoid writing full window state on every pointer pixel (throttle/rAF or only commit on pointerup).
- Code-split routes/apps, lazy-load heavy apps, optimize the 1.5MB wallpaper, and add an offline/PWA manifest if needed.
- Replace unused `App.css`/`badgeColor`, add real tests/CI, and consider a backend only if real files/network/audio are required.

---

## 22. Appendix: glossary and quick reference

### 22.1 Glossary

- **Window manager / reducer**: central state for each app window’s box, open/minimized/maximized flags, z-index, and top z. `windowReducer.js` handles actions; `WindowContext.jsx` exposes `openWindow`, `closeWindow`, `minimizeWindow`, `toggleMaximize`, `focusWindow`, `toggleDockWindow`, `moveWindow`, `resizeWindow`, `resetWindows`.
- **Context provider**: `SystemProvider` holds theme/wallpaper/accent/music visibility/session UI and persistence; `WindowProvider` holds windows/persistence. `App` composes them.
- **Custom hook**: reusable behavior such as `useClock` (time/date), `useMediaQuery` (mobile breakpoint), `useDraggable`/`useResizable` (pointer drag/resize with window-level listeners).
- **Pointer events**: `pointerdown/move/up/cancel` are used instead of mouse events for mouse/touch/pen; listeners attach to `window` during a drag/resize so the gesture continues outside the element. `setPointerCapture` is not used here.
- **z-index/topZIndex**: windows are absolutely/fixed positioned; focus raises z to `topZIndex + 1`; `topZIndex` is the highest. The focused window is the one with that z and not minimized.
- **CSS variables/tokens**: theme colors/radii/shadows on `.theme-*`; `--os-accent`/`--os-accent-soft` are set inline by `App` (navy in Retro 95). `--glass-*`, `--text-*`, `--radius-*` are theme tokens.
- **Glassmorphism**: translucent background + `backdrop-filter: blur(...)` + subtle border/shadow; Retro 95 disables blur and uses opaque beveled gray.
- **localStorage keys**: `retroos_windows_v1` (window state), `retroos_system_v1` (theme/wallpaper/accent/music visibility/soundEnabled), `retroos_notes_v1` (notes array). All are versioned with `_v1` and removed together by Clear Saved Data.
- **PAGES / FILE_SYSTEM / APP_REGISTRY / TRACKS / WALLPAPERS / ACCENTS**: static frontend data. `PAGES` is browser routes, `FILE_SYSTEM` is the virtual file tree, `APP_REGISTRY` is app metadata/display flags, `TRACKS` is music metadata, `WALLPAPERS`/`ACCENTS` are theme options.
- **ImageData / canvas export**: Paint uses a 2D canvas and `toDataURL("image/png")` for export; no server/ImageMagick. Matrix uses a canvas for animated text.
- **StrictMode**: React dev double-invocation of initializers/effects; effects clean up intervals/listeners, so it should not duplicate timers in production.
- **Data URL**: a MIME-encoded string used for the Paint PNG download (`download` attribute); not a network upload.

### 22.2 Quick values

- Mobile breakpoint: `max-width: 767px` (mobile shell); 768px and up is desktop.
- Desktop default open windows: Files, Terminal, Notes (closed: Settings, Paint, Calculator, Browser). Window defaults are computed from viewport, with minimum layout 960×620.
- Themes: `dark-glass` (default), `retro95`. Wallpapers: `golden-ring` (image), `obsidian-aurora`, `cyber-dusk`, `deep-ocean` (gradients), `retro-teal` (solid #008080). Accents: `amber`, `emerald`, `sky`, `violet`.
- Music tracks: 3 (236s, 252s, 208s); widget starts at elapsed 84s, paused, no audio. Desktop position top 66/right 24, width 266; hidden Retro 95.
- Files shortcuts: This PC → `files`/`This PC`; My Files → `files`/`Home`; Recycle Bin → `files`/`Recycle Bin`.
- Start menu user is hardcoded as “Ali Ibrahim / Good afternoon!”; power panel has Restart Boot, Reset Window Positions, Clear Saved Data & Reload.
- Build output sizes: JS ~293 kB (89 kB gzip), CSS ~32 kB (6.6 kB gzip), wallpaper ~1.58 MB; 45 modules.

### 22.3 Reading map

- Architecture/state: `src/App.jsx`, `src/context/SystemContext.jsx`, `src/context/WindowContext.jsx`, `src/context/windowReducer.js`.
- Hooks: `src/hooks/useClock.js`, `useMediaQuery.js`, `useDraggable.js`, `useResizable.js`.
- Shell: `src/components/TopBar.jsx`, `Taskbar.jsx`, `StartMenu.jsx`, `Window.jsx`, `BootScreen.jsx`, `MobileShell.jsx`, `MusicWidget.jsx`, `Icons.jsx`.
- Apps: `src/app/{FilesApp,TerminalApp,NotesApp,SettingsApp,PaintApp,CalculatorApp,BrowserApp}.jsx`.
- Data: `src/data/{apps,filesystem,wallpapers}.js`; styling: `src/styles/{themes,apps}.css` + `src/index.css`.
- Entry/build: `src/main.jsx`, `index.html`, `vite.config.js`, `package.json`.

### 22.4 Demo script (short)

1. Load: let boot finish; point out Files/Terminal/Notes windows and the ring wallpaper.
2. Drag Terminal across the ring, resize from the corner, maximize/restore; open Paint and draw/export.
3. Open Terminal, run `help`, `matrix`, `meofetch`, `open settings`, `theme retro`; switch theme and wallpaper.
4. Add a checklist in Notes, reload, confirm persistence; open Settings, reset windows, clear data if desired.
5. Narrow to phone width: show Home, More drawer, launch Paint/Notes/Browser; explain that app-local state resets on switch while notes/settings persist.
