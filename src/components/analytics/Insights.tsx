import type { Insight } from "../../utils/analytics";

interface InsightsProps {
  insights: Insight[];
}

export function Insights({ insights }: InsightsProps) {
  return (
    <div className="card insights">
      <h3>Key insights</h3>
      {insights.length === 0 ? (
        <p className="empty">No actionable patterns yet.</p>
      ) : (
        <ul className="insights-list">
          {insights.map((insight, i) => (
            <li key={i} className={`insight insight--${insight.kind}`}>
              <span className="insight-dot" aria-hidden />
              <span>{insight.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
