import { APP_REGISTRY } from "../data/apps";
import { useSystem } from "../context/SystemContext";
import { useWindows } from "../context/WindowContext";
import { useClock } from "../hooks/useClock";
import { AppIcon, RetroLogo, SystemIcon } from "./Icons";

export function Taskbar() {
  const { state, toggleDockWindow } = useWindows();
  const { isStartMenuOpen, setIsStartMenuOpen, theme } = useSystem();
  const { time, date } = useClock();

  // Show pinned apps + any currently open unpinned apps
  const dockApps = APP_REGISTRY.filter(
    (app) => app.pinnedDock || state.windows[app.id]?.isOpen
  );

  return (
    <footer className="taskbar" onClick={(e) => e.stopPropagation()}>
      <div className="taskbar-left">
        <button
          type="button"
          className={`start-trigger ${isStartMenuOpen ? "is-active" : ""}`}
          onClick={() => setIsStartMenuOpen((prev) => !prev)}
        >
          {theme === "retro95" ? (
            <RetroLogo size={14} />
          ) : (
            <SystemIcon name="grid" size={14} />
          )}
          <span>{theme === "retro95" ? "Start" : "Desktop"}</span>
        </button>
      </div>

      <div className="taskbar-dock" role="toolbar" aria-label="App Dock">
        {theme !== "retro95" && (
          <button
            type="button"
            className="dock-item dock-brand"
            title="RetroOS Menu"
            onClick={() => setIsStartMenuOpen((prev) => !prev)}
          >
            <RetroLogo size={20} />
          </button>
        )}

        {dockApps.map((app) => {
          const win = state.windows[app.id];
          const isOpen = Boolean(win?.isOpen);
          const isActive = isOpen && !win?.isMinimized && win?.zIndex === state.topZIndex;
          return (
            <button
              key={app.id}
              type="button"
              className={`dock-item ${isOpen ? "is-open" : ""} ${isActive ? "is-active" : ""}`}
              title={app.title}
              onClick={() => {
                setIsStartMenuOpen(false);
                toggleDockWindow(app.id);
              }}
            >
              <AppIcon name={app.icon} size={theme === "retro95" ? 18 : 24} />
              {theme === "retro95" && (
                <span className="dock-item-label">{app.shortTitle}</span>
              )}
              {theme !== "retro95" && isOpen && (
                <span
                  className={`dock-indicator ${win.isMinimized ? "is-minimized" : ""}`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="taskbar-right">
        <div className="taskbar-tray-icons">
          <SystemIcon name="wifi" size={13} />
          <SystemIcon name="volume" size={13} />
          <SystemIcon name="battery" size={14} />
        </div>
        <div className="taskbar-clock">
          <span className="taskbar-time">{time}</span>
          <span className="taskbar-date">{date}</span>
        </div>
      </div>
    </footer>
  );
}
