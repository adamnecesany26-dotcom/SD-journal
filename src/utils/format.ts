export const formatR = (value: number): string => {
  if (!Number.isFinite(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}R`;
};

export const formatPct = (value: number): string => {
  if (!Number.isFinite(value)) return "—";
  return `${value.toFixed(0)}%`;
};

export const formatDate = (timestamp: number): string => {
  const d = new Date(timestamp);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export const rTone = (value: number): "pos" | "neg" | "zero" => {
  if (value > 0) return "pos";
  if (value < 0) return "neg";
  return "zero";
};
