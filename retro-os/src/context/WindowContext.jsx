import { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import { createInitialWindowState, windowReducer } from "./windowReducer";

const STORAGE_KEY = "retroos_windows_v1";
const WindowContext = createContext(null);

function loadInitialWindows() {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 810;
  const defaults = createInitialWindowState(vw, vh);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.windows) return defaults;

    const merged = {};
    let maxZ = parsed.topZIndex || 1;
    for (const [id, defWin] of Object.entries(defaults.windows)) {
      const saved = parsed.windows[id];
      if (!saved) {
        merged[id] = defWin;
      } else {
        const clampedX = Math.min(Math.max(saved.x ?? defWin.x, -120), Math.max(80, vw - 140));
        const clampedY = Math.min(Math.max(saved.y ?? defWin.y, 34), Math.max(90, vh - 100));
        merged[id] = {
          ...defWin,
          isOpen: Boolean(saved.isOpen),
          isMinimized: Boolean(saved.isMinimized),
          isMaximized: Boolean(saved.isMaximized),
          x: clampedX,
          y: clampedY,
          width: Math.max(defWin.minWidth, Math.min(saved.width ?? defWin.width, vw - 20)),
          height: Math.max(defWin.minHeight, Math.min(saved.height ?? defWin.height, vh - 96)),
          zIndex: typeof saved.zIndex === "number" ? saved.zIndex : defWin.zIndex,
        };
        if (merged[id].zIndex > maxZ) maxZ = merged[id].zIndex;
      }
    }

    return { topZIndex: maxZ, windows: merged };
  } catch {
    return defaults;
  }
}

export function WindowProvider({ children }) {
  const [state, dispatch] = useReducer(windowReducer, undefined, loadInitialWindows);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const openWindow = useCallback((id) => dispatch({ type: "OPEN_WINDOW", id }), []);
  const closeWindow = useCallback((id) => dispatch({ type: "CLOSE_WINDOW", id }), []);
  const minimizeWindow = useCallback((id) => dispatch({ type: "MINIMIZE_WINDOW", id }), []);
  const toggleMaximize = useCallback((id) => dispatch({ type: "TOGGLE_MAXIMIZE", id }), []);
  const focusWindow = useCallback((id) => dispatch({ type: "FOCUS_WINDOW", id }), []);
  const toggleDockWindow = useCallback(
    (id) => dispatch({ type: "TOGGLE_WINDOW_FROM_DOCK", id }),
    []
  );
  const moveWindow = useCallback((id, x, y) => dispatch({ type: "MOVE_WINDOW", id, x, y }), []);
  const resizeWindow = useCallback(
    (id, width, height) => dispatch({ type: "RESIZE_WINDOW", id, width, height }),
    []
  );
  const resetWindows = useCallback(
    () =>
      dispatch({
        type: "RESET_WINDOWS",
        vw: window.innerWidth,
        vh: window.innerHeight,
      }),
    []
  );

  return (
    <WindowContext.Provider
      value={{
        state,
        dispatch,
        openWindow,
        closeWindow,
        minimizeWindow,
        toggleMaximize,
        focusWindow,
        toggleDockWindow,
        moveWindow,
        resizeWindow,
        resetWindows,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export function useWindows() {
  const ctx = useContext(WindowContext);
  if (!ctx) {
    throw new Error("useWindows must be used inside WindowProvider");
  }
  return ctx;
}
