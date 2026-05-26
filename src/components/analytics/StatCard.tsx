interface StatCardProps {
  label: string;
  value: string;
  tone?: "pos" | "neg" | "zero" | "neutral";
  sub?: string;
}

export function StatCard({ label, value, tone = "neutral", sub }: StatCardProps) {
  return (
    <div className={`stat stat--${tone}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}
