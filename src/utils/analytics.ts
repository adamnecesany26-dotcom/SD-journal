import type { TradeRecord } from "../types/trade";

export interface OverviewStats {
  total: number;
  wins: number;
  losses: number;
  breakeven: number;
  winrate: number;
  avgR: number;
  totalR: number;
  bestR: number;
  worstR: number;
}

export interface CategoryStat {
  key: string;
  count: number;
  wins: number;
  winrate: number;
  avgR: number;
  totalR: number;
}

export interface TargetStats {
  total: number;
  wins: number;
  losses: number;
  winrate: number;
  expectancy: number;
  avgWinnerR: number;
  totalAdjustedR: number;
}

export const computeTargetStats = (
  records: TradeRecord[],
  targetR: number,
): TargetStats => {
  const total = records.length;
  if (total === 0) {
    return {
      total: 0,
      wins: 0,
      losses: 0,
      winrate: 0,
      expectancy: 0,
      avgWinnerR: 0,
      totalAdjustedR: 0,
    };
  }

  let wins = 0;
  let winnersSumR = 0;
  for (const r of records) {
    if (r.resultR >= targetR) {
      wins++;
      winnersSumR += r.resultR;
    }
  }
  const losses = total - wins;
  const winrate = (wins / total) * 100;
  const avgWinnerR = wins > 0 ? winnersSumR / wins : 0;
  const totalAdjustedR = winnersSumR - losses;
  const expectancy = totalAdjustedR / total;

  return {
    total,
    wins,
    losses,
    winrate,
    expectancy,
    avgWinnerR,
    totalAdjustedR,
  };
};

export const computeOverview = (records: TradeRecord[]): OverviewStats => {
  if (records.length === 0) {
    return {
      total: 0,
      wins: 0,
      losses: 0,
      breakeven: 0,
      winrate: 0,
      avgR: 0,
      totalR: 0,
      bestR: 0,
      worstR: 0,
    };
  }

  let wins = 0;
  let losses = 0;
  let breakeven = 0;
  let totalR = 0;
  let bestR = -Infinity;
  let worstR = Infinity;

  for (const r of records) {
    totalR += r.resultR;
    if (r.resultR > 0) wins++;
    else if (r.resultR < 0) losses++;
    else breakeven++;
    if (r.resultR > bestR) bestR = r.resultR;
    if (r.resultR < worstR) worstR = r.resultR;
  }

  return {
    total: records.length,
    wins,
    losses,
    breakeven,
    winrate: (wins / records.length) * 100,
    avgR: totalR / records.length,
    totalR,
    bestR,
    worstR,
  };
};

export const groupBy = <T, K extends string>(
  records: T[],
  getKey: (r: T) => K,
): Record<K, T[]> => {
  const result = {} as Record<K, T[]>;
  for (const record of records) {
    const key = getKey(record);
    if (!result[key]) result[key] = [];
    result[key].push(record);
  }
  return result;
};

export const buildCategoryStats = <K extends keyof TradeRecord>(
  records: TradeRecord[],
  field: K,
): CategoryStat[] => {
  const grouped = groupBy(records, (r) => String(r[field]));
  const stats: CategoryStat[] = Object.entries(grouped).map(([key, items]) => {
    const totalR = items.reduce((sum, r) => sum + r.resultR, 0);
    const wins = items.filter((r) => r.resultR > 0).length;
    return {
      key,
      count: items.length,
      wins,
      winrate: (wins / items.length) * 100,
      avgR: totalR / items.length,
      totalR,
    };
  });
  stats.sort((a, b) => b.avgR - a.avgR);
  return stats;
};

export interface Insight {
  kind: "good" | "bad" | "info";
  text: string;
}

export const generateInsights = (records: TradeRecord[]): Insight[] => {
  const insights: Insight[] = [];
  if (records.length < 3) {
    insights.push({
      kind: "info",
      text: "Add at least 3 trades to unlock insights.",
    });
    return insights;
  }

  const fields: Array<{
    key: keyof TradeRecord;
    label: string;
  }> = [
    { key: "zonePosition", label: "zonePosition" },
    { key: "zoneType", label: "zoneType" },
    { key: "htfTrend", label: "htfTrend" },
    { key: "retracement", label: "retracement" },
    { key: "separation", label: "separation" },
  ];

  for (const { key, label } of fields) {
    const stats = buildCategoryStats(records, key).filter((s) => s.count >= 2);
    if (stats.length === 0) continue;

    const best = stats[0];
    const worst = stats[stats.length - 1];

    if (best.avgR > 0 && best.count >= 2) {
      insights.push({
        kind: "good",
        text: `Best ${label}: "${best.key}" — avg R ${best.avgR.toFixed(2)}, winrate ${best.winrate.toFixed(0)}% (${best.count} trades).`,
      });
    }

    if (worst.avgR < 0 && worst.count >= 2 && worst.key !== best.key) {
      insights.push({
        kind: "bad",
        text: `Avoid ${label}="${worst.key}" — avg R ${worst.avgR.toFixed(2)} across ${worst.count} trades.`,
      });
    }
  }

  const comboMap = new Map<
    string,
    { count: number; totalR: number; wins: number }
  >();
  for (const r of records) {
    const k = `${r.zoneType} + ${r.zonePosition} + ${r.retracement} retracement`;
    const cur = comboMap.get(k) ?? { count: 0, totalR: 0, wins: 0 };
    cur.count++;
    cur.totalR += r.resultR;
    if (r.resultR > 0) cur.wins++;
    comboMap.set(k, cur);
  }
  const combos = Array.from(comboMap.entries())
    .filter(([, v]) => v.count >= 2)
    .map(([k, v]) => ({
      key: k,
      count: v.count,
      avgR: v.totalR / v.count,
      winrate: (v.wins / v.count) * 100,
    }))
    .sort((a, b) => b.avgR - a.avgR);

  if (combos.length > 0 && combos[0].avgR > 0) {
    const top = combos[0];
    insights.push({
      kind: "good",
      text: `Best combo: ${top.key} — avg R ${top.avgR.toFixed(2)}, winrate ${top.winrate.toFixed(0)}% (${top.count} trades).`,
    });
  }
  if (combos.length > 1 && combos[combos.length - 1].avgR < 0) {
    const bot = combos[combos.length - 1];
    insights.push({
      kind: "bad",
      text: `Worst combo: ${bot.key} — avg R ${bot.avgR.toFixed(2)} (${bot.count} trades).`,
    });
  }

  const flagFields: Array<{ key: keyof TradeRecord; label: string }> = [
    { key: "inducement", label: "with inducement" },
    { key: "aroundKeyLevels", label: "around key levels" },
    { key: "cleanBase", label: "with clean base" },
  ];
  for (const { key, label } of flagFields) {
    const positives = records.filter((r) => r[key] === true);
    const negatives = records.filter((r) => r[key] === false);
    if (positives.length >= 2 && negatives.length >= 2) {
      const avgPos =
        positives.reduce((s, r) => s + r.resultR, 0) / positives.length;
      const avgNeg =
        negatives.reduce((s, r) => s + r.resultR, 0) / negatives.length;
      const diff = avgPos - avgNeg;
      if (Math.abs(diff) >= 0.3) {
        if (diff > 0) {
          insights.push({
            kind: "good",
            text: `Trades ${label} perform +${diff.toFixed(2)}R better on average.`,
          });
        } else {
          insights.push({
            kind: "bad",
            text: `Trades ${label} perform ${diff.toFixed(2)}R worse on average.`,
          });
        }
      }
    }
  }

  return insights;
};
