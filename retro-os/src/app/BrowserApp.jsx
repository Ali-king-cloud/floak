import { useState } from "react";
import { useWindows } from "../context/WindowContext";
import { useSystem } from "../context/SystemContext";
import { SystemIcon } from "../components/Icons";

const PAGES = {
  "retroos://home": {
    title: "RetroOS Hub",
    body: "Welcome to the built-in RetroOS intranet browser. Zero external trackers, zero CORS errors, pure instant desktop pages.",
    cards: [
      {
        title: "Open Terminal",
        desc: "Try matrix, meofetch, projects, or roast.",
        action: "terminal",
      },
      {
        title: "Customize Theme",
        desc: "Flip between Dark Glass and Classic Retro 95.",
        action: "settings",
      },
      {
        title: "Launch Paint",
        desc: "Sketch ideas and export directly as PNG.",
        action: "paint",
      },
      {
        title: "Notes & Todos",
        desc: "Auto-saved locally inside your browser.",
        action: "notes",
      },
    ],
  },
  "retroos://docs": {
    title: "Window Engine Docs",
    body: "How RetroOS handles 60fps window management without third-party drag libraries:",
    bullets: [
      "Central useReducer manages ONLY window box state (x, y, width, height, flags, zIndex).",
      "useDraggable attaches pointermove/pointerup listeners on window, never the titlebar.",
      "Titlebar control buttons call e.stopPropagation() so clicking close never triggers a drag.",
      "Single bottom-right resize handle respects minWidth/minHeight clamping cleanly.",
      "Below 768px viewport width, RetroOS swaps to a tabbed mobile app switcher.",
    ],
  },
  "retroos://projects": {
    title: "Projects Showcase",
    body: "Featured builds inside the Floak / RetroOS workspace:",
    cards: [
      { title: "RetroOS v1.0", desc: "Glassmorphic browser OS shell with 7 mini-apps.", action: "files" },
      { title: "RetroShell CLI", desc: "Tabbed terminal with history & matrix rain.", action: "terminal" },
      { title: "Pixel Canvas", desc: "Shape & freehand drawing studio.", action: "paint" },
      { title: "Cloudless Notes", desc: "Checklists & notes backed by localStorage.", action: "notes" },
    ],
  },
};

export function BrowserApp() {
  const { openWindow } = useWindows();
  const { setActiveMobileApp } = useSystem();
  const [url, setUrl] = useState("retroos://home");
  const [draftUrl, setDraftUrl] = useState("retroos://home");

  const page = PAGES[url] || {
    title: "Page Not Found",
    body: `RetroOS Browser runs sandboxed offline pages. Try retroos://home, retroos://docs, or retroos://projects.`,
  };

  const go = (target) => {
    const normalized = target.trim().toLowerCase() || "retroos://home";
    const full = normalized.startsWith("retroos://") ? normalized : `retroos://${normalized}`;
    setUrl(full);
    setDraftUrl(full);
  };

  const launch = (appId) => {
    openWindow(appId);
    setActiveMobileApp(appId);
  };

  return (
    <div className="browser-app">
      <div className="browser-bar">
        <button
          type="button"
          className="browser-tool-btn"
          onClick={() => go("retroos://home")}
          title="Home"
        >
          <SystemIcon name="home" size={14} />
        </button>
        <button
          type="button"
          className="browser-tool-btn"
          onClick={() => go(url)}
          title="Refresh"
        >
          <SystemIcon name="refresh" size={13} />
        </button>

        <form
          className="browser-url-form"
          onSubmit={(e) => {
            e.preventDefault();
            go(draftUrl);
          }}
        >
          <input
            type="text"
            value={draftUrl}
            onChange={(e) => setDraftUrl(e.target.value)}
            aria-label="Browser address bar"
          />
        </form>
      </div>

      <div className="browser-bookmarks">
        {Object.keys(PAGES).map((addr) => (
          <button
            key={addr}
            type="button"
            className={`browser-bm ${url === addr ? "is-active" : ""}`}
            onClick={() => go(addr)}
          >
            {addr.replace("retroos://", "")}
          </button>
        ))}
      </div>

      <div className="browser-page">
        <h2>{page.title}</h2>
        <p>{page.body}</p>

        {page.bullets && (
          <ul className="browser-bullets">
            {page.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        {page.cards && (
          <div className="browser-cards">
            {page.cards.map((card) => (
              <button
                key={card.title}
                type="button"
                className="browser-card"
                onClick={() => launch(card.action)}
              >
                <strong>{card.title}</strong>
                <span>{card.desc}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
