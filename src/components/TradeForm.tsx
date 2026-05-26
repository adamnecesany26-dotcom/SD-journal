import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { useTradeStore } from "../store/useTradeStore";
import {
  DEFAULT_FORM,
  HTF_TRENDS,
  RETRACEMENTS,
  SEPARATIONS,
  TIMEFRAMES,
  ZONE_POSITIONS,
  ZONE_TYPES,
  type TradeFormState,
} from "../types/trade";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Toggle } from "./ui/Toggle";
import { Button } from "./ui/Button";

interface FormErrors {
  ticker?: string;
  resultR?: string;
}

export function TradeForm() {
  const addRecord = useTradeStore((s) => s.addRecord);
  const [form, setForm] = useState<TradeFormState>(DEFAULT_FORM);
  const [resultRText, setResultRText] = useState<string>("0");
  const [errors, setErrors] = useState<FormErrors>({});
  const [justSaved, setJustSaved] = useState(false);

  const update = <K extends keyof TradeFormState>(
    key: K,
    value: TradeFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setForm(DEFAULT_FORM);
    setResultRText("0");
    setErrors({});
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (!form.ticker.trim()) next.ticker = "Ticker is required";

    const parsedR = Number(resultRText.replace(",", "."));
    if (!Number.isFinite(parsedR)) next.resultR = "Must be a number";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    addRecord({ ...form, resultR: parsedR });
    reset();
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1200);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.requestSubmit();
    }
  };

  return (
    <form
      className="card form"
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      autoComplete="off"
    >
      <header className="form-header">
        <h2>New trade</h2>
        <span className="form-hint">Press Ctrl/Cmd + Enter to save</span>
      </header>

      <div className="form-row form-row--two">
        <Input
          label="Ticker"
          name="ticker"
          placeholder="e.g. EURUSD"
          value={form.ticker}
          onChange={(e) => update("ticker", e.target.value)}
          error={errors.ticker}
          autoFocus
        />
        <Select
          label="Timeframe"
          name="timeframe"
          value={form.timeframe}
          options={TIMEFRAMES}
          onChange={(v) => update("timeframe", v)}
        />
      </div>

      <div className="form-row form-row--two">
        <Select
          label="Zone type"
          name="zoneType"
          value={form.zoneType}
          options={ZONE_TYPES}
          onChange={(v) => update("zoneType", v)}
        />
        <Select
          label="HTF trend"
          name="htfTrend"
          value={form.htfTrend}
          options={HTF_TRENDS}
          onChange={(v) => update("htfTrend", v)}
        />
      </div>

      <Select
        label="Zone position"
        name="zonePosition"
        value={form.zonePosition}
        options={ZONE_POSITIONS}
        onChange={(v) => update("zonePosition", v)}
      />

      <div className="form-row form-row--two">
        <Select
          label="Separation"
          name="separation"
          value={form.separation}
          options={SEPARATIONS}
          onChange={(v) => update("separation", v)}
        />
        <Select
          label="Retracement"
          name="retracement"
          value={form.retracement}
          options={RETRACEMENTS}
          onChange={(v) => update("retracement", v)}
        />
      </div>

      <div className="toggle-grid">
        <Toggle
          label="Inducement"
          value={form.inducement}
          onChange={(v) => update("inducement", v)}
        />
        <Toggle
          label="Around key levels"
          value={form.aroundKeyLevels}
          onChange={(v) => update("aroundKeyLevels", v)}
        />
        <Toggle
          label="Clean base"
          value={form.cleanBase}
          onChange={(v) => update("cleanBase", v)}
        />
      </div>

      <Input
        label="Result (R)"
        name="resultR"
        type="text"
        inputMode="decimal"
        placeholder="e.g. 1.5 or -0.5"
        value={resultRText}
        onChange={(e) => setResultRText(e.target.value)}
        error={errors.resultR}
        hint="Negative, zero, or positive"
      />

      <div className="form-actions">
        <Button type="submit" variant="primary">
          {justSaved ? "Saved ✓" : "Save trade"}
        </Button>
        <Button type="button" variant="ghost" onClick={reset}>
          Reset
        </Button>
      </div>
    </form>
  );
}
