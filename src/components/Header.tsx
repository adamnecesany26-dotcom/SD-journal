import { useTradeStore } from "../store/useTradeStore";
import { TIMEFRAMES } from "../types/trade";
import { exportCSV, exportJSON } from "../utils/exporters";
import { Button } from "./ui/Button";

export function Header() {
  const records = useTradeStore((s) => s.records);
  const filters = useTradeStore((s) => s.filters);
  const setFilter = useTradeStore((s) => s.setFilter);
  const resetFilters = useTradeStore((s) => s.resetFilters);
  const clearAll = useTradeStore((s) => s.clearAll);

  const hasFilters =
    filters.ticker.trim().length > 0 || filters.timeframe.length > 0;

  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden />
        <div>
          <h1>SD Journal</h1>
          <p>Supply &amp; demand zone performance log</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="filter-group">
          <input
            className="field-input filter-input"
            type="text"
            placeholder="Filter ticker"
            value={filters.ticker}
            onChange={(e) => setFilter("ticker", e.target.value)}
          />
          <select
            className="field-input field-select filter-select"
            value={filters.timeframe}
            onChange={(e) => setFilter("timeframe", e.target.value)}
          >
            <option value="">All TF</option>
            {TIMEFRAMES.map((tf) => (
              <option key={tf} value={tf}>
                {tf}
              </option>
            ))}
          </select>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              Clear
            </Button>
          )}
        </div>

        <div className="header-buttons">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => exportJSON(records)}
            disabled={records.length === 0}
            title="Export all records as JSON"
          >
            Export JSON
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => exportCSV(records)}
            disabled={records.length === 0}
            title="Export all records as CSV"
          >
            Export CSV
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              if (
                records.length > 0 &&
                confirm(`Delete all ${records.length} records? This cannot be undone.`)
              ) {
                clearAll();
              }
            }}
            disabled={records.length === 0}
          >
            Clear all
          </Button>
        </div>
      </div>
    </header>
  );
}
