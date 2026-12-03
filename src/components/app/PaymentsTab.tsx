"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/geom";
import { STRINGS } from "@/lib/strings";
import type { Transaction } from "@/lib/types";
import { Search } from "@/components/icons";
import { TransactionList } from "./TransactionList";

type Filter = "all" | "sent" | "received" | "pending";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: STRINGS.all },
  { id: "sent", label: STRINGS.out },
  { id: "received", label: STRINGS.in },
  { id: "pending", label: STRINGS.pending },
];

export function PaymentsTab({ txs, hidden, onTx }: { txs: Transaction[]; hidden: boolean; onTx: (tx: Transaction) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return txs.filter((tx) => {
      if (filter === "sent" && tx.amount >= 0) return false;
      if (filter === "received" && tx.amount <= 0) return false;
      if (filter === "pending" && !tx.pending) return false;
      if (q && !(`${tx.title} ${tx.subtitle}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [txs, filter, query]);

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-2">
        <h1 className="text-[24px] font-semibold tracking-tight text-white">{STRINGS.payments}</h1>
        <div className="mt-3 flex h-11 items-center gap-2 rounded-full bg-white/[0.11] px-3.5">
          <Search width={18} height={18} className="shrink-0 text-[#8e8e93]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={STRINGS.searchPayments}
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8e8e93]"
          />
        </div>
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "h-9 shrink-0 rounded-full px-4 text-[13px] font-medium transition-colors",
              filter === f.id ? "bg-white text-black" : "bg-white/[0.11] text-white",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="no-scrollbar mt-1 min-h-0 flex-1 overflow-y-auto pb-6" style={{ overscrollBehavior: "contain" }}>
        <TransactionList txs={filtered} hidden={hidden} onPick={onTx} />
      </div>
    </div>
  );
}
