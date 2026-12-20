import { ACCENTS, WALLPAPERS } from "../data/wallpapers";
import { useSystem } from "../context/SystemContext";
import { useWindows } from "../context/WindowContext";

export function SettingsApp() {
  const {
    theme,
    wallpaper,
    accent,
    showMusicWidget,
    setTheme,
    setWallpaper,
    setAccent,
    setShowMusicWidget,
    replayBoot,
    clearAllSavedData,
  } = useSystem();
  const { resetWindows } = useWindows();

  return (
    <div className="settings-app">
      <section className="settings-section">
        <h3>Appearance Theme</h3>
        <div className="settings-theme-row">
          <button
            type="button"
            className={`settings-theme-card ${theme === "dark-glass" ? "is-active" : ""}`}
            onClick={() => setTheme("dark-glass")}
          >
            <span className="theme-swatch swatch-glass" />
            <span>
              <strong>Modern Dark Glass</strong>
              <small>Translucent obsidian &amp; warm amber</small>
            </span>
          </button>

          <button
            type="button"
            className={`settings-theme-card ${theme === "retro95" ? "is-active" : ""}`}
            onClick={() => setTheme("retro95")}
          >
            <span className="theme-swatch swatch-retro" />
            <span>
              <strong>Classic Retro 95</strong>
              <small>Teal desktop &amp; beveled gray chrome</small>
            </span>
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h3>Wallpaper</h3>
        <div className="settings-wp-grid">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              className={`settings-wp-card ${wallpaper === wp.id ? "is-active" : ""}`}
              onClick={() => setWallpaper(wp.id)}
            >
              <span
                className="settings-wp-preview"
                style={{ background: wp.preview }}
              />
              <span className="settings-wp-label">{wp.name}</span>
            </button>
          ))}
        </div>
      </section>

      {theme === "dark-glass" && (
        <section className="settings-section">
          <h3>Accent Color</h3>
          <div className="settings-accent-row">
            {ACCENTS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                className={`settings-accent-pill ${accent === acc.id ? "is-active" : ""}`}
                onClick={() => setAccent(acc.id)}
              >
                <span
                  className="settings-accent-dot"
                  style={{ background: acc.color }}
                />
                <span>{acc.name}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="settings-section">
        <h3>Desktop &amp; System</h3>
        <label className="settings-toggle-row">
          <span>Show floating Music Widget</span>
          <input
            type="checkbox"
            checked={showMusicWidget}
            onChange={(e) => setShowMusicWidget(e.target.checked)}
          />
        </label>

        <div className="settings-btn-row">
          <button type="button" className="settings-btn" onClick={replayBoot}>
            Replay Boot Screen
          </button>
          <button type="button" className="settings-btn" onClick={resetWindows}>
            Reset Window Layout
          </button>
          <button
            type="button"
            className="settings-btn is-danger"
            onClick={clearAllSavedData}
          >
            Clear Saved Data
          </button>
        </div>
      </section>
    </div>
  );
}
