# SD Journal

A local-first journal and analytics dashboard for **supply & demand zone** trades. Built with Vite + React + TypeScript + Zustand. No backend, all data stored in `localStorage`.

## Features

- **Form (left ~35%)** for logging trades with all zone characteristics
- **Analytics dashboard (right ~65%)** with overview KPIs, per-category breakdown bars, and rule-based insights
- **Records table** with newest-first sort, ticker/timeframe filters, per-row delete
- **Export** all records to JSON or CSV
- **Keyboard friendly**: `Ctrl/Cmd + Enter` saves the form
- **Persisted** to `localStorage` via Zustand `persist` middleware
- **Color coding**: positive R green, negative R red

## Stack

- Vite 8
- React 19 + TypeScript
- Zustand (state + localStorage persistence)
- Plain CSS (no framework)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Data model

Each `TradeRecord` contains:

| field             | type                                                                                |
| ----------------- | ----------------------------------------------------------------------------------- |
| `id`              | uuid string                                                                         |
| `createdAt`       | timestamp (ms)                                                                      |
| `ticker`          | string                                                                              |
| `timeframe`       | string                                                                              |
| `zoneType`        | `"supply"` \| `"demand"`                                                            |
| `zonePosition`    | `"discount-extreme"` \| `"discount"` \| `"mid-range"` \| `"premium"` \| `"premium-extreme"` |
| `inducement`      | boolean                                                                             |
| `htfTrend`        | `"up"` \| `"down"` \| `"range"`                                                     |
| `aroundKeyLevels` | boolean                                                                             |
| `cleanBase`       | boolean                                                                             |
| `separation`      | `"separated"` \| `"another-zone"` \| `"high-low"`                                   |
| `retracement`     | `"fast"` \| `"slow"`                                                                |
| `resultR`         | number (negative, zero, or positive)                                                |

## Project structure

```
src/
├── components/
│   ├── analytics/
│   │   ├── CategoryBreakdown.tsx   # per-category stats with mini bar chart
│   │   ├── Insights.tsx            # auto-generated rule-based insights
│   │   └── StatCard.tsx            # KPI tile
│   ├── ui/
│   │   ├── Button.tsx              # reusable button (primary/ghost/danger)
│   │   ├── Input.tsx               # reusable input with label/error/hint
│   │   ├── Select.tsx              # reusable enum select
│   │   └── Toggle.tsx              # reusable yes/no toggle
│   ├── Analytics.tsx               # right panel dashboard
│   ├── Header.tsx                  # filters + export + clear-all
│   ├── RecordsTable.tsx            # all records table w/ delete
│   └── TradeForm.tsx               # left panel form
├── store/
│   └── useTradeStore.ts            # Zustand store w/ persist middleware
├── types/
│   └── trade.ts                    # TradeRecord, enums, defaults
├── utils/
│   ├── analytics.ts                # overview, breakdowns, insights
│   ├── exporters.ts                # JSON / CSV download helpers
│   └── format.ts                   # R / % / date formatters
├── App.tsx                         # split layout
├── index.css                       # complete design system
└── main.tsx                        # entry point
```

## Insights logic

Rule-based, no AI:

- For each categorical field (`zonePosition`, `zoneType`, `htfTrend`, `retracement`, `separation`), the bucket with the highest avg-R is surfaced as best, and any bucket with negative avg-R (≥ 2 trades) as "avoid".
- Best/worst combo of `zoneType + zonePosition + retracement`.
- Boolean flags (`inducement`, `aroundKeyLevels`, `cleanBase`) are compared as paired distributions and surfaced when avg-R diverges by ≥ 0.3R.
- Requires at least 3 trades to start producing insights.

## Storage

- All records live in `localStorage` under the key `sd-journal:v1`.
- Filter state is intentionally **not** persisted (resets on reload).
- Use **Clear all** in the header to wipe storage.
