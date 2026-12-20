import { useCallback } from "react";
import { useDraggable } from "../hooks/useDraggable";
import { useResizable } from "../hooks/useResizable";
import { useWindows } from "../context/WindowContext";
import { useSystem } from "../context/SystemContext";
import { AppIcon, SystemIcon } from "./Icons";

export function Window({ win, icon, isFocused, children }) {
  const {
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    focusWindow,
    moveWindow,
    resizeWindow,
  } = useWindows();
  const { theme } = useSystem();

  const handleFocus = useCallback(() => focusWindow(win.id), [focusWindow, win.id]);
  const handleMove = useCallback(
    (x, y) => moveWindow(win.id, x, y),
    [moveWindow, win.id]
  );
  const handleResize = useCallback(
    (w, h) => resizeWindow(win.id, w, h),
    [resizeWindow, win.id]
  );

  const dragHandlers = useDraggable({
    x: win.x,
    y: win.y,
    disabled: win.isMaximized,
    topBound: theme === "retro95" ? 0 : 34,
    bottomBound: 58,
    onMove: handleMove,
    onFocus: handleFocus,
  });

  const resizeHandlers = useResizable({
    width: win.width,
    height: win.height,
    minWidth: win.minWidth || 300,
    minHeight: win.minHeight || 220,
    disabled: win.isMaximized,
    onResize: handleResize,
    onFocus: handleFocus,
  });

  if (!win.isOpen || win.isMinimized) return null;

  const style = win.isMaximized
    ? {
        zIndex: win.zIndex,
        top: theme === "retro95" ? 0 : 36,
        left: 0,
        width: "100%",
        height: theme === "retro95" ? "calc(100% - 48px)" : "calc(100% - 94px)",
      }
    : {
        zIndex: win.zIndex,
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
      };

  const stop = (e) => e.stopPropagation();

  return (
    <section
      className={`os-window ${isFocused ? "is-focused" : ""} ${win.isMaximized ? "is-maximized" : ""}`}
      style={style}
      onPointerDown={handleFocus}
      onClick={(e) => e.stopPropagation()}
      aria-label={win.title}
    >
      <div
        className="window-titlebar"
        {...dragHandlers}
        onDoubleClick={() => toggleMaximize(win.id)}
      >
        <div className="window-title-left">
          <span className="window-title-icon">
            <AppIcon name={icon} size={17} />
          </span>
          <span className="window-title-text">{win.title}</span>
        </div>

        <div className="window-controls">
          <button
            type="button"
            className="win-btn"
            aria-label={`Minimize ${win.title}`}
            onPointerDown={stop}
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(win.id);
            }}
          >
            <SystemIcon name="minus" size={12} />
          </button>
          <button
            type="button"
            className="win-btn"
            aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            onPointerDown={stop}
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximize(win.id);
            }}
          >
            <SystemIcon name={win.isMaximized ? "restore" : "square"} size={11} />
          </button>
          <button
            type="button"
            className="win-btn win-btn-close"
            aria-label={`Close ${win.title}`}
            onPointerDown={stop}
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(win.id);
            }}
          >
            <SystemIcon name="close" size={12} />
          </button>
        </div>
      </div>

      <div className="window-body">{children}</div>

      {!win.isMaximized && (
        <div
          className="window-resize-handle"
          {...resizeHandlers}
          title="Drag to resize"
          aria-hidden="true"
        />
      )}
    </section>
  );
}
