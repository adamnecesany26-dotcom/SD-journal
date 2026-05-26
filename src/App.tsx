import { useMemo } from "react";
import { Header } from "./components/Header";
import { TradeForm } from "./components/TradeForm";
import { Analytics } from "./components/Analytics";
import { RecordsTable } from "./components/RecordsTable";
import { useTradeStore } from "./store/useTradeStore";

function App() {
  const records = useTradeStore((s) => s.records);
  const filters = useTradeStore((s) => s.filters);

  const filteredRecords = useMemo(() => {
    const tickerQuery = filters.ticker.trim().toUpperCase();
    const tfQuery = filters.timeframe;
    if (!tickerQuery && !tfQuery) return records;
    return records.filter((r) => {
      if (tickerQuery && !r.ticker.includes(tickerQuery)) return false;
      if (tfQuery && r.timeframe !== tfQuery) return false;
      return true;
    });
  }, [records, filters]);

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <aside className="layout-left">
          <TradeForm />
        </aside>
        <section className="layout-right">
          <Analytics records={filteredRecords} />
          <RecordsTable
            records={filteredRecords}
            totalCount={records.length}
          />
        </section>
      </main>
      <footer className="app-footer">
        <span>
          Local-first · {records.length}{" "}
          {records.length === 1 ? "trade" : "trades"} stored in your browser
        </span>
      </footer>
    </div>
  );
}

export default App;
