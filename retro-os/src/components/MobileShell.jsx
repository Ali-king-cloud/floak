import { useState } from "react";
import { APP_REGISTRY } from "../data/apps";
import { useClock } from "../hooks/useClock";
import { useSystem } from "../context/SystemContext";
import { AppIcon, RetroLogo, SystemIcon } from "./Icons";

export function MobileShell({ renderApp }) {
  const { time, date } = useClock();
  const { activeMobileApp, setActiveMobileApp } = useSystem();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const barApps = APP_REGISTRY.filter((app) => app.showOnMobileBar);
  const currentApp = APP_REGISTRY.find((app) => app.id === activeMobileApp);

  const openMobile = (id) => {
    setActiveMobileApp(id);
    setDrawerOpen(false);
  };

  return (
    <div className="mobile-shell">
      <header className="mobile-header">
        <button
          type="button"
          className="mobile-brand"
          onClick={() => openMobile("home")}
        >
          <RetroLogo size={18} />
          <span>{currentApp ? currentApp.title : "RetroOS"}</span>
        </button>
        <div className="mobile-clock">
          <span>{time}</span>
        </div>
      </header>

      <main className="mobile-stage">
        {activeMobileApp === "home" || !currentApp ? (
          <div className="mobile-home">
            <div className="mobile-hero">
              <div className="mobile-hero-time">{time}</div>
              <div className="mobile-hero-date">{date} · RetroOS Mobile</div>
            </div>
            <div className="mobile-grid">
              {APP_REGISTRY.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="mobile-app-card"
                  onClick={() => openMobile(app.id)}
                >
                  <AppIcon name={app.icon} size={38} />
                  <span>{app.shortTitle}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mobile-app-view">{renderApp(currentApp.id)}</div>
        )}

        {drawerOpen && (
          <div className="mobile-drawer" onClick={() => setDrawerOpen(false)}>
            <div className="mobile-drawer-sheet" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-drawer-title">All Apps</div>
              <div className="mobile-grid">
                {APP_REGISTRY.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    className="mobile-app-card"
                    onClick={() => openMobile(app.id)}
                  >
                    <AppIcon name={app.icon} size={32} />
                    <span>{app.shortTitle}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="mobile-tabbar" aria-label="Mobile App Switcher">
        <button
          type="button"
          className={`mobile-tab ${activeMobileApp === "home" ? "is-active" : ""}`}
          onClick={() => openMobile("home")}
        >
          <SystemIcon name="home" size={18} />
          <span>Home</span>
        </button>

        {barApps.slice(0, 3).map((app) => (
          <button
            key={app.id}
            type="button"
            className={`mobile-tab ${activeMobileApp === app.id ? "is-active" : ""}`}
            onClick={() => openMobile(app.id)}
          >
            <AppIcon name={app.icon} size={20} />
            <span>{app.shortTitle}</span>
          </button>
        ))}

        <button
          type="button"
          className={`mobile-tab ${drawerOpen ? "is-active" : ""}`}
          onClick={() => setDrawerOpen((d) => !d)}
        >
          <SystemIcon name="grid" size={18} />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
