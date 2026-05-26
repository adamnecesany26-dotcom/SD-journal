interface SelectProps<T extends string> {
  label?: string;
  value: T;
  options: readonly T[] | T[];
  onChange: (value: T) => void;
  name?: string;
  id?: string;
  formatOption?: (value: T) => string;
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  name,
  id,
  formatOption,
}: SelectProps<T>) {
  const selectId = id ?? name;
  return (
    <label className="field" htmlFor={selectId}>
      {label && <span className="field-label">{label}</span>}
      <select
        id={selectId}
        name={name}
        className="field-input field-select"
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {formatOption ? formatOption(opt) : opt}
          </option>
        ))}
      </select>
    </label>
  );
}
