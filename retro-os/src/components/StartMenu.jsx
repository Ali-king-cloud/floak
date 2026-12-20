import { useState } from "react";
import { APP_REGISTRY } from "../data/apps";
import { useSystem } from "../context/SystemContext";
import { useWindows } from "../context/WindowContext";
import { AppIcon, SystemIcon } from "./Icons";

export function StartMenu() {
  const { isStartMenuOpen, setIsStartMenuOpen, replayBoot, clearAllSavedData } = useSystem();
  const { openWindow, resetWindows } = useWindows();
  const [activeTab, setActiveTab] = useState("home");
  const [query, setQuery] = useState("");

  if (!isStartMenuOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filteredApps = APP_REGISTRY.filter((app) => {
    if (trimmed) {
      return (
        app.title.toLowerCase().includes(trimmed) ||
        app.description.toLowerCase().includes(trimmed)
      );
    }
    return activeTab === "home" ? app.pinnedStart : true;
  });

  const handleLaunch = (id) => {
    openWindow(id);
    setIsStartMenuOpen(false);
    setQuery("");
  };

  return (
    <div
      className="start-menu"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label="RetroOS Start Menu"
    >
      <div className="start-menu-header">
        <div className="start-user">
          <div className="start-avatar">
            <SystemIcon name="user" size={22} />
          </div>
          <div>
            <div className="start-user-name">Ali Ibrahim</div>
            <div className="start-user-sub">Good afternoon!</div>
          </div>
        </div>
        <button
          type="button"
          className="start-power-btn"
          title="Replay Boot Screen"
          onClick={replayBoot}
        >
          <SystemIcon name="power" size={16} />
        </button>
      </div>

      <div className="start-menu-body">
        <nav className="start-sidebar">
          <button
            type="button"
            className={`start-nav-btn ${activeTab === "home" ? "is-active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            <SystemIcon name="home" size={15} />
            <span>Home</span>
          </button>
          <button
            type="button"
            className={`start-nav-btn ${activeTab === "apps" ? "is-active" : ""}`}
            onClick={() => setActiveTab("apps")}
          >
            <SystemIcon name="grid" size={15} />
            <span>Apps</span>
          </button>
          <button
            type="button"
            className="start-nav-btn"
            onClick={() => handleLaunch("settings")}
          >
            <SystemIcon name="settings" size={15} />
            <span>Settings</span>
          </button>
          <button
            type="button"
            className={`start-nav-btn ${activeTab === "power" ? "is-active" : ""}`}
            onClick={() => setActiveTab("power")}
          >
            <SystemIcon name="power" size={15} />
            <span>Power</span>
          </button>
        </nav>

        <div className="start-content">
          {activeTab === "power" ? (
            <div className="start-power-panel">
              <div className="start-section-title">Session Controls</div>
              <button
                type="button"
                className="start-action-row"
                onClick={replayBoot}
              >
                <SystemIcon name="refresh" size={15} />
                <span>Restart RetroOS Boot</span>
              </button>
              <button
                type="button"
                className="start-action-row"
                onClick={() => {
                  resetWindows();
                  setIsStartMenuOpen(false);
                }}
              >
                <SystemIcon name="desktop" size={15} />
                <span>Reset Window Positions</span>
              </button>
              <button
                type="button"
                className="start-action-row is-danger"
                onClick={clearAllSavedData}
              >
                <SystemIcon name="trash" size={15} />
                <span>Clear Saved Data &amp; Reload</span>
              </button>
            </div>
          ) : (
            <>
              <div className="start-content-head">
                <span className="start-section-title">
                  {trimmed
                    ? `Results (${filteredApps.length})`
                    : activeTab === "home"
                      ? "Pinned Apps"
                      : "All Apps"}
                </span>
                {!trimmed && activeTab === "home" && (
                  <button
                    type="button"
                    className="start-see-all"
                    onClick={() => setActiveTab("apps")}
                  >
                    See all <SystemIcon name="arrow-right" size={12} />
                  </button>
                )}
              </div>

              {filteredApps.length === 0 ? (
                <div className="start-empty">No apps match &ldquo;{query}&rdquo;</div>
              ) : (
                <div className="start-apps-grid">
                  {filteredApps.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      className="start-app-tile"
                      onClick={() => handleLaunch(app.id)}
                    >
                      <AppIcon name={app.icon} size={32} />
                      <span>{app.shortTitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="start-search-wrap">
        <SystemIcon name="search" size={14} />
        <input
          type="text"
          className="start-search-input"
          placeholder="Search apps..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (activeTab === "power") setActiveTab("apps");
          }}
        />
        {query && (
          <button
            type="button"
            className="start-search-clear"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <SystemIcon name="close" size={12} />
          </button>
        )}
      </div>
    </div>
  );
}
