import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "retroos_system_v1";
const SystemContext = createContext(null);

const DEFAULT_SYSTEM = {
  theme: "dark-glass", // "dark-glass" | "retro95"
  wallpaper: "golden-ring",
  accent: "amber",
  showMusicWidget: true,
  soundEnabled: false,
};

function loadSystem() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SYSTEM;
    return { ...DEFAULT_SYSTEM, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SYSTEM;
  }
}

export function SystemProvider({ children }) {
  const [settings, setSettings] = useState(loadSystem);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [filesTargetFolder, setFilesTargetFolder] = useState("Home");
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState(null);
  const [activeMobileApp, setActiveMobileApp] = useState("home");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  const setTheme = useCallback((theme) => {
    setSettings((prev) => ({
      ...prev,
      theme,
      wallpaper:
        theme === "retro95"
          ? "retro-teal"
          : prev.wallpaper === "retro-teal"
            ? "golden-ring"
            : prev.wallpaper,
    }));
  }, []);

  const setWallpaper = useCallback((wallpaper) => {
    setSettings((prev) => ({ ...prev, wallpaper }));
  }, []);

  const setAccent = useCallback((accent) => {
    setSettings((prev) => ({ ...prev, accent }));
  }, []);

  const setShowMusicWidget = useCallback((showMusicWidget) => {
    setSettings((prev) => ({ ...prev, showMusicWidget }));
  }, []);

  const toggleSound = useCallback(() => {
    setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const replayBoot = useCallback(() => {
    setIsStartMenuOpen(false);
    setIsBooting(true);
  }, []);

  const clearAllSavedData = useCallback(() => {
    localStorage.removeItem("retroos_windows_v1");
    localStorage.removeItem("retroos_system_v1");
    localStorage.removeItem("retroos_notes_v1");
    window.location.reload();
  }, []);

  return (
    <SystemContext.Provider
      value={{
        ...settings,
        isStartMenuOpen,
        setIsStartMenuOpen,
        isBooting,
        setIsBooting,
        filesTargetFolder,
        setFilesTargetFolder,
        selectedDesktopIcon,
        setSelectedDesktopIcon,
        activeMobileApp,
        setActiveMobileApp,
        setTheme,
        setWallpaper,
        setAccent,
        setShowMusicWidget,
        toggleSound,
        replayBoot,
        clearAllSavedData,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
}

export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) {
    throw new Error("useSystem must be used inside SystemProvider");
  }
  return ctx;
}
