import { DESKTOP_ICONS, APP_REGISTRY } from "./data/apps";
import { getAccentById, getWallpaperById } from "./data/wallpapers";
import { SystemProvider, useSystem } from "./context/SystemContext";
import { WindowProvider, useWindows } from "./context/WindowContext";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { TopBar } from "./components/TopBar";
import { DesktopIcon } from "./components/DesktopIcon";
import { Taskbar } from "./components/Taskbar";
import { StartMenu } from "./components/StartMenu";
import { MusicWidget } from "./components/MusicWidget";
import { Window } from "./components/Window";
import { BootScreen } from "./components/BootScreen";
import { MobileShell } from "./components/MobileShell";
import { FilesApp } from "./app/FilesApp";
import { TerminalApp } from "./app/TerminalApp";
import { NotesApp } from "./app/NotesApp";
import { SettingsApp } from "./app/SettingsApp";
import { PaintApp } from "./app/PaintApp";
import { CalculatorApp } from "./app/CalculatorApp";
import { BrowserApp } from "./app/BrowserApp";

function renderAppContent(id) {
  switch (id) {
    case "files":
      return <FilesApp />;
    case "terminal":
      return <TerminalApp />;
    case "notes":
      return <NotesApp />;
    case "settings":
      return <SettingsApp />;
    case "paint":
      return <PaintApp />;
    case "calculator":
      return <CalculatorApp />;
    case "browser":
      return <BrowserApp />;
    default:
      return null;
  }
}

function RetroOSDesktop() {
  const {
    theme,
    wallpaper,
    accent,
    setIsStartMenuOpen,
    setFilesTargetFolder,
    selectedDesktopIcon,
    setSelectedDesktopIcon,
  } = useSystem();
  const { state, openWindow } = useWindows();
  const isMobile = useMediaQuery("(max-width: 767px)");

  const wp = getWallpaperById(wallpaper);
  const acc = getAccentById(accent);

  const wallpaperStyle =
    wp.type === "image"
      ? { backgroundImage: `url(${wp.src})`, backgroundSize: "cover", backgroundPosition: "center" }
      : { background: wp.background };

  const cssVars = {
    "--os-accent": theme === "retro95" ? "#000080" : acc.color,
    "--os-accent-soft": theme === "retro95" ? "#000080" : acc.soft,
  };

  return (
    <div
      className={`retro-os-root theme-${theme}`}
      style={{ ...wallpaperStyle, ...cssVars }}
      onClick={() => {
        setIsStartMenuOpen(false);
        setSelectedDesktopIcon(null);
      }}
    >
      {theme !== "retro95" && <div className="wallpaper-vignette" aria-hidden="true" />}

      {isMobile ? (
        <MobileShell renderApp={renderAppContent} />
      ) : (
        <>
          <TopBar />

          <main className="desktop-workspace">
            <div className="desktop-icons-col">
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
            </div>

            <MusicWidget />

            {APP_REGISTRY.map((app) => {
              const win = state.windows[app.id];
              if (!win || !win.isOpen) return null;
              return (
                <Window
                  key={app.id}
                  win={win}
                  icon={app.icon}
                  isFocused={win.zIndex === state.topZIndex && !win.isMinimized}
                >
                  {renderAppContent(app.id)}
                </Window>
              );
            })}

            <StartMenu />
          </main>

          <Taskbar />
        </>
      )}

      <BootScreen />
    </div>
  );
}

export default function App() {
  return (
    <SystemProvider>
      <WindowProvider>
        <RetroOSDesktop />
      </WindowProvider>
    </SystemProvider>
  );
}
