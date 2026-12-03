/**
 * Everything brand / locale specific lives here.
 * Swap the currency, the accounts, the card or the people to re-skin the prototype.
 */
import { ME_AVATAR, YANNICK_AVATAR } from "./images";

export const BRAND = "Onda";

export interface Account {
  id: string;
  name: string;
  symbol: string;
  code: string;
  balance: number;
}

export const ACCOUNTS: Account[] = [
  { id: "main", name: "Principal", symbol: "£", code: "GBP", balance: 12480.6 },
  { id: "savings", name: "Épargne", symbol: "£", code: "GBP", balance: 8920 },
  { id: "euro", name: "Euro", symbol: "€", code: "EUR", balance: 2480.6 },
];

export const EXCHANGE = { from: "GBP", to: "EUR", rate: 1.1842 };

export const CARD = {
  number: "5321 1234 5678 4821",
  last4: "4821",
  expiry: "09/29",
};

export const ME = {
  name: "Awa Hounkpatin",
  firstName: "Awa",
  initials: "AH",
  handle: "@awa",
  avatar: ME_AVATAR,
  plan: "Standard",
};

export interface Contact {
  id: string;
  name: string;
  handle: string;
  initials: string;
  avatar?: string;
  color: string;
}

export const CONTACTS: Contact[] = [
  { id: "yannick", name: "Yannick Adjovi", handle: "@yannick", initials: "YA", avatar: YANNICK_AVATAR, color: "#522236" },
  { id: "segla", name: "Sègla Kpossa", handle: "@segla", initials: "SK", color: "#7b5f96" },
  { id: "moctar", name: "Moctar Bello", handle: "@moctar", initials: "MB", color: "#2f6f5e" },
  { id: "ines", name: "Inès Dagnon", handle: "@ines", initials: "ID", color: "#8a4b2a" },
  { id: "kofi", name: "Kofi Mensah", handle: "@kofi", initials: "KM", color: "#2a5a8a" },
  { id: "fabrice", name: "Fabrice Hounkpatin", handle: "@fab", initials: "FH", color: "#5b5b5c" },
  { id: "naima", name: "Naïma Touré", handle: "@naima", initials: "NT", color: "#8a2a5a" },
  { id: "rudolf", name: "Rudolf Agbodjan", handle: "@rudolf", initials: "RA", color: "#3a6b3a" },
];
