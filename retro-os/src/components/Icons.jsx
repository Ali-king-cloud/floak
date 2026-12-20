export function RetroLogo({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 4H17.5C21.2 4 23.5 6.2 23.5 9.6C23.5 12.2 22 14.1 19.6 14.9L24 24H18.4L14.6 15.6H11V24H6V4ZM11 8.3V11.6H16.6C17.9 11.6 18.6 11 18.6 9.95C18.6 8.9 17.9 8.3 16.6 8.3H11Z"
        fill="currentColor"
      />
      <path d="M2 7L7 4V9L2 12V7Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function SystemIcon({ name, size = 16, className = "" }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "wifi":
      return (
        <svg {...props}>
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "volume":
      return (
        <svg {...props}>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      );
    case "battery":
      return (
        <svg {...props}>
          <rect x="2" y="7" width="17" height="10" rx="2" />
          <path d="M22 10.5v3" />
          <rect x="4.5" y="9.5" width="11" height="5" rx="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "grid":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.4" fill="currentColor" stroke="none" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4" fill="currentColor" stroke="none" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4" fill="currentColor" stroke="none" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
        </svg>
      );
    case "desktop":
    case "pc":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      );
    case "folder":
      return (
        <svg {...props}>
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
        </svg>
      );
    case "doc":
      return (
        <svg {...props}>
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <path d="M14 3v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      );
    case "download":
      return (
        <svg {...props}>
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M4 19h16" />
        </svg>
      );
    case "picture":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 16-5-5-6 6-2-2-5 5" />
        </svg>
      );
    case "music":
      return (
        <svg {...props}>
          <path d="M9 18V6l11-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16" r="2.5" />
        </svg>
      );
    case "code":
      return (
        <svg {...props}>
          <path d="m8 8-5 4 5 4" />
          <path d="m16 8 5 4-5 4" />
          <path d="m13.5 5-3 14" />
        </svg>
      );
    case "trash":
      return (
        <svg {...props}>
          <path d="M4 7h16" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
          <path d="M9 7V4h6v3" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "power":
      return (
        <svg {...props}>
          <path d="M12 2v10" />
          <path d="M6.4 5.6a8 8 0 1 0 11.2 0" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...props}>
          <path d="M19 12H5" />
          <path d="m11 6-6 6 6 6" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...props}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "chevron-right":
      return (
        <svg {...props}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case "chevron-left":
      return (
        <svg {...props}>
          <path d="m15 6-6 6 6 6" />
        </svg>
      );
    case "plus":
      return (
        <svg {...props}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </svg>
      );
    case "minus":
      return (
        <svg {...props}>
          <path d="M5 12h14" />
        </svg>
      );
    case "square":
      return (
        <svg {...props}>
          <rect x="5" y="5" width="14" height="14" rx="1.5" />
        </svg>
      );
    case "restore":
      return (
        <svg {...props}>
          <rect x="4" y="8" width="11" height="11" rx="1.2" />
          <path d="M8 8V5.5A1.5 1.5 0 0 1 9.5 4H18a2 2 0 0 1 2 2v8.5a1.5 1.5 0 0 1-1.5 1.5H15" />
        </svg>
      );
    case "play":
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
        </svg>
      );
    case "pause":
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
          <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
        </svg>
      );
    case "prev":
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M6 6h2.2v12H6zM18 6l-8.5 6L18 18z" />
        </svg>
      );
    case "next":
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M15.8 6H18v12h-2.2zM6 6l8.5 6L6 18z" />
        </svg>
      );
    case "shuffle":
      return (
        <svg {...props}>
          <path d="M16 3h5v5" />
          <path d="M4 20 21 3" />
          <path d="M21 16v5h-5" />
          <path d="M15 15l6 6" />
          <path d="M4 4l5 5" />
        </svg>
      );
    case "repeat":
      return (
        <svg {...props}>
          <path d="m17 2 4 4-4 4" />
          <path d="M3 11V9a3 3 0 0 1 3-3h15" />
          <path d="m7 22-4-4 4-4" />
          <path d="M21 13v2a3 3 0 0 1-3 3H3" />
        </svg>
      );
    case "sliders":
      return (
        <svg {...props}>
          <path d="M4 21v-7" />
          <path d="M4 10V3" />
          <path d="M12 21v-9" />
          <path d="M12 8V3" />
          <path d="M20 21v-5" />
          <path d="M20 12V3" />
          <path d="M1 14h6" />
          <path d="M9 8h6" />
          <path d="M17 16h6" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg {...props}>
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.3 1.5 1.3 2.4h5c0-.9.6-1.8 1.3-2.4A6 6 0 0 0 12 3z" />
        </svg>
      );
    case "check-square":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="m8.5 12 2.4 2.4 4.8-5.1" />
        </svg>
      );
    case "heart":
      return (
        <svg {...props}>
          <path d="M20.4 6.6a5 5 0 0 0-7.1 0L12 7.9l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 22l8.4-8.3a5 5 0 0 0 0-7.1Z" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case "user":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" fill="currentColor" stroke="none" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" fill="currentColor" stroke="none" />
        </svg>
      );
    case "refresh":
      return (
        <svg {...props}>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </svg>
      );
    case "eraser":
      return (
        <svg {...props}>
          <path d="m7 21-4.3-4.3a2.4 2.4 0 0 1 0-3.4l9.6-9.6a2.4 2.4 0 0 1 3.4 0l5.6 5.6a2.4 2.4 0 0 1 0 3.4L13 21" />
          <path d="M22 21H7" />
        </svg>
      );
    case "dots":
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <circle cx="5" cy="12" r="1.7" />
          <circle cx="12" cy="12" r="1.7" />
          <circle cx="19" cy="12" r="1.7" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
  }
}

export function AppIcon({ name, size = 32, className = "" }) {
  switch (name) {
    case "pc":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="32" height="22" rx="4" fill="#d8d4cd" opacity="0.9" />
          <rect x="7" y="9" width="26" height="16" rx="2" fill="#292522" />
          <path d="M15 32h10M20 28v4" stroke="#d8d4cd" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "files":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 11a4 4 0 0 1 4-4h8l3.5 3.5H32a4 4 0 0 1 4 4V30a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V11Z"
            fill="#d9a468"
          />
          <rect x="4" y="14" width="32" height="20" rx="4" fill="#f0c387" />
          <rect x="4" y="14" width="32" height="5" fill="#e5b072" opacity="0.55" />
        </svg>
      );
    case "trash":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M10 11h20l-2 22a3 3 0 0 1-3 2.7H15a3 3 0 0 1-3-2.7L10 11Z" fill="#a8b0bc" opacity="0.92" />
          <path d="M8 9h24" stroke="#c8d0db" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 9V6.5h8V9" stroke="#c8d0db" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16.5 16v12M20 16v12M23.5 16v12" stroke="#5d6572" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "notes":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="5" width="28" height="30" rx="5" fill="#f6c744" />
          <rect x="6" y="5" width="28" height="8" rx="5" fill="#e4a928" />
          <rect x="11" y="17" width="18" height="2.4" rx="1.2" fill="#6b5012" opacity="0.7" />
          <rect x="11" y="22.5" width="14" height="2.4" rx="1.2" fill="#6b5012" opacity="0.65" />
          <rect x="11" y="28" width="10" height="2.4" rx="1.2" fill="#6b5012" opacity="0.55" />
        </svg>
      );
    case "terminal":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="32" height="28" rx="5" fill="#17241c" stroke="#3fbf75" strokeWidth="2" />
          <path d="m11 15 6 5-6 5" stroke="#5ce08e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 25h8" stroke="#5ce08e" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "calculator":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="4" width="26" height="32" rx="5" fill="#a2acb8" />
          <rect x="11" y="8" width="18" height="7" rx="2" fill="#232931" />
          <circle cx="13.5" cy="20.5" r="2.2" fill="#2a313b" />
          <circle cx="20" cy="20.5" r="2.2" fill="#2a313b" />
          <circle cx="26.5" cy="20.5" r="2.2" fill="#e59c57" />
          <circle cx="13.5" cy="26.5" r="2.2" fill="#2a313b" />
          <circle cx="20" cy="26.5" r="2.2" fill="#2a313b" />
          <rect x="24.3" y="24.3" width="4.4" height="8.5" rx="2.2" fill="#e59c57" />
          <circle cx="13.5" cy="31.5" r="2.2" fill="#2a313b" />
          <circle cx="20" cy="31.5" r="2.2" fill="#2a313b" />
        </svg>
      );
    case "paint":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 5C11.7 5 5 11.2 5 19c0 7.7 6 14 13.7 14 2.4 0 4.3-1.6 4.3-3.6 0-1-.4-1.8-.9-2.5-.5-.6-.8-1.2-.8-1.9 0-1.6 1.3-2.9 3-2.9h3.4C31.9 22.1 35 19 35 15.2 35 9.5 28.3 5 20 5Z"
            fill="#ebe4dc"
          />
          <circle cx="13.5" cy="14.5" r="2.6" fill="#e26d5c" />
          <circle cx="20" cy="11.5" r="2.5" fill="#f2c14e" />
          <circle cx="26.5" cy="14.5" r="2.5" fill="#5da9e9" />
          <circle cx="12.5" cy="22" r="2.5" fill="#6ac47e" />
        </svg>
      );
    case "settings":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 5h5.6l.9 4.1a11 11 0 0 1 2.7 1.1l3.6-2.2 4 4-2.2 3.6a11 11 0 0 1 1.1 2.7l4.1.9v5.6l-4.1.9a11 11 0 0 1-1.1 2.7l2.2 3.6-4 4-3.6-2.2a11 11 0 0 1-2.7 1.1l-.9 4.1h-5.6l-.9-4.1a11 11 0 0 1-2.7-1.1L10 36l-4-4 2.2-3.6a11 11 0 0 1-1.1-2.7L3 24.8v-5.6l4.1-.9a11 11 0 0 1 1.1-2.7L6 12l4-4 3.6 2.2a11 11 0 0 1 2.7-1.1L17.2 5Z"
            fill="#8b929d"
          />
          <circle cx="20" cy="22" r="6" fill="#2c3036" />
        </svg>
      );
    case "browser":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" fill="#3a7bd5" />
          <ellipse cx="20" cy="20" rx="6.5" ry="13.5" stroke="#a6d1ff" strokeWidth="1.9" />
          <path d="M7 15h26M7 25h26M6 20h28" stroke="#a6d1ff" strokeWidth="1.9" />
        </svg>
      );
    case "retro":
      return (
        <div
          style={{
            width: size,
            height: size,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <RetroLogo size={Math.round(size * 0.78)} />
        </div>
      );
    default:
      return <SystemIcon name="folder" size={size} className={className} />;
  }
}
