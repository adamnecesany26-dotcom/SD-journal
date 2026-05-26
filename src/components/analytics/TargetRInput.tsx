import { useState } from "react";
import type { ChangeEvent } from "react";
import { useTradeStore } from "../../store/useTradeStore";

export function TargetRInput() {
  const targetR = useTradeStore((s) => s.targetR);
  const setTargetR = useTradeStore((s) => s.setTargetR);
  const [text, setText] = useState(String(targetR));

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);
    const v = parseFloat(raw.replace(",", "."));
    if (Number.isFinite(v) && v > 0) {
      setTargetR(v);
    }
  };

  const handleBlur = () => {
    const v = parseFloat(text.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) {
      setText(String(targetR));
    } else {
      setText(String(v));
    }
  };

  return (
    <label className="target-r" title="Trades with R below this threshold count as -1R losses">
      <span className="target-r-label">Target R</span>
      <div className="target-r-control">
        <input
          type="number"
          step="0.1"
          min="0.1"
          className="target-r-input"
          value={text}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-label="Target R threshold"
        />
        <span className="target-r-suffix">R</span>
      </div>
    </label>
  );
}
