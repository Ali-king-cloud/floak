import { useClock } from "../hooks/useClock";
import { useSystem } from "../context/SystemContext";
import { RetroLogo, SystemIcon } from "./Icons";

export function TopBar() {
  const { time, date } = useClock();
  const { theme, setIsStartMenuOpen } = useSystem();

  if (theme === "retro95") return null;

  return (
    <header className="top-bar">
      <button
        type="button"
        className="top-bar-brand"
        onClick={(e) => {
          e.stopPropagation();
          setIsStartMenuOpen((prev) => !prev);
        }}
        title="Open RetroOS menu"
      >
        <RetroLogo size={18} />
        <span>RetroOS</span>
      </button>

      <div className="top-bar-status">
        <SystemIcon name="wifi" size={14} />
        <SystemIcon name="volume" size={14} />
        <SystemIcon name="battery" size={15} />
        <span className="top-bar-clock">
          {date} <span className="top-bar-dot">·</span> {time}
        </span>
      </div>
    </header>
  );
}
