import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { TradeFormState, TradeRecord } from "../types/trade";

interface Filters {
  ticker: string;
  timeframe: string;
}

interface TradeStoreState {
  records: TradeRecord[];
  filters: Filters;
  targetR: number;
  addRecord: (data: TradeFormState) => void;
  deleteRecord: (id: string) => void;
  clearAll: () => void;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;
  setTargetR: (value: number) => void;
}

const DEFAULT_TARGET_R = 1.5;

const generateId = (): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
};

const initialFilters: Filters = { ticker: "", timeframe: "" };

export const useTradeStore = create<TradeStoreState>()(
  persist(
    (set) => ({
      records: [],
      filters: initialFilters,
      targetR: DEFAULT_TARGET_R,
      addRecord: (data) =>
        set((state) => ({
          records: [
            {
              id: generateId(),
              createdAt: Date.now(),
              ...data,
              ticker: data.ticker.trim().toUpperCase(),
            },
            ...state.records,
          ],
        })),
      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),
      clearAll: () => set({ records: [] }),
      setFilter: (key, value) =>
        set((state) => ({ filters: { ...state.filters, [key]: value } })),
      resetFilters: () => set({ filters: initialFilters }),
      setTargetR: (value) =>
        set(() => ({
          targetR:
            Number.isFinite(value) && value > 0 ? value : DEFAULT_TARGET_R,
        })),
    }),
    {
      name: "sd-journal:v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        records: state.records,
        targetR: state.targetR,
      }),
    },
  ),
);
