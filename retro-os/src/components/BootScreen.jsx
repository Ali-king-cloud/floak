import { useEffect, useState } from "react";
import { useSystem } from "../context/SystemContext";
import { RetroLogo } from "./Icons";

function BootOverlay({ onDone }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 1100);
    const doneTimer = window.setTimeout(onDone, 1480);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`boot-screen ${fading ? "is-fading" : ""}`}
      onClick={onDone}
      role="status"
      aria-label="Starting RetroOS"
    >
      <div className="boot-emblem">
        <RetroLogo size={54} />
      </div>
      <div className="boot-title">RetroOS</div>
      <div className="boot-subtitle">Starting desktop compositor...</div>
      <div className="boot-bar">
        <div className="boot-bar-fill" />
      </div>
      <div className="boot-skip">Click anywhere to skip</div>
    </div>
  );
}

export function BootScreen() {
  const { isBooting, setIsBooting } = useSystem();
  if (!isBooting) return null;
  return <BootOverlay onDone={() => setIsBooting(false)} />;
}
