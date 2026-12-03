"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/geom";
import { formatMoney, formatSigned } from "@/lib/amount";
import { STRINGS } from "@/lib/strings";
import { CARD } from "@/lib/config";
import type { Account } from "@/lib/config";
import type { ScheduleKey, Transaction } from "@/lib/types";
import { Check, Clock, Flag, ArrowUpRight, ArrowDownLeft, Plus, Swap } from "./icons";

const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 z-30 bg-black/55"
          />
          <motion.div
            key="sheet"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.38, ease: EASE }}
            className="absolute inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-[#1c1c1e] px-4 pb-9 pt-3"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
            {title && <div className="mb-2 px-1 text-[13px] font-medium text-[#a8adc7]">{title}</div>}
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function AccountSheet({
  open,
  accounts,
  selected,
  onClose,
  onPick,
}: {
  open: boolean;
  accounts: Account[];
  selected: string;
  onClose: () => void;
  onPick: (account: Account) => void;
}) {
  return (
    <Sheet open={open} onClose={onClose} title={STRINGS.account}>
      <div className="overflow-hidden rounded-2xl bg-[#2c2c2e]">
        {accounts.map((a, i) => (
          <button
            key={a.id}
            onClick={() => onPick(a)}
            className={cn("flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors active:bg-white/5", i > 0 && "border-t border-white/5")}
          >
            <Flag code={a.code} size={28} />
            <span className="flex-1">
              <span className="block text-[15px] font-medium text-white">{a.name}</span>
              <span className="block text-[12px] text-[#a8adc7]">{STRINGS.account} {a.code}</span>
            </span>
            <span className="text-[15px] tabular-nums text-white">{formatMoney(a.balance, a.symbol)}</span>
            <span className={cn("flex h-5 w-5 items-center justify-center rounded-full", a.id === selected ? "bg-white text-black" : "bg-white/10")}>
              {a.id === selected && <Check width={11} height={11} />}
            </span>
          </button>
        ))}
      </div>
    </Sheet>
  );
}

const SCHEDULE_OPTIONS: { value: ScheduleKey | null; label: string }[] = [
  { value: null, label: STRINGS.sendNow },
  { value: "1h", label: STRINGS.inOneHour },
  { value: "tomorrow", label: STRINGS.tomorrow },
];

export function ScheduleSheet({
  open,
  selected,
  onClose,
  onPick,
}: {
  open: boolean;
  selected: ScheduleKey | null;
  onClose: () => void;
  onPick: (value: ScheduleKey | null) => void;
}) {
  return (
    <Sheet open={open} onClose={onClose} title={STRINGS.when}>
      <div className="overflow-hidden rounded-2xl bg-[#2c2c2e]">
        {SCHEDULE_OPTIONS.map((o, i) => {
          const active = o.value === selected;
          return (
            <button
              key={o.label}
              onClick={() => onPick(o.value)}
              className={cn("flex w-full items-center gap-3 px-4 py-3.5 text-left text-[15px] text-white transition-colors active:bg-white/5", i > 0 && "border-t border-white/5")}
            >
              {o.value ? <Clock width={18} height={18} className="text-[#a8adc7]" /> : <ArrowUpRight width={18} height={18} className="text-[#a8adc7]" />}
              <span className="flex-1">{o.label}</span>
              <span className={cn("flex h-5 w-5 items-center justify-center rounded-full", active ? "bg-white text-black" : "bg-white/10")}>
                {active && <Check width={11} height={11} />}
              </span>
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

export function TransactionSheet({ tx, account, onClose }: { tx: Transaction | null; account?: Account; onClose: () => void }) {
  return (
    <AnimatePresence>
      {tx && (
        <>
          <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 z-30 bg-black/55" />
          <motion.div
            key="tx"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.38, ease: EASE }}
            className="absolute inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-[#1c1c1e] px-5 pb-9 pt-3"
          >
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/20" />
            <TxLogo tx={tx} size={56} />
            <div className="mt-4 text-[13px] text-[#a8adc7]">{tx.title}</div>
            <div className={cn("mt-1 text-[34px] font-semibold tracking-[-0.02em]", amountTone(tx))}>{formatSigned(tx.amount, tx.symbol)}</div>
            <div className="mt-1 text-[13px] text-[#a8adc7]">
              {tx.scheduled ? `${STRINGS.scheduled} · ${tx.scheduled}` : tx.pending ? STRINGS.pending : STRINGS.completed}
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl bg-[#2c2c2e] text-[14px]">
              <Row label={STRINGS.date} value={tx.subtitle.split("·").pop()?.trim() ?? ""} />
              <Row label={tx.amount < 0 ? STRINGS.to : STRINGS.from} value={tx.type === "topup" ? `${STRINGS.card} •••• ${CARD.last4}` : tx.type === "exchange" ? "GBP → EUR" : tx.title} />
              {account && <Row label={STRINGS.account} value={<span className="inline-flex items-center gap-2"><Flag code={account.code} size={16} />{account.name}</span>} />}
              {tx.note && <Row label={STRINGS.note} value={tx.note} />}
              <Row label={STRINGS.fee} value={formatMoney(0, tx.symbol)} />
              <Row label={STRINGS.reference} value={tx.id.toUpperCase()} />
            </div>
            <button
              onClick={onClose}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-medium text-black active:scale-[0.98]"
            >
              {tx.type === "sent" || tx.type === "bill" ? STRINGS.sendAgain : STRINGS.done}
            </button>
            {tx.type !== "sent" && tx.type !== "bill" && (
              <div className="mt-3 text-center text-[12px] text-[#a8adc7]">{STRINGS.card} •••• {CARD.last4}</div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-t border-white/5 px-4 py-3 first:border-t-0">
      <span className="text-[#a8adc7]">{label}</span>
      <span className="inline-flex items-center text-white">{value}</span>
    </div>
  );
}

export function amountTone(tx: Transaction): string {
  if (tx.pending) return "text-[#a8adc7]";
  return tx.amount > 0 ? "text-[#4ade80]" : "text-white";
}

/** Logo rond des lignes et des feuilles : photo, initiales, emoji ou icône vectorielle. */
export function TxLogo({ tx, size = 40 }: { tx: Transaction; size?: number }) {
  const { logo } = tx;
  const dim = { width: size, height: size };
  if (logo.kind === "image") {
    return <img src={logo.value} alt="" draggable={false} className="rounded-full object-cover" style={dim} />;
  }
  if (logo.kind === "initials") {
    return (
      <div className="flex items-center justify-center rounded-full text-[13px] font-semibold text-white" style={{ ...dim, backgroundColor: logo.color }}>
        {logo.value}
      </div>
    );
  }
  if (logo.kind === "emoji") {
    return (
      <div className="flex items-center justify-center rounded-full" style={{ ...dim, backgroundColor: logo.color ?? "#2c2c2e" }}>
        <span style={{ fontSize: size * 0.45 }} aria-hidden>
          {logo.value}
        </span>
      </div>
    );
  }
  const Icon = logo.value === "plus" ? Plus : logo.value === "swap" ? Swap : logo.value === "request" ? ArrowDownLeft : ArrowUpRight;
  return (
    <div className="flex items-center justify-center rounded-full text-white" style={{ ...dim, backgroundColor: logo.color ?? "#2c2c2e" }}>
      <Icon width={size * 0.5} height={size * 0.5} />
    </div>
  );
}
