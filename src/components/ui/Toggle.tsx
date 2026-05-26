interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  hint?: string;
}

export function Toggle({ label, value, onChange, hint }: ToggleProps) {
  return (
    <div className="toggle-row">
      <div className="toggle-text">
        <span className="field-label">{label}</span>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        className={`toggle${value ? " toggle--on" : ""}`}
        onClick={() => onChange(!value)}
      >
        <span className="toggle-thumb" />
        <span className="toggle-state">{value ? "Yes" : "No"}</span>
      </button>
    </div>
  );
}
