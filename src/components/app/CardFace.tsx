"use client";

import { BRAND } from "@/lib/config";
import { CARD_GRADIENT, type CardItem } from "@/lib/cards";
import { STRINGS } from "@/lib/strings";
import { Contactless } from "@/components/icons";

interface Props {
  card: CardItem;
  orientation: "portrait" | "landscape";
  /** « •• 4821 » ou le numéro complet quand les détails sont affichés */
  number: string;
}

/** Logo Mastercard : deux disques qui se chevauchent (rouge #eb001b, orange #f79e1b, intersection #ff5f00). */
function Mastercard({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 48 30" width={size} height={(size * 30) / 48} aria-hidden>
      <circle cx="17" cy="15" r="14" fill="#eb001b" />
      <circle cx="31" cy="15" r="14" fill="#f79e1b" />
      <path d="M24 2.88A14 14 0 0 1 24 27.12A14 14 0 0 1 24 2.88Z" fill="#ff5f00" />
    </svg>
  );
}

export function CardFace({ card, orientation, number }: Props) {
  const portrait = orientation === "portrait";
  const radius = portrait ? 18 : 20;
  const { design } = card;

  if (design.kind === "stripes") {
    return (
      <div
        className="relative h-full w-full overflow-hidden text-white"
        style={{ borderRadius: radius, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
      >
        <div className="absolute inset-0 flex">
          {design.colors.map((c) => (
            <span key={c} className="h-full flex-1" style={{ background: c }} />
          ))}
        </div>
        {/* marque verticale (haut → bas), comme sur la référence */}
        <span
          className="absolute font-bold tracking-tight"
          style={{ top: portrait ? 16 : 12, right: portrait ? 14 : 12, writingMode: "vertical-rl", fontSize: portrait ? 26 : 20 }}
        >
          {BRAND}
        </span>
        {/* VISA pivoté (bas → haut) */}
        <span
          className="absolute font-bold italic"
          style={{
            bottom: portrait ? 16 : 12,
            left: portrait ? 14 : 12,
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: portrait ? 22 : 17,
            letterSpacing: "-0.02em",
          }}
        >
          VISA
        </span>
        <span
          className="absolute uppercase text-white/80"
          style={{ bottom: portrait ? 18 : 14, right: portrait ? 20 : 16, writingMode: "vertical-rl", fontSize: 9, letterSpacing: "0.18em" }}
        >
          {STRINGS.virtual}
        </span>
        {!portrait && <span className="absolute left-5 top-4 text-[15px] tabular-nums">{number}</span>}
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden text-white"
      style={{ borderRadius: radius, background: CARD_GRADIENT, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
    >
      <span className={portrait ? "absolute left-5 top-5 text-[18px] font-semibold tracking-tight" : "absolute left-5 top-4 text-[18px] font-semibold tracking-tight"}>
        {card.name}
      </span>
      <Contactless width={20} height={20} className="absolute right-5 top-5 text-white/70" />
      <span className={portrait ? "absolute bottom-5 left-5 text-[16px] tabular-nums tracking-wide" : "absolute bottom-4 left-5 text-[16px] tabular-nums tracking-wide"}>{number}</span>
      <span className={portrait ? "absolute bottom-5 right-5" : "absolute bottom-4 right-5"}>
        <Mastercard size={portrait ? 44 : 54} />
      </span>
    </div>
  );
}
