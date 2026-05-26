import { useTradeStore } from "../store/useTradeStore";
import type { TradeRecord } from "../types/trade";
import { formatDate, formatR, rTone } from "../utils/format";

interface RecordsTableProps {
  records: TradeRecord[];
  totalCount: number;
}

export function RecordsTable({ records, totalCount }: RecordsTableProps) {
  const deleteRecord = useTradeStore((s) => s.deleteRecord);

  return (
    <div className="card records">
      <header className="records-header">
        <h3>Records</h3>
        <span className="records-count">
          {records.length === totalCount
            ? `${totalCount} total`
            : `${records.length} of ${totalCount}`}
        </span>
      </header>

      {records.length === 0 ? (
        <p className="empty">No records match the current filters.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Ticker</th>
                <th>TF</th>
                <th>Type</th>
                <th>Position</th>
                <th>Trend</th>
                <th className="num">R</th>
                <th aria-label="actions" />
              </tr>
            </thead>
            <tbody>
              {records.map((r) => {
                const tone = rTone(r.resultR);
                return (
                  <tr key={r.id}>
                    <td className="muted">{formatDate(r.createdAt)}</td>
                    <td className="strong">{r.ticker}</td>
                    <td>{r.timeframe}</td>
                    <td>
                      <span className={`pill pill--${r.zoneType}`}>
                        {r.zoneType}
                      </span>
                    </td>
                    <td>{r.zonePosition}</td>
                    <td>{r.htfTrend}</td>
                    <td className={`num r-${tone}`}>{formatR(r.resultR)}</td>
                    <td>
                      <button
                        type="button"
                        className="row-delete"
                        title="Delete trade"
                        aria-label={`Delete ${r.ticker} trade`}
                        onClick={() => {
                          if (confirm(`Delete ${r.ticker} trade?`)) {
                            deleteRecord(r.id);
                          }
                        }}
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
