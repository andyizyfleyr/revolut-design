"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/geom";
import { EMPTY_CALC, amountFontSize, formatMoney, formatNumber, press, result, type Calc } from "@/lib/amount";
import { STRINGS } from "@/lib/strings";
import { plusOneHourLabel } from "@/lib/time";
import { CARD, EXCHANGE, type Account, type Contact } from "@/lib/config";
import type { AmountPayload, ScheduleKey, SendMode } from "@/lib/types";
import { ArrowLeft, Calendar, ChevronDown, Clock, Close, Contactless, Flag, Plus, Sticker, Swap } from "@/components/icons";
import { Keypad } from "@/components/Keypad";
import { AccountSheet, ScheduleSheet } from "@/components/Sheets";
import { Avatar } from "./RecipientsScreen";

interface Props {
  mode: SendMode;
  contact?: Contact;
  account: Account;
  accounts: Account[];
  onAccount: (account: Account) => void;
  onBack: () => void;
  onConfirm: (payload: AmountPayload) => void;
}

const TITLE: Record<SendMode, string> = {
  send: STRINGS.sendMoney,
  request: STRINGS.requestMoney,
  add: STRINGS.addMoneyTitle,
  exchange: STRINGS.exchangeTitle,
};

const EMOJIS = ["🍻", "🍽️", "🎉", "⛽", "🏠", "❤️"];

/** Libellé affiché pour une clé de planification (et envoyé dans le relevé). */
function scheduleLabel(key: ScheduleKey | null): string | null {
  if (key === "1h") return plusOneHourLabel();
  if (key === "tomorrow") return STRINGS.tomorrow;
  return null;
}

export function AmountScreen({ mode, contact, account, accounts, onAccount, onBack, onConfirm }: Props) {
  const [calc, setCalc] = useState<Calc>(EMPTY_CALC);
  const [note, setNote] = useState("");
  const [schedule, setSchedule] = useState<ScheduleKey | null>(null);
  const [sheet, setSheet] = useState<null | "account" | "schedule">(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const amountRef = useRef<HTMLDivElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);

  const value = useMemo(() => result(calc), [calc]);
  const display = calc.expr || "0";
  const fontSize = amountFontSize(display);
  const valid = value != null;
  const converted = value != null ? value * EXCHANGE.rate : null;
  const isPeople = mode === "send" || mode === "request";
  const scheduleText = scheduleLabel(schedule);

  const submit = () => {
    if (value == null || !amountRef.current) return;
    setSent(true);
    onConfirm({
      mode,
      amount: value,
      note: note.trim(),
      scheduled: scheduleText ?? undefined,
      account,
      contact,
      from: amountRef.current.getBoundingClientRect(),
      fontSize,
    });
  };

  // Saisie au clavier physique (aperçu sur ordinateur). Pas de tableau de dépendances : lit l'état à jour.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = document.activeElement as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        if (e.key === "Escape") target.blur();
        return;
      }
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        setCalc((c) => press(c, e.key));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (result(calc) != null) submit();
        else setCalc((c) => press(c, "="));
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        onBack();
        return;
      }
      const map: Record<string, string> = { ".": ".", ",": ".", "+": "+", "-": "-", "*": "×", "/": "÷", "=": "=", Backspace: "⌫" };
      const key = map[e.key];
      if (!key) return;
      e.preventDefault();
      setCalc((c) => press(c, key));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!emojiOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!emojiRef.current?.contains(e.target as Node)) setEmojiOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [emojiOpen]);

  const actionLabel =
    mode === "exchange" ? STRINGS.exchange : mode === "request" ? STRINGS.request : schedule ? STRINGS.schedule : mode === "add" ? STRINGS.addMoney : STRINGS.send;

  return (
    <div className="screen-bg relative flex h-full flex-col">
      <header className="flex shrink-0 items-center gap-2 px-3 pb-1 pt-1">
        <button onClick={onBack} aria-label={STRINGS.back} className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors active:bg-white/10">
          <ArrowLeft width={22} height={22} strokeWidth={2.2} />
        </button>
        <h1 className="text-[17px] font-semibold text-white">{TITLE[mode]}</h1>
      </header>

      {/* milieu : ne défile que si la fenêtre est trop courte */}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3" style={{ overscrollBehavior: "contain" }}>
        {/* destinataire / objet */}
        <div className="flex shrink-0 flex-col items-center">
          {isPeople && contact && (
            <>
              <Avatar contact={contact} size={56} />
              <div className="mt-2.5 text-[17px] font-semibold text-white">{contact.name}</div>
              <div className="text-[13px] text-[#a8adc7] [@media(max-height:700px)]:hidden">{contact.handle}</div>
            </>
          )}
          {mode === "add" && (
            <>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f3d2e] text-[#4ade80]">
                <Plus width={26} height={26} />
              </span>
              <div className="mt-2.5 text-[17px] font-semibold text-white">{STRINGS.addMoneyTitle}</div>
              <div className="text-[13px] text-[#a8adc7]">
                {STRINGS.debitCard} •••• {CARD.last4}
              </div>
            </>
          )}
          {mode === "exchange" && (
            <>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0a0b5d] text-[#5b6cff]">
                <Swap width={26} height={26} />
              </span>
              <div className="mt-2.5 flex items-center gap-2 text-[17px] font-semibold text-white">
                <Flag code="GBP" size={18} />
                {EXCHANGE.from}
                <span className="text-[#a8adc7]">→</span>
                <Flag code="EUR" size={18} />
                {EXCHANGE.to}
              </div>
              <div className="text-[13px] text-[#a8adc7]">
                1 {EXCHANGE.from} = {formatNumber(EXCHANGE.rate)} {EXCHANGE.to}
              </div>
            </>
          )}
        </div>

        {/* montant — origine du morph vers la ligne du relevé */}
        <div className={cn("mt-6 flex shrink-0 flex-col items-center [@media(max-height:700px)]:mt-2", sent && "opacity-0")}>
          <div ref={amountRef} className="flex items-center font-semibold leading-none tracking-[-0.03em] text-white transition-[font-size] duration-150" style={{ fontSize }}>
            <span className="tabular-nums">{display}</span>
            <span className="ml-[0.25em] text-[0.8em] text-[#f5f5f7]">{account.symbol}</span>
            <span className="caret ml-[3px]" />
          </div>
          {mode === "exchange" ? (
            <div className="mt-3 text-[14px] text-[#a8adc7] tabular-nums">
              {converted != null ? `≈ ${formatNumber(Number(converted.toFixed(2)))} €` : STRINGS.noFees}
            </div>
          ) : (
            <div className="mt-3 text-[14px] text-[#a8adc7] [@media(max-height:700px)]:mt-1.5">{mode === "add" ? STRINGS.instant : STRINGS.noFees}</div>
          )}

          {mode === "add" ? (
            <div className="mt-6 flex h-9 items-center gap-2 rounded-full bg-white/[0.11] pl-3 pr-3.5 text-[13px] font-medium text-white">
              <Contactless width={16} height={16} className="text-[#a8adc7]" />
              {STRINGS.debitCard} •••• {CARD.last4}
            </div>
          ) : (
            <button
              onClick={() => setSheet("account")}
              className="mt-6 flex h-9 items-center gap-1.5 rounded-full bg-white/[0.11] pl-2 pr-2 text-[13px] font-medium text-white transition-transform active:scale-[0.97] [@media(max-height:700px)]:mt-3"
            >
              <Flag code={account.code} size={20} />
              <span className="tabular-nums">
                {account.name} · {formatMoney(account.balance, account.symbol)}
              </span>
              <ChevronDown width={14} height={14} className="text-[#a8adc7]" />
            </button>
          )}
        </div>

        <div className="min-h-[16px] flex-1" />

        <AnimatePresence>
          {scheduleText && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mb-2.5 flex shrink-0 items-center gap-1.5 self-center rounded-full bg-white/[0.11] py-1.5 pl-3 pr-1.5 text-[12px] text-[#a8adc7]"
            >
              <Clock width={14} height={14} />
              {scheduleText}
              <button onClick={() => setSchedule(null)} aria-label={STRINGS.removeSchedule} className="flex h-6 w-6 items-center justify-center rounded-full transition-colors active:bg-white/10">
                <Close width={12} height={12} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {isPeople && (
          <div className="flex h-12 shrink-0 items-center rounded-[14px] bg-white/[0.11] pl-4 pr-1.5">
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={STRINGS.addNote}
              maxLength={60}
              autoComplete="off"
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8e8e93]"
            />
            <div ref={emojiRef} className="relative">
              <AnimatePresence>
                {emojiOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full right-0 mb-2 flex gap-0.5 rounded-2xl bg-[#2c2c2e] p-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                  >
                    {EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => {
                          setNote((n) => n + emoji);
                          setEmojiOpen(false);
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[20px] transition-colors active:bg-white/10"
                      >
                        {emoji}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <button type="button" aria-label="Emoji" onClick={() => setEmojiOpen((v) => !v)} className="flex h-9 w-9 items-center justify-center rounded-full text-[#a8adc7] transition-colors active:bg-white/10">
                <Sticker width={22} height={22} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* action principale — toujours visible au-dessus du clavier */}
      <div className={cn("flex shrink-0 gap-2 px-5 pb-3", isPeople ? "pt-2.5" : "pt-4")}>
        {mode === "send" && (
          <button
            onClick={() => setSheet("schedule")}
            aria-label={STRINGS.schedule}
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-[background-color,transform] active:scale-95",
              schedule ? "bg-white text-black" : "bg-white/[0.11] text-white",
            )}
          >
            <Calendar width={22} height={22} />
          </button>
        )}
        <button
          onClick={submit}
          disabled={!valid}
          className={cn(
            "h-12 flex-1 rounded-full text-[15px] font-medium transition-[background-color,transform] active:scale-[0.98]",
            valid ? "bg-white text-black" : "bg-[#2c2c2e] text-[#8e8e93]",
          )}
        >
          {actionLabel}
        </button>
      </div>

      <Keypad onKey={(key) => setCalc((c) => press(c, key))} />

      <AccountSheet
        open={sheet === "account"}
        accounts={accounts}
        selected={account.id}
        onClose={() => setSheet(null)}
        onPick={(a) => {
          onAccount(a);
          setSheet(null);
        }}
      />
      <ScheduleSheet
        open={sheet === "schedule"}
        selected={schedule}
        onClose={() => setSheet(null)}
        onPick={(s) => {
          setSchedule(s);
          setSheet(null);
        }}
      />
    </div>
  );
}
