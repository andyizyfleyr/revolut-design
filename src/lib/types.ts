import type { Account, Contact } from "./config";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type TxType = "sent" | "received" | "request" | "topup" | "exchange" | "bill";

export interface Logo {
  kind: "image" | "initials" | "emoji" | "icon";
  value: string;
  color?: string;
}

export interface Transaction {
  id: string;
  type: TxType;
  title: string;
  subtitle: string;
  /** negative = money out, positive = money in */
  amount: number;
  symbol: string;
  group: string;
  logo: Logo;
  pending?: boolean;
  scheduled?: string;
  note?: string;
  /** false while the morph clone is flying, true afterwards */
  revealed?: boolean;
  /** just created in this session → brief highlight */
  fresh?: boolean;
}

export type SendMode = "send" | "request" | "add" | "exchange";

/** Choix de planification (clé interne ; le libellé affiché vient de STRINGS / time.ts). */
export type ScheduleKey = "1h" | "tomorrow";

export interface AmountPayload {
  mode: SendMode;
  amount: number;
  note: string;
  scheduled?: string;
  account: Account;
  contact?: Contact;
  /** viewport rect of the amount block, used as the morph origin */
  from: DOMRect;
  fontSize: number;
}

export type Step =
  | { name: "recipients"; mode: "send" | "request" }
  | { name: "amount"; mode: SendMode; contact?: Contact }
  | {
      name: "success";
      mode: SendMode;
      txId: string;
      amount: number;
      display: string;
      symbol: string;
      note: string;
      scheduled?: string;
      contact?: Contact;
      account: Account;
    };

export type Tab = "home" | "payments" | "cards" | "hub";
