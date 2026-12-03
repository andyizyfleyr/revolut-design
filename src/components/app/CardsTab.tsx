"use client";

import { useRef, useState } from "react";
import { CARDS } from "@/lib/cards";
import { STRINGS } from "@/lib/strings";
import { CardFace } from "./CardFace";

const CARD_W = 264;
const CARD_H = 418;
const GAP = 56;
const PITCH = CARD_W + GAP;

interface Props {
  onOpen: (index: number) => void;
  onNotify: (message: string) => void;
}

/**
 * Onglet Cartes : carrousel à défilement horizontal (carte active centrée, voisines qui dépassent),
 * nom + description de la carte active, bouton blanc en bas. Fond noir pur comme sur la référence :
 * la racine remonte sous la barre d'état (--status-h, exposé par PhoneFrame).
 */
export function CardsTab({ onOpen, onNotify }: Props) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const card = CARDS[active] ?? CARDS[0];

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const i = Math.min(CARDS.length - 1, Math.max(0, Math.round(el.scrollLeft / PITCH)));
    if (i !== active) setActive(i);
  };

  return (
    <div
      className="flex flex-col bg-black text-white"
      style={{
        marginTop: "calc(-1 * var(--status-h, 0px))",
        paddingTop: "var(--status-h, 0px)",
        height: "calc(100% + var(--status-h, 0px))",
      }}
    >
      <header className="flex h-11 shrink-0 items-center justify-center">
        <h1 className="text-[17px] font-semibold">{STRINGS.cards}</h1>
      </header>

      <div className="mx-10 mt-1 shrink-0 text-center">
        <div className="text-[17px] font-semibold">{card.name}</div>
        <p className="mt-1.5 text-[12px] leading-[1.4] text-[#a8adc7]">{card.description}</p>
      </div>

      <div className="flex min-h-0 flex-1 items-center">
        <div
          ref={ref}
          onScroll={onScroll}
          className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto"
          style={{ gap: GAP, paddingInline: `calc(50% - ${CARD_W / 2}px)`, scrollPaddingInline: `calc(50% - ${CARD_W / 2}px)` }}
        >
          {CARDS.map((c, i) => (
            <button
              key={c.id}
              data-card={c.id}
              aria-current={i === active ? "true" : undefined}
              onClick={() => {
                if (i === active) onOpen(i);
                else ref.current?.scrollTo({ left: i * PITCH, behavior: "smooth" });
              }}
              className="shrink-0 snap-center rounded-[18px] transition-transform active:scale-[0.98]"
              style={{ width: CARD_W, height: CARD_H }}
            >
              <CardFace card={c} orientation="portrait" number={`•• ${c.last4}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="shrink-0 px-4 pb-7 pt-2">
        <button
          onClick={() => onNotify(STRINGS.notInPrototype)}
          className="h-[54px] w-full rounded-full bg-white text-[16px] font-semibold text-black transition-transform active:scale-[0.98]"
        >
          {STRINGS.getCardFree}
        </button>
      </div>
    </div>
  );
}
