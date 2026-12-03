import { CARD } from "./config";

/** Aspect d'une carte : dégradé « Standard » ou rayures verticales (éditions). */
export type CardDesign =
  | { kind: "gradient"; network: "mastercard" }
  | { kind: "stripes"; colors: string[]; network: "visa" };

export interface CardItem {
  id: string;
  name: string;
  description: string;
  last4: string;
  design: CardDesign;
}

export const CARDS: CardItem[] = [
  {
    id: "standard",
    name: "Standard",
    description: "Paiements sans frais à l’étranger, retraits et carte virtuelle incluse.",
    last4: CARD.last4,
    design: { kind: "gradient", network: "mastercard" },
  },
  {
    id: "pride",
    name: "Pride",
    description: "Affichez vos couleurs avec la carte arc-en-ciel. Édition limitée.",
    last4: "2456",
    design: { kind: "stripes", colors: ["#8e3e87", "#4589c9", "#4ea95a", "#f2bd19", "#ea781a", "#e23e26"], network: "visa" },
  },
  {
    id: "pansexuel",
    name: "Pansexuel",
    description: "Exprimez-vous avec une carte inspirée de la communauté LGBTQ+.",
    last4: "0917",
    design: { kind: "stripes", colors: ["#5ab2ed", "#ffc64e", "#ee4784"], network: "visa" },
  },
];

/** Dégradé mesuré sur la référence : bleu cyan en haut → indigo → magenta en bas à gauche. */
export const CARD_GRADIENT =
  "linear-gradient(200deg, #0a82d2 0%, #2a69c3 30%, #5e54bc 50%, #8744b8 70%, #b237b5 100%)";

export interface CardOp {
  id: string;
  title: string;
  time: string;
  amount: number;
  initials: string;
  color: string;
}

/** Dernières opérations payées avec la carte (page détail). */
export const CARD_OPS: CardOp[] = [
  { id: "starbucks", title: "Starbucks", time: "16:30", amount: -3.25, initials: "SB", color: "#00704a" },
  { id: "airbnb", title: "Airbnb", time: "15:30", amount: -100, initials: "AB", color: "#ff5a5f" },
  { id: "apple", title: "Apple", time: "11:10", amount: -200, initials: "A", color: "#3a3a3c" },
];
