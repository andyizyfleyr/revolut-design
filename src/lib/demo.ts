import type { Transaction } from "./types";
import { STRINGS } from "./strings";
import { CARD } from "./config";
import { YANNICK_AVATAR } from "./images";
import { formatMoney } from "./amount";
import { dayLabel, formatTime } from "./time";

const t = (
  id: string,
  type: Transaction["type"],
  title: string,
  subtitle: string,
  amount: number,
  group: string,
  logo: Transaction["logo"],
  extra: Partial<Transaction> = {},
): Transaction => ({ id, type, title, subtitle, amount, symbol: "£", group, logo, revealed: true, ...extra });

/** Heure du jour à h:mm, pour des libellés « Virement · 08:40 » cohérents avec la date du jour. */
const at = (h: number, m: number) => formatTime(new Date(new Date().setHours(h, m, 0, 0)));

/** Relevé avec lequel le dashboard s’ouvre (dates relatives à aujourd’hui). */
export function initialTransactions(): Transaction[] {
  const d1 = dayLabel(1);
  const d2 = dayLabel(2);
  const d3 = dayLabel(3);
  return [
    t("tx1", "received", "Sègla Kpossa", `${STRINGS.transfer} · ${at(8, 40)}`, 120, dayLabel(0), { kind: "initials", value: "SK", color: "#7b5f96" }),
    t("tx2", "bill", STRINGS.airtime, `${STRINGS.recharge} · ${at(7, 55)}`, -5, dayLabel(0), { kind: "emoji", value: "📱", color: "#2a3a4a" }),
    t("tx3", "topup", STRINGS.topup, `${STRINGS.debitCard} •••• ${CARD.last4} · ${at(7, 30)}`, 500, dayLabel(0), { kind: "icon", value: "plus", color: "#1f3d2e" }),
    t("tx4", "sent", "Yannick Adjovi", `${STRINGS.forDinner} · ${d1.toLowerCase()}`, -25, d1, { kind: "image", value: YANNICK_AVATAR }, { note: STRINGS.forDinner }),
    t("tx5", "exchange", STRINGS.exchangeNoun, `${formatMoney(100, "£")} → ${formatMoney(118.42, "€")} · ${d1.toLowerCase()}`, -100, d1, { kind: "icon", value: "swap", color: "#0a0b5d" }),
    t("tx6", "bill", STRINGS.electricity, `${STRINGS.bill} · ${d2}`, -42.5, d2, { kind: "emoji", value: "⚡", color: "#4a3a1a" }),
    t("tx7", "sent", "Inès Dagnon", `${STRINGS.transfer} · ${d2}`, -60, d2, { kind: "initials", value: "ID", color: "#8a4b2a" }),
    t("tx8", "received", "Fabrice Hounkpatin", `${STRINGS.transfer} · ${d2}`, 300, d2, { kind: "initials", value: "FH", color: "#5b5b5c" }),
    t("tx9", "bill", STRINGS.taxi, `${STRINGS.transport} · ${d3}`, -6.5, d3, { kind: "emoji", value: "🚕", color: "#3a3a1a" }),
  ];
}
