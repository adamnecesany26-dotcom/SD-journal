export type ZoneType = "supply" | "demand";

export type ZonePosition =
  | "discount-extreme"
  | "discount"
  | "mid-range"
  | "premium"
  | "premium-extreme";

export type HtfTrend = "up" | "down" | "range";

export type Separation = "separated" | "another-zone" | "high-low";

export type Retracement = "fast" | "slow";

export interface TradeRecord {
  id: string;
  createdAt: number;
  ticker: string;
  timeframe: string;
  zoneType: ZoneType;
  zonePosition: ZonePosition;
  inducement: boolean;
  htfTrend: HtfTrend;
  aroundKeyLevels: boolean;
  cleanBase: boolean;
  separation: Separation;
  retracement: Retracement;
  resultR: number;
}

export type TradeFormState = Omit<TradeRecord, "id" | "createdAt">;

export const ZONE_TYPES: ZoneType[] = ["supply", "demand"];

export const ZONE_POSITIONS: ZonePosition[] = [
  "discount-extreme",
  "discount",
  "mid-range",
  "premium",
  "premium-extreme",
];

export const HTF_TRENDS: HtfTrend[] = ["up", "down", "range"];

export const SEPARATIONS: Separation[] = [
  "separated",
  "another-zone",
  "high-low",
];

export const RETRACEMENTS: Retracement[] = ["fast", "slow"];

export const TIMEFRAMES = ["1m", "5m", "15m", "30m", "1H", "4H", "D", "W", "M"];

export const DEFAULT_FORM: TradeFormState = {
  ticker: "",
  timeframe: "1H",
  zoneType: "demand",
  zonePosition: "discount",
  inducement: false,
  htfTrend: "up",
  aroundKeyLevels: false,
  cleanBase: false,
  separation: "separated",
  retracement: "slow",
  resultR: 0,
};
