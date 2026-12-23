import { useEffect, useRef, useState } from "react";
import { useWindows } from "../context/WindowContext";
import { useSystem } from "../context/SystemContext";
import { SystemIcon } from "../components/Icons";

const ROASTS = [
  "Your CSS has more `!important` tags than your life has priorities.",
  "Bro tried to build 8-corner resizing before making a button work.",
  "Good news: no merge conflicts today. Bad news: you're the only one pushing.",
  "Putting Notes text inside windowReducer? Bold strategy for a 12 FPS slideshow.",
  "It works on localhost — ship it to production and pray.",
];

const COMMAND_LIST = [
  "help",
  "whoami",
  "projects",
  "skills",
  "date",
  "clear",
  "matrix",
  "meofetch",
  "neofetch",
  "roast",
  "ls",
  "open",
  "theme",
  "echo",
  "history",
  "uptime",
];


function createWelcomeLines() {
  return [
    { type: "banner", text: "RetroOS v1.0.0" },
    { type: "muted", text: "bari mehnat lagi hai ye banane pr" },
  ];
}


function createInitialHelp() {
  return [
    ...createWelcomeLines(),
    { type: "command", text: "help" },
    {
      type: "help",
      rows: [
        ["help", "Show available commands"],
        ["whoami", "Display user info"],
        ["projects", "Show projects"],
        ["skills", "Show skills"],
        ["date", "Display current date & time"],
        ["clear", "Clear terminal"],
        ["matrix", "Start matrix animation"],
        ["meofetch", "Show system info"],
      ],
    },
  ];
}

function MatrixOverlay({ onExit }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 280;
    };
    resize();

    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);
    const chars = "01RETROOSアイウエオカキクケコ ALI IBRAHIM";

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ff0000";
      ctx.font = `${fontSize}px ui-monospace, Consolas, monospace`;



      for (let i = 0; i < drops.length; i += 1) {
        const ch = chars[Math.floor(Math.random() * chars.length)];

        const columnHorizantal = i * fontSize;
        const columnVertical = drops[i] * fontSize;

        ctx.fillText(ch, columnHorizantal, columnVertical);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    const id = window.setInterval(draw, 48);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="term-matrix" onClick={onExit}>
      <canvas ref={canvasRef} />
      <button type="button" className="term-matrix-exit" onClick={onExit}>
        Exit matrix (Click or press Esc)
      </button>
    </div>
  );
}

export function TerminalApp() {
  const { openWindow } = useWindows();
  const { setTheme, setActiveMobileApp } = useSystem();
  const [tabs, setTabs] = useState([
    { id: 1, title: "Terminal", lines: createInitialHelp(), history: ["help"] },
  ]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [input, setInput] = useState("");
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [matrixMode, setMatrixMode] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const mountTime = useRef(null);

  useEffect(() => {
    mountTime.current = Date.now();
  }, []);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [activeTab.lines.length, activeTabId]);

  useEffect(() => {
    if (!matrixMode) return;
    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Space") setMatrixMode(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [matrixMode]);

  const updateTab = (tabId, updater) => {
    setTabs((prev) => prev.map((t) => (t.id === tabId ? updater(t) : t)));
  };

  const addTab = () => {
    const nextId = Date.now();
    setTabs((prev) => [
      ...prev,
      { id: nextId, title: `Shell ${prev.length + 1}`, lines: createWelcomeLines(), history: [] },
    ]);
    setActiveTabId(nextId);
    setHistoryIdx(-1);
  };

   
  
  const closeTab = (e, tabId) => {
    e.stopPropagation();
    if (tabs.length === 1) {
      updateTab(tabId, (t) => ({ ...t, lines: createWelcomeLines() }));
      return;
    }
    const next = tabs.filter((t) => t.id !== tabId);
    setTabs(next);
    if (activeTabId === tabId) setActiveTabId(next[next.length - 1].id);
  };

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ");

    if (cmd === "clear") {
      updateTab(activeTab.id, (t) => ({
        ...t,
        lines: createWelcomeLines(),
        history: [...t.history, trimmed],
      }));
      return;
    }

    const output = [];

    switch (cmd) {
      case "help":
        output.push({
          type: "help",
          rows: [
            ["help", "Show available commands"],
            ["whoami", "Display user info"],
            ["projects", "Show projects"],
            ["skills", "Show skills"],
            ["date", "Display current date & time"],
            ["clear", "Clear terminal"],
            ["matrix", "Start matrix animation"],
            ["meofetch", "Show system info"],
            ["roast", "Friendly developer roast"],
            ["ls", "List desktop apps"],
            ["open <app>", "Launch app (notes, paint, calc...)"],
            ["theme <id>", "Switch theme: dark | retro"],
            ["echo <msg>", "Print text to terminal"],
            ["history", "Show command history"],
            ["uptime", "Show session uptime"],
          ],
        });
        break;
      case "whoami":
        output.push({
          type: "info",
          text: "Ali Ibrahim — RetroOS Builder · React Window-Manager Architect",
        });
        break;
      case "projects":
        output.push(
          { type: "info", text: "• RetroOS          Browser Desktop OS (React 19)" },
          { type: "info", text: "• RetroShell       Tab-capable CLI emulator" },
          { type: "info", text: "• Cloudless Notes  localStorage checklist app" },
          { type: "info", text: "• Pixel Canvas     Lightweight HTML5 Paint" }
        );
        break;
      case "skills":
        output.push(
          { type: "info", text: "Frontend   React 19 · Hooks · useReducer · CSS Glassmorphism" },
          { type: "info", text: "Engine     Pointer Events · zIndex Compositor · localStorage" },
          { type: "info", text: "Survival   Shipping MVPs without 8-corner resize traps" }
        );
        break;
      case "date":
        output.push({ type: "info", text: new Date().toString() });
        break;
      case "matrix":
        setMatrixMode(true);
        output.push({ type: "muted", text: "Matrix rain launched. Press Esc to exit." });
        break;
      case "meofetch":
      case "neofetch":
        output.push({
          type: "fetch",
          rows: [
            "OS       RetroOS v1.0.0 (WebSim)",
            "Shell    RetroShell 1.0",
            "Kernel   React 19 useReducer",
            "WM       Floating Glass Compositor",
            "Storage  Browser localStorage",
            "Uptime   " +
              Math.max(1, Math.floor((Date.now() - (mountTime.current ?? Date.now())) / 1000)) +
              "s",
          ],
        });
        break;
      case "roast":
        output.push({
          type: "warn",
          text: ROASTS[Math.floor(Math.random() * ROASTS.length)],
        });
        break;
      case "ls":
        output.push({
          type: "info",
          text: "files/  notes/  terminal/  settings/  paint/  calculator/  browser/",
        });
        break;
      case "open": {
        const map = {
          files: "files",
          notes: "notes",
          terminal: "terminal",
          settings: "settings",
          paint: "paint",
          calc: "calculator",
          calculator: "calculator",
          browser: "browser",
        };
        const target = map[arg.toLowerCase()];
        if (target) {
          openWindow(target);
          setActiveMobileApp(target);
          output.push({ type: "success", text: `Launched ${target}.` });
        } else {
          output.push({
            type: "error",
            text: `Unknown app '${arg}'. Try: open notes | paint | settings | calc | browser`,
          });
        }
        break;
      }
      case "theme":
        if (arg === "retro" || arg === "retro95" || arg === "95") {
          setTheme("retro95");
          output.push({ type: "success", text: "Switched to Classic Retro 95 theme." });
        } else if (arg === "dark" || arg === "glass" || arg === "dark-glass") {
          setTheme("dark-glass");
          output.push({ type: "success", text: "Switched to Modern Dark Glass theme." });
        } else {
          output.push({ type: "error", text: "Usage: theme dark | theme retro" });
        }
        break;
      case "echo":
        output.push({ type: "info", text: arg });
        break;
      case "history":
        output.push({
          type: "info",
          text: activeTab.history.map((h, i) => `${i + 1}  ${h}`).join("\n") || "(empty)",
        });
        break;
      case "uptime": {
        const secs = Math.floor((Date.now() - (mountTime.current ?? Date.now())) / 1000);
        output.push({ type: "info", text: `up ${Math.floor(secs / 60)}m ${secs % 60}s` });
        break;
      }
      default:
        output.push({
          type: "error",
          text: `Command not found: '${cmd}'. Type 'help' for available commands.`,
        });
    }

    updateTab(activeTab.id, (t) => ({
      ...t,
      history: [...t.history, trimmed],
      lines: [...t.lines, { type: "command", text: trimmed }, ...output],
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
      setHistoryIdx(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!activeTab.history.length) return;
      const nextIdx =
        historyIdx === -1 ? activeTab.history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(activeTab.history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= activeTab.history.length) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        setHistoryIdx(nextIdx);
        setInput(activeTab.history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMAND_LIST.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="terminal-app"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="term-tabbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`term-tab ${tab.id === activeTab.id ? "is-active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTabId(tab.id);
            }}
          >
            <span>{tab.title}</span>
            <span
              className="term-tab-close"
              onClick={(e) => closeTab(e, tab.id)}
              role="button"
              tabIndex={-1}
            >
              <SystemIcon name="close" size={11} />
            </span>
          </button>
        ))}
        <button
          type="button"
          className="term-tab-add"
          onClick={(e) => {
            e.stopPropagation();
            addTab();
          }}
          title="New tab"
        >
          <SystemIcon name="plus" size={13} />
        </button>
      </div>

      <div className="term-viewport">
        {matrixMode && <MatrixOverlay onExit={() => setMatrixMode(false)} />}

        {activeTab.lines.map((line, i) => {
          if (line.type === "banner") {
            return (
              <div key={i} className="term-line term-banner">
                {line.text}
              </div>
            );
          }
          if (line.type === "command") {
            return (
              <div key={i} className="term-line">
                <span className="term-prompt">retroos&gt;</span>{" "}
                <span className="term-cmd-echo">{line.text}</span>
              </div>
            );
          }
          if (line.type === "help") {
            return (
              <div key={i} className="term-help-grid">
                {line.rows.map(([cmd, desc]) => (
                  <div key={cmd} className="term-help-row">
                    <span className="term-help-cmd">{cmd}</span>
                    <span className="term-help-desc">- {desc}</span>
                  </div>
                ))}
              </div>
            );
          }
          if (line.type === "fetch") {
            return (
              <div key={i} className="term-fetch">
                <pre className="term-fetch-art">{`   ____
  / __ \\
 / /_/ /
/ _, _/
/_/ |_|`}</pre>
                <div className="term-fetch-info">
                  {line.rows.map((r) => (
                    <div key={r}>{r}</div>
                  ))}
                </div>
              </div>
            );
          }
          return (
            <div key={i} className={`term-line term-${line.type}`}>
              {line.text}
            </div>
          );
        })}

        <div className="term-input-row">
          <span className="term-prompt">retroos&gt;</span>
          <input
            ref={inputRef}
            type="text"
            className="term-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
