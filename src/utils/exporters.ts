import type { TradeRecord } from "../types/trade";

const triggerDownload = (
  filename: string,
  content: string,
  mime: string,
): void => {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const dateStamp = (): string => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
};

export const exportJSON = (records: TradeRecord[]): void => {
  const json = JSON.stringify(records, null, 2);
  triggerDownload(`sd-journal-${dateStamp()}.json`, json, "application/json");
};

const escapeCsv = (value: unknown): string => {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

export const exportCSV = (records: TradeRecord[]): void => {
  const headers: Array<keyof TradeRecord> = [
    "id",
    "createdAt",
    "ticker",
    "timeframe",
    "zoneType",
    "zonePosition",
    "inducement",
    "htfTrend",
    "aroundKeyLevels",
    "cleanBase",
    "separation",
    "retracement",
    "resultR",
  ];

  const lines = [headers.join(",")];
  for (const r of records) {
    const row = headers.map((h) => {
      if (h === "createdAt") return escapeCsv(new Date(r[h]).toISOString());
      return escapeCsv(r[h]);
    });
    lines.push(row.join(","));
  }
  triggerDownload(`sd-journal-${dateStamp()}.csv`, lines.join("\n"), "text/csv");
};
