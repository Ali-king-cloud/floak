export function createInitialWindowState(vw = 1440, vh = 810) {
  const safeW = Math.max(vw || 1440, 960);
  const safeH = Math.max(vh || 810, 620);

  // Arrange initial windows cleanly like the RetroOS hero desktop while keeping the ring focal area open
  const filesW = Math.min(540, Math.round(safeW * 0.37));
  const filesH = Math.min(310, Math.round(safeH * 0.38));
  const filesX = Math.max(128, Math.round(safeW * 0.11));
  const filesY = 58;

  const termW = Math.min(540, Math.round(safeW * 0.38));
  const termH = Math.min(312, Math.round(safeH * 0.38));
  const termX = Math.max(240, Math.round((safeW - termW) / 2 + 24));
  const termY = Math.max(180, safeH - termH - 86);

  const notesW = Math.min(340, Math.round(safeW * 0.24));
  const notesH = Math.min(310, Math.round(safeH * 0.38));
  const notesX = Math.max(termX + termW + 20, safeW - notesW - 24);
  const notesY = Math.max(180, safeH - notesH - 86);

  return {
    topZIndex: 3,
    windows: {
      files: {
        id: "files",
        title: "My Files",
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        x: filesX,
        y: filesY,
        width: filesW,
        height: filesH,
        minWidth: 380,
        minHeight: 260,
        zIndex: 1,
      },
      terminal: {
        id: "terminal",
        title: "Terminal",
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        x: safeW < 1220 ? Math.round((safeW - termW) / 2) : termX,
        y: termY,
        width: termW,
        height: termH,
        minWidth: 360,
        minHeight: 240,
        zIndex: 3,
      },
      notes: {
        id: "notes",
        title: "Notes",
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        x: safeW < 1220 ? safeW - notesW - 20 : Math.min(notesX, safeW - notesW - 20),
        y: notesY,
        width: notesW,
        height: notesH,
        minWidth: 300,
        minHeight: 240,
        zIndex: 2,
      },
      settings: {
        id: "settings",
        title: "Settings",
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        x: Math.round(safeW * 0.28),
        y: 112,
        width: 520,
        height: 410,
        minWidth: 380,
        minHeight: 320,
        zIndex: 0,
      },
      paint: {
        id: "paint",
        title: "Paint",
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        x: Math.round(safeW * 0.22),
        y: 96,
        width: 580,
        height: 430,
        minWidth: 380,
        minHeight: 300,
        zIndex: 0,
      },
      calculator: {
        id: "calculator",
        title: "Calculator",
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        x: Math.round(safeW * 0.62),
        y: 110,
        width: 296,
        height: 420,
        minWidth: 260,
        minHeight: 370,
        zIndex: 0,
      },
      browser: {
        id: "browser",
        title: "Browser",
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        x: Math.round(safeW * 0.18),
        y: 88,
        width: 640,
        height: 430,
        minWidth: 380,
        minHeight: 300,
        zIndex: 0,
      },
    },
  };
}

export const initialWindowState = createInitialWindowState();

export function windowReducer(state, action) {
  if (action.type === "RESET_WINDOWS") {
    return createInitialWindowState(action.vw, action.vh);
  }

  const win = state.windows[action.id];
  if (!win) return state;

  const getNextZ = () =>
    win.zIndex === state.topZIndex ? state.topZIndex : state.topZIndex + 1;

  switch (action.type) {
    case "OPEN_WINDOW": {
      const nextZ = getNextZ();
      return {
        ...state,
        topZIndex: nextZ,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }

    case "CLOSE_WINDOW":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isOpen: false,
            isMinimized: false,
            isMaximized: false,
          },
        },
      };

    case "MINIMIZE_WINDOW":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, isMinimized: true },
        },
      };

    case "TOGGLE_WINDOW_FROM_DOCK": {
      if (!win.isOpen) {
        const nextZ = getNextZ();
        return {
          ...state,
          topZIndex: nextZ,
          windows: {
            ...state.windows,
            [action.id]: {
              ...win,
              isOpen: true,
              isMinimized: false,
              zIndex: nextZ,
            },
          },
        };
      }
      if (win.isMinimized) {
        const nextZ = state.topZIndex + 1;
        return {
          ...state,
          topZIndex: nextZ,
          windows: {
            ...state.windows,
            [action.id]: { ...win, isMinimized: false, zIndex: nextZ },
          },
        };
      }
      if (win.zIndex === state.topZIndex) {
        return {
          ...state,
          windows: {
            ...state.windows,
            [action.id]: { ...win, isMinimized: true },
          },
        };
      }
      const nextZ = state.topZIndex + 1;
      return {
        ...state,
        topZIndex: nextZ,
        windows: {
          ...state.windows,
          [action.id]: { ...win, zIndex: nextZ },
        },
      };
    }

    case "TOGGLE_MAXIMIZE": {
      const nextZ = getNextZ();
      return {
        ...state,
        topZIndex: nextZ,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isMaximized: !win.isMaximized,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }

    case "FOCUS_WINDOW": {
      if (win.zIndex === state.topZIndex && !win.isMinimized) return state;
      const nextZ = state.topZIndex + 1;
      return {
        ...state,
        topZIndex: nextZ,
        windows: {
          ...state.windows,
          [action.id]: { ...win, isMinimized: false, zIndex: nextZ },
        },
      };
    }

    case "MOVE_WINDOW":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, x: action.x, y: action.y },
        },
      };

    case "RESIZE_WINDOW":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            width: Math.max(action.width, win.minWidth || 280),
            height: Math.max(action.height, win.minHeight || 200),
          },
        },
      };

    default:
      return state;
  }
}
