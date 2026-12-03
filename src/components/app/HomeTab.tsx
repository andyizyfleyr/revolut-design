"use client";

import type { ReactNode } from "react";
import { formatMoney } from "@/lib/amount";
import { ME, type Account } from "@/lib/config";
import { STRINGS } from "@/lib/strings";
import type { Transaction } from "@/lib/types";
import { Bell, Check, ChevronDown, Eye, EyeOff, Flag, Plus, ArrowUpRight, ArrowDownLeft, Swap } from "@/components/icons";
import { TransactionList } from "./TransactionList";

interface Props {
  accounts: Account[];
  selectedId: string;
  txs: Transaction[];
  hidden: boolean;
  scrollKey: number;
  onToggleHidden: () => void;
  onBell: () => void;
  onOpenAccounts: () => void;
  onPickAccount: (id: string) => void;
  onNewAccount: () => void;
  onSend: () => void;
  onRequest: () => void;
  onAdd: () => void;
  onExchange: () => void;
  onSeeAll: () => void;
  onTx: (tx: Transaction) => void;
}

const ACTIONS: { label: string; Icon: (p: { width: number; height: number }) => ReactNode; key: "onSend" | "onRequest" | "onAdd" | "onExchange" }[] = [
  { label: STRINGS.send, Icon: ArrowUpRight, key: "onSend" },
  { label: STRINGS.request, Icon: ArrowDownLeft, key: "onRequest" },
  { label: STRINGS.addMoney, Icon: Plus, key: "onAdd" },
  { label: STRINGS.exchange, Icon: Swap, key: "onExchange" },
];

export function HomeTab(props: Props) {
  const { accounts, selectedId, txs, hidden, scrollKey } = props;
  const selected = accounts.find((a) => a.id === selectedId) ?? accounts[0];

  return (
    <div key={scrollKey} className="no-scrollbar h-full overflow-y-auto" style={{ overscrollBehavior: "contain", WebkitOverflowScrolling: "touch" }}>
      {/* en-tête */}
      <div className="flex items-center justify-between px-5 pt-2">
        <div className="flex items-center gap-2.5">
          <img src={ME.avatar} alt="" draggable={false} className="h-9 w-9 rounded-full object-cover" />
          <span className="text-[15px] font-semibold text-white">{ME.firstName}</span>
        </div>
        <div className="flex items-center gap-1">
          <IconButton onClick={props.onToggleHidden} label={hidden ? STRINGS.showBalances : STRINGS.hideBalances}>
            {hidden ? <EyeOff width={20} height={20} /> : <Eye width={20} height={20} />}
          </IconButton>
          <IconButton onClick={props.onBell} label={STRINGS.notifications}>
            <Bell width={20} height={20} />
          </IconButton>
        </div>
      </div>

      {/* solde */}
      <div className="mt-7 flex flex-col items-center px-5">
        <button
          onClick={props.onOpenAccounts}
          className="flex h-8 items-center gap-1.5 rounded-full bg-white/[0.11] pl-2.5 pr-2 text-[13px] font-medium text-white transition-transform active:scale-[0.97]"
        >
          <Flag code={selected.code} size={16} />
          {selected.name}
          <ChevronDown width={14} height={14} className="text-[#a8adc7]" />
        </button>
        <div className="mt-3 whitespace-nowrap text-[40px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
          {hidden ? "••••" : formatMoney(selected.balance, selected.symbol)}
        </div>
      </div>

      {/* actions rapides */}
      <div className="mt-8 grid grid-cols-4 gap-2 px-5">
        {ACTIONS.map(({ label, Icon, key }) => (
          <button key={label} onClick={props[key]} className="flex flex-col items-center gap-2 transition-transform active:scale-95">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/[0.11] text-white">
              <Icon width={22} height={22} />
            </span>
            <span className="text-[12px] font-medium text-white">{label}</span>
          </button>
        ))}
      </div>

      {/* comptes */}
      <div className="no-scrollbar mt-8 flex gap-2.5 overflow-x-auto px-5">
        {accounts.map((a) => {
          const active = a.id === selectedId;
          return (
            <button
              key={a.id}
              onClick={() => props.onPickAccount(a.id)}
              aria-pressed={active}
              className="relative flex h-[84px] w-[150px] shrink-0 flex-col justify-between rounded-2xl bg-white/[0.11] p-3.5 text-left transition-transform active:scale-[0.98]"
            >
              <span className="flex items-center gap-1.5 pr-5 text-[12px] text-[#a8adc7]">
                <Flag code={a.code} size={14} />
                {a.name}
              </span>
              <span className="text-[16px] font-semibold text-white tabular-nums">{hidden ? "••••" : formatMoney(a.balance, a.symbol)}</span>
              {active && (
                <span
                  aria-hidden
                  className="absolute right-3 top-3 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#1221e2] text-white"
                >
                  <Check width={11} height={11} />
                </span>
              )}
            </button>
          );
        })}
        <button
          onClick={props.onNewAccount}
          className="flex h-[84px] w-[150px] shrink-0 flex-col justify-between rounded-2xl border border-dashed border-white/15 p-3.5 text-left transition-transform active:scale-[0.98]"
        >
          <Plus width={18} height={18} className="text-[#a8adc7]" />
          <span className="text-[13px] font-medium text-[#a8adc7]">{STRINGS.newAccount}</span>
        </button>
      </div>

      {/* transactions */}
      <div className="mt-8 flex items-center justify-between px-5">
        <h2 className="text-[17px] font-semibold text-white">{STRINGS.transactions}</h2>
        <button onClick={props.onSeeAll} className="text-[14px] font-medium text-[#5b6cff]">
          {STRINGS.seeAll}
        </button>
      </div>
      <div className="pb-6">
        <TransactionList txs={txs} hidden={hidden} onPick={props.onTx} />
      </div>
    </div>
  );
}

export function IconButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors active:bg-white/10">
      {children}
    </button>
  );
}
