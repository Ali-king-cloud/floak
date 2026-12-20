import { AppIcon } from "./Icons";

export function DesktopIcon({ icon, label, selected, onSelect, onOpen }) {
  return (
    <button
      type="button"
      className={`desktop-icon ${selected ? "is-selected" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <span className="desktop-icon-art">
        <AppIcon name={icon} size={36} />
      </span>
      <span className="desktop-icon-label">{label}</span>
    </button>
  );
}
