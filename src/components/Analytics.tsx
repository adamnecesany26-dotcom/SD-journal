import { useMemo } from "react";
import {
  buildCategoryStats,
  computeTargetStats,
  generateInsights,
} from "../utils/analytics";
import { formatPct, formatR, rTone } from "../utils/format";
import { useTradeStore } from "../store/useTradeStore";
import type { TradeRecord } from "../types/trade";
import { StatCard } from "./analytics/StatCard";
import { CategoryBreakdown } from "./analytics/CategoryBreakdown";
import { Insights } from "./analytics/Insights";
import { TargetRInput } from "./analytics/TargetRInput";

interface AnalyticsProps {
  records: TradeRecord[];
}

export function Analytics({ records }: AnalyticsProps) {
  const targetR = useTradeStore((s) => s.targetR);

  const stats = useMemo(
    () => computeTargetStats(records, targetR),
    [records, targetR],
  );
  const insights = useMemo(() => generateInsights(records), [records]);

  const breakdowns = useMemo(
    () => ({
      zonePosition: buildCategoryStats(records, "zonePosition"),
      zoneType: buildCategoryStats(records, "zoneType"),
      htfTrend: buildCategoryStats(records, "htfTrend"),
      retracement: buildCategoryStats(records, "retracement"),
      separation: buildCategoryStats(records, "separation"),
    }),
    [records],
  );

  if (records.length === 0) {
    return (
      <section className="analytics">
        <div className="card empty-state">
          <h2>No trades logged yet</h2>
          <p>
            Add your first supply or demand zone on the left to start building
            your analytics.
          </p>
        </div>
      </section>
    );
  }

  const targetLabel = `${targetR}R`;

  return (
    <section className="analytics">
      <div className="performance-header">
        <span className="performance-hint">
          Trades below target count as −1R
        </span>
        <TargetRInput />
      </div>

      <div className="stats-grid">
        <StatCard label="Total trades" value={String(stats.total)} />
        <StatCard
          label="Winrate"
          value={formatPct(stats.winrate)}
          sub={`${stats.wins}W / ${stats.losses}L @ ${targetLabel}`}
        />
        <StatCard
          label="Expectancy"
          value={formatR(stats.expectancy)}
          tone={rTone(stats.expectancy)}
          sub={`Per trade · Total ${formatR(stats.totalAdjustedR)}`}
        />
        <StatCard
          label="Avg R (winners)"
          value={stats.wins > 0 ? formatR(stats.avgWinnerR) : "—"}
          tone={stats.wins > 0 ? "pos" : "neutral"}
          sub={
            stats.wins > 0
              ? `Across ${stats.wins} winner${stats.wins === 1 ? "" : "s"} ≥ ${targetLabel}`
              : `No trades ≥ ${targetLabel} yet`
          }
        />
      </div>

      <Insights insights={insights} />

      <div className="breakdowns-grid">
        <CategoryBreakdown
          title="By zone position"
          stats={breakdowns.zonePosition}
        />
        <CategoryBreakdown title="By zone type" stats={breakdowns.zoneType} />
        <CategoryBreakdown title="By HTF trend" stats={breakdowns.htfTrend} />
        <CategoryBreakdown
          title="By retracement"
          stats={breakdowns.retracement}
        />
        <CategoryBreakdown
          title="By separation"
          stats={breakdowns.separation}
        />
      </div>
    </section>
  );
}
