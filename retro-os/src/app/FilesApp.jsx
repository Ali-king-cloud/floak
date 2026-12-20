import { useState } from "react";
import { FILE_SYSTEM, SIDEBAR_LOCATIONS } from "../data/filesystem";
import { useSystem } from "../context/SystemContext";
import { useWindows } from "../context/WindowContext";
import { SystemIcon } from "../components/Icons";

export function FilesApp() {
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

  const navigate = (folder) => {
    if (folder === currentFolder) return;
    setBackStack((prev) => [...prev, currentFolder]);
    setForwardStack([]);
    setFilesTargetFolder(folder);
    setPreviewItem(null);
    setSearch("");
  };

  const goBack = () => {
    if (!backStack.length) return;
    const prevFolder = backStack[backStack.length - 1];
    setBackStack((prev) => prev.slice(0, -1));
    setForwardStack((prev) => [currentFolder, ...prev]);
    setFilesTargetFolder(prevFolder);
    setPreviewItem(null);
  };

  const goForward = () => {
    if (!forwardStack.length) return;
    const nextFolder = forwardStack[0];
    setForwardStack((prev) => prev.slice(1));
    setBackStack((prev) => [...prev, currentFolder]);
    setFilesTargetFolder(nextFolder);
    setPreviewItem(null);
  };

  const entries = FILE_SYSTEM[currentFolder] || [];
  const q = search.trim().toLowerCase();
  const visibleEntries = q
    ? Object.values(FILE_SYSTEM)
        .flat()
        .filter((it) => it.name.toLowerCase().includes(q))
    : entries;

  const openEntry = (item) => {
    if (item.type === "folder" && item.target) {
      navigate(item.target);
    } else if (item.type === "app" && item.appId) {
      openWindow(item.appId);
      setActiveMobileApp(item.appId);
    } else {
      setPreviewItem(item);
    }
  };

  return (
    <div className="files-app">
      <div className="files-toolbar">
        <div className="files-nav-btns">
          <button
            type="button"
            className="files-tool-btn"
            disabled={!backStack.length}
            onClick={goBack}
            aria-label="Back"
          >
            <SystemIcon name="arrow-left" size={14} />
          </button>
          <button
            type="button"
            className="files-tool-btn"
            disabled={!forwardStack.length}
            onClick={goForward}
            aria-label="Forward"
          >
            <SystemIcon name="arrow-right" size={14} />
          </button>
        </div>

        <div className="files-breadcrumb">
          <SystemIcon name="home" size={13} />
          <span>{currentFolder}</span>
          <SystemIcon name="chevron-right" size={12} />
        </div>

        <div className="files-search">
          <SystemIcon name="search" size={13} />
          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="files-main">
        <aside className="files-sidebar">
          {SIDEBAR_LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              type="button"
              className={`files-side-item ${currentFolder === loc.id ? "is-active" : ""}`}
              onClick={() => navigate(loc.id)}
            >
              <SystemIcon name={loc.icon} size={14} />
              <span>{loc.label}</span>
            </button>
          ))}
        </aside>

        <div className="files-content">
          {visibleEntries.length === 0 ? (
            <div className="files-empty">No matching items found.</div>
          ) : (
            <div className="files-grid">
              {visibleEntries.map((item) => (
                <button
                  key={`${item.id}-${item.name}`}
                  type="button"
                  className={`files-tile ${previewItem?.id === item.id ? "is-selected" : ""}`}
                  onClick={() => openEntry(item)}
                >
                  <div className="files-tile-icon">
                    <SystemIcon name={item.icon || "folder"} size={28} />
                  </div>
                  <span className="files-tile-name">{item.name}</span>
                  {item.meta && <span className="files-tile-meta">{item.meta}</span>}
                </button>
              ))}
            </div>
          )}

          {previewItem && (
            <div className="files-preview">
              <div className="files-preview-head">
                <strong>{previewItem.name}</strong>
                <button
                  type="button"
                  className="files-tool-btn"
                  onClick={() => setPreviewItem(null)}
                >
                  <SystemIcon name="close" size={13} />
                </button>
              </div>
              <pre className="files-preview-body">{previewItem.preview}</pre>
              {previewItem.action?.wallpaper && (
                <button
                  type="button"
                  className="files-action-btn"
                  onClick={() => setWallpaper(previewItem.action.wallpaper)}
                >
                  {previewItem.action.label}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
