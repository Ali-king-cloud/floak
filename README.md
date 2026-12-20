<div align="center">

<!-- Animated Header Banner --> <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000080,50:1E3A5F,100:0F172A&height=210&section=header&text=Floak&fontSize=76&fontColor=FFFFFF&fontAlignY=38&animation=fadeIn&desc=A%20Retro-Inspired%20Web%20Operating%20System%20Built%20with%20React%20%26%20Vite&descAlignY=62&descSize=18" width="100%" alt="Floak OS Banner" />

<!-- Animated Typing Subtitle --> <a href="https://github.com/Ali-king-cloud/floak"> <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&duration=3000&pause=1000&color=1E3A5F&center=true&vCenter=true&width=720&lines=Browser-Based+Desktop+OS+Powered+by+React+19;Draggable+%26+Resizable+Window+Management;7+Built-in+Apps%3A+Files,+Terminal,+Paint+%26+More;Switchable+Themes+(Including+retro95)+%26+Wallpapers;Responsive+Desktop+%26+Mobile+Shell+Experience" alt="Typing SVG" /> </a>

<br />

<!-- Tech & Project Badges --> <p> <img src="https://img.shields.io/badge/React-%5E19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" /> <img src="https://img.shields.io/badge/Vite-%5E8.4.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /> <img src="https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" /> <img src="https://img.shields.io/badge/CSS3-Custom%20Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" /> <img src="https://img.shields.io/badge/Oxlint-%5E1.97.0-00C7B7?style=for-the-badge" alt="Oxlint" /> </p>

<p> <img src="https://img.shields.io/badge/languages-CSS%2053.5%25%20%7C%20JS%2042.7%25%20%7C%20HTML%203.8%25-informational?style=flat-square" alt="Languages" /> <img src="https://img.shields.io/badge/state-Context%20API%20%2B%20Reducer-blueviolet?style=flat-square" alt="State Management" /> <img src="https://img.shields.io/badge/layout-Desktop%20%26%20Mobile%20Shell-teal?style=flat-square" alt="Responsive Layout" /> </p>

<p> <a href="#-visual-preview">Preview</a> • <a href="#-built-in-applications">Apps</a> • <a href="#-key-features">Features</a> • <a href="#-architecture">Architecture</a> • <a href="#-window-management-lifecycle">Window Manager</a> • <a href="#-getting-started">Getting Started</a> </p>

</div>

## 📖 Overview

**Floak** (`retro-os`) is a browser-based, retro-inspired operating system built with **React 19**, **Vite 8**, and **Vanilla CSS** (with custom properties). It recreates a classic desktop environment right in the browser—complete with a boot screen, top bar, start menu, taskbar, draggable/resizable windows, a music widget, theming (`retro95`), 7 built-in applications, and a dedicated mobile shell for smaller viewports.

## 🖼 Visual Preview

<div align="center">

<table> <tr> <td align="center" width="55%"> <img src="retro-os/src/assets/wallpaper.png" width="420" alt="Floak OS Desktop Wallpaper" /><br /> <sub><b>Default Desktop Wallpaper</b></sub> </td> <td align="center" width="45%"> <img src="retro-os/src/assets/hero.png" width="300" alt="Floak OS Hero Asset" /><br /> <sub><b>Project Visual Asset</b></sub> </td> </tr> </table>

</div>

## 🧰 Built-in Applications

| Application | Component | Description | 
| ----- | ----- | ----- | 
| **📁 Files** | `FilesApp.jsx` | Browse virtual directories powered by `src/data/filesystem.js` | 
| **💻 Terminal** | `TerminalApp.jsx` | Interactive terminal-style window inside the OS | 
| **📝 Notes** | `NotesApp.jsx` | Lightweight note-taking app | 
| **⚙️ Settings** | `SettingsApp.jsx` | Theme switching, wallpapers, and accent color customization | 
| **🎨 Paint** | `PaintApp.jsx` | Built-in drawing canvas application | 
| **🧮 Calculator** | `CalculatorApp.jsx` | Everyday calculator utility | 
| **🌐 Browser** | `BrowserApp.jsx` | In-OS browser window | 

## ✨ Key Features

<table>
<tr>
<td width="50%" valign="top">
<h3>🖥️ Full Desktop Shell</h3>
<ul>
<li>Animated startup sequence via <code>BootScreen.jsx</code></li>
<li>Desktop icons (<code>DesktopIcon.jsx</code>) & <code>TopBar.jsx</code></li>
<li><code>StartMenu.jsx</code>, <code>Taskbar.jsx</code> & live system clock (<code>useClock.js</code>)</li>
<li>Built-in <code>MusicWidget.jsx</code> & custom SVG icon set (<code>Icons.jsx</code>)</li>
</ul>
</td>
<td width="50%" valign="top">
<h3>🪟 Window Management</h3>
<ul>
<li>Open, close, and minimize windows dynamically</li>
<li>Focus ordering managed with <code>zIndex</code> / <code>topZIndex</code></li>
<li>Smooth drag-and-drop via <code>useDraggable.js</code></li>
<li>Edge/corner resizing via <code>useResizable.js</code></li>
</ul>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<h3>🎨 Themes & Personalization</h3>
<ul>
<li>Multiple themes including classic <code>retro95</code> (<code>#000080</code> accent override)</li>
<li>Selectable image and background-style wallpapers (<code>wallpapers.js</code>)</li>
<li>CSS custom property theming (<code>--os-accent</code>, <code>--os-accent-soft</code>)</li>
</ul>
</td>
<td width="50%" valign="top">
<h3>📱 Responsive Mobile Shell</h3>
<ul>
<li>Automatic layout switch via <code>useMediaQuery('(max-width: 767px)')</code></li>
<li>Dedicated touch-friendly <code>MobileShell.jsx</code> for phones & narrow screens</li>
<li>Fast ES Module builds powered by Vite 8 & Oxlint</li>
</ul>
</td>
</tr>
</table>

## 🏗 Architecture

Floak separates **system state**, **window state**, **custom hooks**, **static data**, and **UI components** using React's Context API and reducer pattern—with zero external state-management libraries.

```
flowchart TB
    Entry["main.jsx / App.jsx"] --> Boot["BootScreen"]
    Boot --> Providers["Context Providers\n(SystemContext + WindowContext / windowReducer)"]

    Providers --> MQ{"useMediaQuery\n(max-width: 767px)"}
    MQ -->|Desktop| DesktopShell["Desktop Shell\n(TopBar, DesktopIcon, StartMenu,\nTaskbar, MusicWidget, Window)"]
    MQ -->|Mobile| MobileShell["MobileShell"]

    subgraph Hooks["Custom Hooks"]
        H1["useClock"]
        H2["useDraggable"]
        H3["useResizable"]
        H4["useMediaQuery"]
    end

    subgraph Data["Static & Virtual Data"]
        D1["apps.js"]
        D2["filesystem.js"]
        D3["wallpapers.js"]
    end

    subgraph Apps["Built-in Apps (src/app/)"]
        A1["FilesApp"]
        A2["TerminalApp"]
        A3["NotesApp"]
        A4["SettingsApp"]
        A5["PaintApp"]
        A6["CalculatorApp"]
        A7["BrowserApp"]
    end

    DesktopShell --> Hooks
    DesktopShell --> Apps
    MobileShell --> Apps
    Providers --> Data

```

## 🪟 Window Management Lifecycle

```
flowchart LR
    Action([User Action]) --> Dispatch["Dispatch to windowReducer\n(WindowContext.jsx)"]

    Dispatch -->|Open App| Create["Mount Window\n& Assign topZIndex"]
    Dispatch -->|Click / Focus| Focus["Increment topZIndex\n& Bring Window to Front"]
    Dispatch -->|Minimize| Min["Hide Window Body\n(Keep Active in Taskbar)"]
    Dispatch -->|Drag / Resize| Geom["Update Position / Size\n(useDraggable / useResizable)"]
    Dispatch -->|Close| Close["Remove Window Instance\nfrom Active State"]

    Create --> Render([Updated Desktop State])
    Focus --> Render
    Min --> Render
    Geom --> Render
    Close --> Render

```

## 📂 Project Structure

```
floak/
├── README.md
└── retro-os/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .oxlintrc.json
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── app/
        │   ├── BrowserApp.jsx
        │   ├── CalculatorApp.jsx
        │   ├── FilesApp.jsx
        │   ├── NotesApp.jsx
        │   ├── PaintApp.jsx
        │   ├── SettingsApp.jsx
        │   └── TerminalApp.jsx
        ├── assets/
        │   ├── hero.png
        │   ├── react.svg
        │   ├── vite.svg
        │   └── wallpaper.png
        ├── components/
        │   ├── BootScreen.jsx
        │   ├── DesktopIcon.jsx
        │   ├── Icons.jsx
        │   ├── MobileShell.jsx
        │   ├── MusicWidget.jsx
        │   ├── StartMenu.jsx
        │   ├── Taskbar.jsx
        │   ├── TopBar.jsx
        │   └── Window.jsx
        ├── context/
        │   ├── SystemContext.jsx
        │   ├── WindowContext.jsx
        │   └── windowReducer.js
        ├── data/
        │   ├── apps.js
        │   ├── filesystem.js
        │   └── wallpapers.js
        ├── hooks/
        │   ├── useClock.js
        │   ├── useDraggable.js
        │   ├── useMediaQuery.js
        │   └── useResizable.js
        ├── styles/
        │   ├── apps.css
        │   └── themes.css
        ├── App.css
        ├── App.jsx
        ├── index.css
        └── main.jsx

```

## 🛠 Tech Stack

| Category | Technology / Package | Version | Purpose | 
| ----- | ----- | ----- | ----- | 
| **UI Library** | `react` / `react-dom` | `^19.3.1` | Component rendering & hooks | 
| **Build Tool** | `vite` | `^8.4.3` | Dev server, HMR & production builds | 
| **React Plugin** | `@vitejs/plugin-react` | `^6.3.1` | Vite React integration | 
| **Linter** | `oxlint` | `^1.97.0` | Fast JavaScript/JSX linting | 
| **Type Defs** | `@types/react` / `@types/react-dom` | `^19.3.3` / `^19.3.0` | Editor type support | 
| **Styling** | Vanilla CSS | — | Custom properties (`--os-accent`, `--os-accent-soft`) & themes | 
| **State** | Context API + `useReducer` | Built-in | System & window manager state | 

## 🚀 Getting Started

The Vite application lives inside the `retro-os/` subdirectory.

```
# 1. Clone the repository
git clone https://github.com/Ali-king-cloud/floak.git
cd floak/retro-os

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev

# 4. Run linter and build for production
npm run lint
npm run build

# 5. Preview the production build locally
npm run preview

```

### Available Scripts

| Command | Action | 
| ----- | ----- | 
| `npm run dev` | Starts Vite development server with hot reload | 
| `npm run build` | Compiles production bundle via Vite | 
| `npm run lint` | Runs Oxlint checks across the codebase | 
| `npm run preview` | Serves the production build locally | 

## 🤝 Contributing

1. Fork the repository

2. Create a feature branch (`git checkout -b feature/your-app-or-theme`)

3. Commit your changes (`git commit -m "feat: add new feature"`)

4. Push to the branch (`git push origin feature/your-app-or-theme`)

5. Open a Pull Request

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:1E3A5F,100:000080&height=120&section=footer" width="100%" alt="Floak Footer Banner" />

<sub>Built with React 19, Vite & Vanilla CSS • Maintained by <a href="https://github.com/Ali-king-cloud">@Ali-king-cloud</a></sub>

</div>
