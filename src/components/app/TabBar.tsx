"use client";

import { cn } from "@/lib/geom";
import { STRINGS } from "@/lib/strings";
import type { Tab } from "@/lib/types";
import { Card, Home, Hub, Payments } from "@/components/icons";

const TABS: { id: Tab; label: string; Icon: typeof Home }[] = [
  { id: "home", label: STRINGS.home, Icon: Home },
  { id: "payments", label: STRINGS.payments, Icon: Payments },
  { id: "cards", label: STRINGS.cards, Icon: Card },
  { id: "hub", label: STRINGS.hub, Icon: Hub },
];

/** Barre d’onglets basse. Le padding bas suit l’inset de la barre d’accueil exposé par PhoneFrame. */
export function TabBar({ tab, onChange }: { tab: Tab; onChange: (tab: Tab) => void }) {
  return (
    <nav
      className="flex shrink-0 items-stretch border-t border-white/[0.06] bg-[#050409] pt-1.5"
      style={{ paddingBottom: "var(--home-inset, 20px)" }}
    >
      {TABS.map(({ id, label, Icon }) => {
        const active = tab === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            aria-current={active ? "page" : undefined}
            className={cn("flex flex-1 flex-col items-center gap-1 pb-1.5 pt-1.5 text-[10px] font-medium transition-colors", active ? "text-white" : "text-[#8e8e93]")}
          >
            <Icon width={24} height={24} strokeWidth={active ? 2.2 : 1.8} />
            {label}
          </button>
        );
      })}
    </nav>
  );
}
