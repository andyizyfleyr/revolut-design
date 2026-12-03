"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ACCOUNTS, CARD, CONTACTS, EXCHANGE, type Account, type Contact } from "@/lib/config";
import { initialTransactions } from "@/lib/demo";
import { toRelative, uid, vibrate } from "@/lib/geom";
import { formatAmount, formatMoney } from "@/lib/amount";
import { dayLabel } from "@/lib/time";
import { formatTime } from "@/lib/time";
import { STRINGS } from "@/lib/strings";
import type { AmountPayload, Step, Tab, Transaction } from "@/lib/types";
import { MorphLayer, type Morph } from "@/components/MorphLayer";

import { Toast } from "@/components/Toast";
import { TabBar } from "./TabBar";
import { HomeTab } from "./HomeTab";
import { PaymentsTab } from "./PaymentsTab";
import { CardsTab } from "./CardsTab";
import { CardDetail } from "./CardDetail";
import { HubTab } from "./HubTab";
import { FlowOverlay, type ExitMode } from "./FlowOverlay";
import { AccountSheet, TransactionSheet } from "@/components/Sheets";

type PendingMorph = Omit<Morph, "to">;

function contactLogo(c: Contact | undefined): Transaction["logo"] {
  if (!c) return { kind: "icon", value: "send", color: "#0a0b5d" };
  if (c.avatar) return { kind: "image", value: c.avatar };
  return { kind: "initials", value: c.initials, color: c.color };
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pending = useRef<PendingMorph | null>(null);
  const morphRef = useRef<Morph | null>(null);
  const exitMode = useRef<ExitMode>("push");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [tab, setTab] = useState<Tab>("home");
  const [accounts, setAccounts] = useState<Account[]>(ACCOUNTS);
  const [selectedId, setSelectedId] = useState("main");
  const [fromAccountId, setFromAccountId] = useState("main");
  const [txs, setTxs] = useState<Transaction[]>(initialTransactions);
  const [hidden, setHidden] = useState(false);
  const [stack, setStack] = useState<Step[]>([]);
  const [morph, setMorph] = useState<Morph | null>(null);
  const [detail, setDetail] = useState<Transaction | null>(null);
  const [accountSheet, setAccountSheet] = useState<null | "home" | "amount">(null);
  const [toast, setToast] = useState<string | null>(null);
  const [scrollKey, setScrollKey] = useState(0);
  const [cardDetail, setCardDetail] = useState<number | null>(null);
  morphRef.current = morph;

  const selected = accounts.find((a) => a.id === selectedId) ?? accounts[0];
  const fromAccount = accounts.find((a) => a.id === fromAccountId) ?? accounts[0];

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1900);
  }, []);
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  /* ---------- navigation ---------- */
  const push = (step: Step) => {
    exitMode.current = "push";
    setStack((s) => [...s, step]);
  };
  const pop = () => {
    exitMode.current = "pop";
    setStack((s) => s.slice(0, -1));
  };
  const startFlow = (mode: "send" | "request") => push({ name: "recipients", mode });
  const startDirect = (mode: "add" | "exchange") => push({ name: "amount", mode });
  const pickContact = (contact: Contact, mode: "send" | "request") => push({ name: "amount", mode, contact });

  const adjustBalance = (id: string, delta: number) =>
    setAccounts((list) => list.map((a) => (a.id === id ? { ...a, balance: Number((a.balance + delta).toFixed(2)) } : a)));

  /* ---------- amount → success ---------- */
  const confirm = (p: AmountPayload) => {
    const time = formatTime();
    const id = uid();
    let tx: Transaction;
    switch (p.mode) {
      case "send":
        tx = {
          id,
          type: "sent",
          title: p.contact?.name ?? STRINGS.transfer,
          subtitle: p.note ? `${p.note} · ${time}` : `${STRINGS.transfer} · ${time}`,
          amount: -p.amount,
          symbol: p.account.symbol,
          group: dayLabel(0),
          logo: contactLogo(p.contact),
          note: p.note || undefined,
          scheduled: p.scheduled,
          pending: !!p.scheduled,
        };
        if (!p.scheduled) adjustBalance(p.account.id, -p.amount);
        break;
      case "request":
        tx = {
          id,
          type: "request",
          title: p.contact?.name ?? STRINGS.requestNoun,
          subtitle: `${STRINGS.requestNoun} · ${time}`,
          amount: p.amount,
          symbol: p.account.symbol,
          group: dayLabel(0),
          logo: contactLogo(p.contact),
          note: p.note || undefined,
          scheduled: p.scheduled,
          pending: true,
        };
        break;
      case "add":
        tx = {
          id,
          type: "topup",
          title: STRINGS.addMoney,
          subtitle: `${STRINGS.debitCard} •••• ${CARD.last4} · ${time}`,
          amount: p.amount,
          symbol: p.account.symbol,
          group: dayLabel(0),
          logo: { kind: "icon", value: "plus", color: "#1f3d2e" },
        };
        adjustBalance(p.account.id, p.amount);
        break;
      default:
        tx = {
          id,
          type: "exchange",
          title: STRINGS.exchange,
          subtitle: `${formatMoney(p.amount, p.account.symbol)} → ${formatMoney(p.amount * EXCHANGE.rate, "€")} · ${time}`,
          amount: -p.amount,
          symbol: p.account.symbol,
          group: dayLabel(0),
          logo: { kind: "icon", value: "swap", color: "#0a0b5d" },
        };
        adjustBalance(p.account.id, -p.amount);
        adjustBalance("euro", Number((p.amount * EXCHANGE.rate).toFixed(2)));
    }
    setTxs((list) => [{ ...tx, revealed: false }, ...list]);
    vibrate(10);
    push({
      name: "success",
      mode: p.mode,
      txId: id,
      amount: p.amount,
      display: formatAmount(p.amount, p.account.symbol),
      symbol: p.account.symbol,
      note: p.note,
      scheduled: p.scheduled,
      contact: p.contact,
      account: p.account,
    });
  };

  /* ---------- success → statement row (morph) ---------- */
  const finish = (step: Extract<Step, { name: "success" }>, from: DOMRect) => {
    const root = rootRef.current?.getBoundingClientRect();
    if (!root) return;
    const tx = txs.find((t) => t.id === step.txId);
    const toColor = tx ? (tx.amount > 0 && !tx.pending ? "#4ade80" : tx.pending ? "#a8adc7" : "#ffffff") : "#ffffff";
    pending.current = { txId: step.txId, from: toRelative(from, root), text: step.display, fromFontSize: 44, toColor };
    exitMode.current = "dismiss";
    setStack([]);
    setTab("home");
    setScrollKey((k) => k + 1);
    vibrate(6);
  };

  useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    const root = rootRef.current;
    const el = root?.querySelector<HTMLElement>(`[data-tamount="${p.txId}"]`);
    if (!root || !el) return;
    setMorph({ ...p, to: toRelative(el.getBoundingClientRect(), root.getBoundingClientRect()) });
  }, [txs, tab, stack, scrollKey]);

  const finishMorph = () => {
    const current = morphRef.current;
    if (!current) return;
    const id = current.txId;
    setMorph(null);
    setTxs((list) => list.map((t) => (t.id === id ? { ...t, revealed: true, fresh: true } : t)));
  };

  const reset = () => {
    pending.current = null;
    setAccounts(ACCOUNTS);
    setTxs(initialTransactions());
    setTab("home");
    setHidden(false);
    setStack([]);
    setMorph(null);
    setDetail(null);
    setAccountSheet(null);
    setCardDetail(null);
    setScrollKey((k) => k + 1);
  };

  return (
    <div ref={rootRef} className="relative flex h-full flex-col overflow-hidden text-white">
      <div className="relative min-h-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            {tab === "home" && (
              <HomeTab
                accounts={accounts}
                selectedId={selectedId}
                txs={txs}
                hidden={hidden}
                scrollKey={scrollKey}
                onToggleHidden={() => setHidden((v) => !v)}
                onBell={() => notify(STRINGS.noNotifications)}
                onOpenAccounts={() => setAccountSheet("home")}
                onPickAccount={setSelectedId}
                onNewAccount={() => notify(STRINGS.notInPrototype)}
                onSend={() => startFlow("send")}
                onRequest={() => startFlow("request")}
                onAdd={() => startDirect("add")}
                onExchange={() => startDirect("exchange")}
                onSeeAll={() => setTab("payments")}
                onTx={setDetail}
              />
            )}
            {tab === "payments" && <PaymentsTab txs={txs} hidden={hidden} onTx={setDetail} />}
            {tab === "cards" && <CardsTab onOpen={setCardDetail} onNotify={notify} />}
            {tab === "hub" && <HubTab onRow={(label) => notify(`${label} · ${STRINGS.notInPrototype.toLowerCase()}`)} />}
          </motion.div>
        </AnimatePresence>

        <AccountSheet
          open={accountSheet !== null}
          accounts={accounts}
          selected={accountSheet === "amount" ? fromAccountId : selectedId}
          onClose={() => setAccountSheet(null)}
          onPick={(a) => {
            if (accountSheet === "amount") setFromAccountId(a.id);
            else setSelectedId(a.id);
            setAccountSheet(null);
          }}
        />
        <TransactionSheet tx={detail} account={selected} onClose={() => setDetail(null)} />
      </div>

      <TabBar tab={tab} onChange={setTab} />

      <FlowOverlay
        stack={stack}
        exitMode={exitMode.current}
        account={fromAccount}
        accounts={accounts}
        onAccount={(a) => setFromAccountId(a.id)}
        onBack={pop}
        onPickContact={pickContact}
        onConfirm={confirm}
        onDone={finish}
      />

      <AnimatePresence>
        {cardDetail !== null && (
          <motion.div
            key="card-detail"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-40"
          >
            <CardDetail
              index={cardDetail}
              onClose={() => setCardDetail(null)}
              onSeeAll={() => {
                setCardDetail(null);
                setTab("payments");
              }}
              onNotify={notify}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <MorphLayer morph={morph} onDone={finishMorph} />
      <Toast message={toast} />
      <button onClick={reset} className="sr-only" aria-label={STRINGS.reset}>
        {STRINGS.reset}
      </button>
    </div>
  );
}
