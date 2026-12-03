"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/geom";
import { formatSigned } from "@/lib/amount";
import type { Transaction } from "@/lib/types";
import { TxLogo, amountTone } from "@/components/Sheets";
import { STRINGS } from "@/lib/strings";

export function groupTransactions(txs: Transaction[]): { group: string; items: Transaction[] }[] {
  const groups: { group: string; items: Transaction[] }[] = [];
  for (const tx of txs) {
    const last = groups[groups.length - 1];
    if (last && last.group === tx.group) last.items.push(tx);
    else groups.push({ group: tx.group, items: [tx] });
  }
  return groups;
}

interface ListProps {
  txs: Transaction[];
  hidden: boolean;
  onPick: (tx: Transaction) => void;
}

export function TransactionList({ txs, hidden, onPick }: ListProps) {
  const groups = groupTransactions(txs);
  if (txs.length === 0) {
    return <div className="px-5 py-10 text-center text-[14px] text-[#a8adc7]">{STRINGS.noPayments}</div>;
  }
  return (
    <div>
      {groups.map((g) => (
        <div key={g.group}>
          <div className="px-5 pb-1 pt-4 text-[12px] font-medium text-[#a8adc7]">{g.group}</div>
          <div className="px-2">
            {g.items.map((tx) => (
              <TransactionRow key={tx.id} tx={tx} hidden={hidden} onPick={onPick} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TransactionRow({ tx, hidden, onPick }: { tx: Transaction; hidden: boolean; onPick: (tx: Transaction) => void }) {
  const concealed = tx.revealed === false;
  return (
    <motion.button
      type="button"
      onClick={() => onPick(tx)}
      initial={false}
      animate={{ backgroundColor: tx.fresh && !concealed ? ["rgba(255,255,255,0.08)", "rgba(255,255,255,0)"] : "rgba(255,255,255,0)" }}
      transition={{ backgroundColor: { duration: 1.6, ease: "easeOut" } }}
      className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left active:bg-white/5"
    >
      <TxLogo tx={tx} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-medium text-white">{tx.title}</div>
        <div className="truncate text-[12px] text-[#a8adc7]">{tx.subtitle}</div>
      </div>
      <div className="shrink-0 text-right">
        <div data-tamount={tx.id} className={cn("text-[15px] font-semibold tabular-nums", amountTone(tx))} style={{ opacity: concealed ? 0 : 1 }}>
          {hidden ? "••••" : formatSigned(tx.amount, tx.symbol)}
        </div>
        {tx.pending && <div className="text-[11px] text-[#a8adc7]">{tx.scheduled ? STRINGS.scheduled : STRINGS.pending}</div>}
      </div>
    </motion.button>
  );
}
