"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/geom";
import { formatMoney } from "@/lib/amount";
import { STRINGS } from "@/lib/strings";
import { CARD, EXCHANGE } from "@/lib/config";
import type { Step } from "@/lib/types";
import { Check, Flag } from "@/components/icons";
import { Avatar } from "./RecipientsScreen";

type SuccessStep = Extract<Step, { name: "success" }>;

interface Props {
  step: SuccessStep;
  onDone: (from: DOMRect) => void;
}

export function SuccessScreen({ step, onDone }: Props) {
  const amountRef = useRef<HTMLDivElement>(null);
  const { mode, contact, account } = step;
  const isRequest = mode === "request";
  const isScheduled = !!step.scheduled;
  const converted = formatMoney(step.amount * EXCHANGE.rate, "€");

  const title =
    mode === "send" ? (isScheduled ? STRINGS.scheduled : STRINGS.sent) : mode === "request" ? STRINGS.requestSent : mode === "add" ? STRINGS.added : STRINGS.exchanged;
  const subtitle =
    mode === "send" || mode === "request"
      ? `${mode === "send" ? "à" : "de"} ${contact?.name ?? ""}`
      : mode === "add"
        ? `${STRINGS.debitCard} •••• ${CARD.last4}`
        : `${formatMoney(step.amount, step.symbol)} → ${converted}`;

  const counterparty =
    mode === "send" || mode === "request" ? (contact?.name ?? "") : mode === "add" ? `${STRINGS.card} •••• ${CARD.last4}` : `${EXCHANGE.from} → ${EXCHANGE.to}`;

  const rows: [string, ReactNode][] = [
    [mode === "send" || mode === "exchange" ? STRINGS.to : STRINGS.from, counterparty],
    [STRINGS.account, <span className="inline-flex items-center gap-2"><Flag code={account.code} size={16} />{account.name}</span>],
  ];
  if (step.note) rows.push([STRINGS.note, step.note]);
  rows.push([STRINGS.when, step.scheduled ?? STRINGS.now]);
  rows.push([STRINGS.fee, formatMoney(0, step.symbol)]);
  rows.push([STRINGS.status, isScheduled ? STRINGS.scheduled : isRequest ? STRINGS.pending : STRINGS.completed]);
  rows.push([STRINGS.reference, step.txId.toUpperCase()]);

  return (
    <div className="screen-bg relative flex h-full flex-col">
      <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-5 pt-14">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
          className={cn("flex h-[76px] w-[76px] items-center justify-center rounded-full", isRequest ? "bg-[#1221e2] text-white" : "bg-[#4ade80] text-[#050409]")}
        >
          <Check width={36} height={36} />
        </motion.div>

        {contact && (mode === "send" || mode === "request") && (
          <div className="mt-5">
            <Avatar contact={contact} size={52} />
          </div>
        )}

        <div className={cn("text-[17px] font-semibold text-white", contact ? "mt-3" : "mt-6")}>{title}</div>
        <div ref={amountRef} className="mt-1 whitespace-nowrap text-[44px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
          {step.display}
        </div>
        <div className="mt-2 text-center text-[14px] text-[#a8adc7]">{subtitle}</div>

        <div className="mt-8 w-full overflow-hidden rounded-2xl bg-white/[0.11] text-[14px]">
          {rows.map(([label, value], i) => (
            <div key={label} className={cn("flex items-center justify-between px-4 py-3", i > 0 && "border-t border-white/5")}>
              <span className="text-[#a8adc7]">{label}</span>
              <span className="max-w-[60%] truncate text-right text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-7 pt-4">
        <button
          onClick={() => amountRef.current && onDone(amountRef.current.getBoundingClientRect())}
          className="h-12 w-full rounded-full bg-white text-[15px] font-medium text-black transition-transform active:scale-[0.98]"
        >
          {STRINGS.done}
        </button>
      </div>
    </div>
  );
}
