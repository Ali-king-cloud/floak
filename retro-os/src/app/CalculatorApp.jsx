import { useEffect, useState } from "react";

function compute(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? "Error" : a / b;
    default:
      return b;
  }
}

function formatNum(val) {
  if (val === "Error") return "Error";
  const str = String(Number(Number(val).toPrecision(10)));
  return str.length > 13 ? Number(val).toExponential(5) : str;
}

export function CalculatorApp() {
  const [display, setDisplay] = useState("0");
  const [acc, setAcc] = useState(null);
  const [op, setOp] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [expr, setExpr] = useState("");

  const inputDigit = (d) => {
    if (display === "Error" || waiting) {
      setDisplay(d);
      setWaiting(false);
    } else {
      setDisplay(display === "0" ? d : display.length < 13 ? display + d : display);
    }
  };

  const inputDot = () => {
    if (waiting || display === "Error") {
      setDisplay("0.");
      setWaiting(false);
    } else if (!display.includes(".")) {
      setDisplay(`${display}.`);
    }
  };

  const clear = () => {
    setDisplay("0");
    setAcc(null);
    setOp(null);
    setWaiting(false);
    setExpr("");
  };

  const backspace = () => {
    if (waiting || display === "Error") return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  const toggleSign = () => {
    if (display === "0" || display === "Error") return;
    setDisplay(display.startsWith("-") ? display.slice(1) : `-${display}`);
  };

  const percent = () => {
    if (display === "Error") return;
    setDisplay(formatNum(Number(display) / 100));
  };

  const handleOp = (nextOp) => {
    if (display === "Error") return;
    const current = Number(display);
    if (acc === null) {
      setAcc(current);
      setExpr(`${display} ${nextOp}`);
    } else if (!waiting && op) {
      const result = compute(acc, current, op);
      if (result === "Error") {
        setDisplay("Error");
        setAcc(null);
        setOp(null);
        setExpr("");
        return;
      }
      const formatted = formatNum(result);
      setDisplay(formatted);
      setAcc(Number(formatted));
      setExpr(`${formatted} ${nextOp}`);
    } else {
      setExpr(`${formatNum(acc)} ${nextOp}`);
    }
    setOp(nextOp);
    setWaiting(true);
  };

  const equals = () => {
    if (op === null || acc === null || display === "Error") return;
    const current = Number(display);
    const result = compute(acc, current, op);
    setExpr(`${formatNum(acc)} ${op} ${display} =`);
    setDisplay(formatNum(result));
    setAcc(null);
    setOp(null);
    setWaiting(true);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key >= "0" && e.key <= "9") inputDigit(e.key);
      else if (e.key === ".") inputDot();
      else if (e.key === "+") handleOp("+");
      else if (e.key === "-") handleOp("−");
      else if (e.key === "*") handleOp("×");
      else if (e.key === "/") handleOp("÷");
      else if (e.key === "Enter" || e.key === "=") equals();
      else if (e.key === "Backspace") backspace();
      else if (e.key === "Escape") clear();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="calc-app">
      <div className="calc-display">
        <div className="calc-expr">{expr || "\u00a0"}</div>
        <div className="calc-value">{display}</div>
      </div>

      <div className="calc-grid">
        <button type="button" className="calc-btn is-fn" onClick={clear}>
          AC
        </button>
        <button type="button" className="calc-btn is-fn" onClick={toggleSign}>
          ±
        </button>
        <button type="button" className="calc-btn is-fn" onClick={percent}>
          %
        </button>
        <button
          type="button"
          className={`calc-btn is-op ${op === "÷" ? "is-active" : ""}`}
          onClick={() => handleOp("÷")}
        >
          ÷
        </button>

        {["7", "8", "9"].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => inputDigit(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          className={`calc-btn is-op ${op === "×" ? "is-active" : ""}`}
          onClick={() => handleOp("×")}
        >
          ×
        </button>

        {["4", "5", "6"].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => inputDigit(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          className={`calc-btn is-op ${op === "−" ? "is-active" : ""}`}
          onClick={() => handleOp("−")}
        >
          −
        </button>

        {["1", "2", "3"].map((d) => (
          <button key={d} type="button" className="calc-btn" onClick={() => inputDigit(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          className={`calc-btn is-op ${op === "+" ? "is-active" : ""}`}
          onClick={() => handleOp("+")}
        >
          +
        </button>

        <button type="button" className="calc-btn is-wide" onClick={() => inputDigit("0")}>
          0
        </button>
        <button type="button" className="calc-btn" onClick={inputDot}>
          .
        </button>
        <button type="button" className="calc-btn is-eq" onClick={equals}>
          =
        </button>
      </div>
    </div>
  );
}
