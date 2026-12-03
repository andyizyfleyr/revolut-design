"use client";

import { useState } from "react";
import { CARD } from "@/lib/config";
import { CARDS, CARD_OPS } from "@/lib/cards";
import { formatSigned } from "@/lib/amount";
import { STRINGS } from "@/lib/strings";
import { dayLabel } from "@/lib/time";
import { Close, Eye, EyeOff, Sliders, Snowflake } from "@/components/icons";
import { CardFace } from "./CardFace";

interface Props {
  index: number;
  onClose: () => void;
  onSeeAll: () => void;
  onNotify: (message: string) => void;
}

const CARD_W = 372;
const CARD_H = 232;

/**
 * Détail d'une carte (plein écran) : × en haut à gauche, la carte en grand avec la suivante qui
 * dépasse à droite, trois actions rondes (Détails / Geler / Paramètres), dernières opérations.
 */
export function CardDetail({ index, onClose, onSeeAll, onNotify }: Props) {
  const [frozen, setFrozen] = useState(false);
  const [show, setShow] = useState(false);
  const card = CARDS[index] ?? CARDS[0];
  const next = CARDS[index + 1];
  const number = show ? CARD.number : `•• ${card.last4}`;

  const actions = [
    { label: show ? STRINGS.hide : STRINGS.details, Icon: show ? EyeOff : Eye, onClick: () => setShow((v) => !v) },
    { label: frozen ? STRINGS.unfreeze : STRINGS.freeze, Icon: Snowflake, onClick: () => setFrozen((v) => !v) },
    {
      label: STRINGS.settings,
      Icon: Sliders,
      onClick: () => onNotify(`${STRINGS.settings} · ${STRINGS.notInPrototype.toLowerCase()}`),
    },
  ];

  return (
    <div className="screen-bg no-scrollbar relative flex h-full flex-col overflow-y-auto text-white" style={{ overscrollBehavior: "contain" }}>
      <header className="flex shrink-0 items-center px-3 pb-1 pt-2">
        <button onClick={onClose} aria-label={STRINGS.close} className="flex h-10 w-10 items-center justify-center rounded-full transition-colors active:bg-white/10">
          <Close width={22} height={22} strokeWidth={2.2} />
        </button>
      </header>

      {/* carte active + carte suivante qui dépasse sur le bord droit */}
      <div className="mt-2 flex shrink-0 overflow-hidden pl-5" style={{ gap: 10 }}>
        <div className="relative shrink-0" style={{ width: CARD_W, height: CARD_H }}>
          <CardFace card={card} orientation="landscape" number={number} />
          {frozen && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#050409]/55 backdrop-blur-[6px]" style={{ borderRadius: 20 }}>
              <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-black">
                <Snowflake width={14} height={14} />
                {STRINGS.frozen}
              </div>
            </div>
          )}
        </div>
        {next && (
          <div className="shrink-0" style={{ width: CARD_W, height: CARD_H }}>
            <CardFace card={next} orientation="landscape" number={`•• ${next.last4}`} />
          </div>
        )}
      </div>

      {/* actions */}
      <div className="mt-9 flex shrink-0 justify-center gap-16">
        {actions.map(({ label, Icon, onClick }, i) => (
          <button key={i} onClick={onClick} className="flex flex-col items-center gap-2 transition-transform active:scale-95">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/[0.16]">
              <Icon width={22} height={22} />
            </span>
            <span className="text-[12px] font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* dernières opérations */}
      <div className="mx-5 mb-6 mt-7 shrink-0 overflow-hidden rounded-2xl bg-white/[0.11]">
        {CARD_OPS.map((op) => (
          <div key={op.id} className="flex items-center gap-3 px-4 py-[15px]">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
              style={{ background: op.color }}
            >
              {op.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-medium">{op.title}</span>
              <span className="block text-[12px] text-[#a8adc7]">
                {dayLabel(0)}, {op.time}
              </span>
            </span>
            <span className="text-[15px] tabular-nums">{formatSigned(op.amount, "£")}</span>
          </div>
        ))}
        <button onClick={onSeeAll} className="w-full py-3.5 text-center text-[14px] font-medium transition-colors active:bg-white/5">
          {STRINGS.seeAll}
        </button>
      </div>
    </div>
  );
}
