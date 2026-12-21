import { useEffect, useRef, useState } from "react";

const COLORS = [
  "#f4efe6",
  "#e5a96c",
  "#f26d5b",
  "#f4c95d",
  "#4ade80",
  "#60a5fa",
  "#a78bfa",
  "#171717",
];

export function PaintApp() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const snapshotRef = useRef(null);
  const undoStackRef = useRef([]);

  const [tool, setTool] = useState("brush"); // brush | eraser | rect | circle | line
  const [color, setColor] = useState("#e5a96c");
  const [size, setSize] = useState(5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0000002e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const pushUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    undoStackRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (undoStackRef.current.length > 20) undoStackRef.current.shift();
  };

  const onPointerDown = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e);
    pushUndo();
    drawingRef.current = true;
    startRef.current = pos;
    snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    canvas.setPointerCapture(e.pointerId);

    if (tool === "brush" || tool === "eraser") {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.strokeStyle = tool === "eraser" ? "#181715" : color;
      ctx.lineWidth = tool === "eraser" ? size * 2.5 : size;
      ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
      ctx.stroke();
    }
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPos(e);

    if (tool === "brush" || tool === "eraser") {
      ctx.strokeStyle = tool === "eraser" ? "#181715" : color;
      ctx.lineWidth = tool === "eraser" ? size * 2.5 : size;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      return;
    }

    if (snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    const sx = startRef.current.x;
    const sy = startRef.current.y;

    if (tool === "line") {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "rect") {
      ctx.strokeRect(sx, sy, pos.x - sx, pos.y - sy);
    } else if (tool === "circle") {
      const r = Math.hypot(pos.x - sx, pos.y - sy);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const onPointerUp = () => {
    drawingRef.current = false;
  };

  const handleUndo = () => {
    const prev = undoStackRef.current.pop();
    if (!prev) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.putImageData(prev, 0, 0);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    pushUndo();
    ctx.fillStyle = "#181715";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "retroos-sketch.png";
    a.click();
  };

  return (
    <div className="paint-app">
      <div className="paint-toolbar">
        <div className="paint-group">
          {["brush", "eraser", "line", "rect", "circle"].map((t) => (
            <button
              key={t}
              type="button"
              className={`paint-btn ${tool === t ? "is-active" : ""}`}
              onClick={() => setTool(t)}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="paint-group">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`paint-swatch ${color === c && tool !== "eraser" ? "is-active" : ""}`}
              style={{ background: c }}
              onClick={() => {
                setColor(c);
                if (tool === "eraser") setTool("brush");
              }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>

        <div className="paint-group paint-actions">
          <input
            type="range"
            min={2}
            max={24}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            title={`Brush size: ${size}px`}
          />
          <button type="button" className="paint-btn" onClick={handleUndo}>
            Undo
          </button>
          <button type="button" className="paint-btn" onClick={handleClear}>
            Clear
          </button>
          <button type="button" className="paint-btn is-primary" onClick={handleDownload}>
            Save
          </button>
        </div>
      </div>

      <div className="paint-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={920}
          height={540}
          className="paint-canvas"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </div>
    </div>
  );
}
