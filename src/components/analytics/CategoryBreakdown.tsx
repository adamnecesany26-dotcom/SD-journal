import type { CategoryStat } from "../../utils/analytics";
import { formatPct, formatR, rTone } from "../../utils/format";

interface CategoryBreakdownProps {
  title: string;
  stats: CategoryStat[];
}

export function CategoryBreakdown({ title, stats }: CategoryBreakdownProps) {
  if (stats.length === 0) {
    return (
      <div className="card breakdown">
        <h3>{title}</h3>
        <p className="empty">No data yet.</p>
      </div>
    );
  }

  const maxAbs = Math.max(...stats.map((s) => Math.abs(s.avgR)), 0.01);

  return (
    <div className="card breakdown">
      <h3>{title}</h3>
      <ul className="breakdown-list">
        {stats.map((s) => {
          const tone = rTone(s.avgR);
          const widthPct = (Math.abs(s.avgR) / maxAbs) * 100;
          return (
            <li key={s.key} className="breakdown-row">
              <div className="breakdown-row-head">
                <span className="breakdown-key">{s.key}</span>
                <span className="breakdown-meta">
                  <span className="meta-count">{s.count} trades</span>
                  <span className="meta-winrate">{formatPct(s.winrate)}</span>
                  <span className={`meta-r meta-r--${tone}`}>
                    {formatR(s.avgR)}
                  </span>
                </span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar bar--${tone}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
