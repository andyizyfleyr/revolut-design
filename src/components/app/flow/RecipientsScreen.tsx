"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/geom";
import { CONTACTS, type Contact } from "@/lib/config";
import { STRINGS } from "@/lib/strings";
import { ArrowLeft, Plus, Search } from "@/components/icons";

interface Props {
  mode: "send" | "request";
  onBack: () => void;
  onPick: (contact: Contact) => void;
}

export function Avatar({ contact, size = 44, className }: { contact: Contact; size?: number; className?: string }) {
  if (contact.avatar) {
    return <img src={contact.avatar} alt="" draggable={false} className={cn("shrink-0 rounded-full object-cover", className)} style={{ width: size, height: size }} />;
  }
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center rounded-full font-semibold text-white", className)}
      style={{ width: size, height: size, backgroundColor: contact.color, fontSize: size * 0.36 }}
    >
      {contact.initials}
    </span>
  );
}

export function RecipientsScreen({ mode, onBack, onPick }: Props) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const sorted = useMemo(() => [...CONTACTS].sort((a, b) => a.name.localeCompare(b.name)), []);
  const matches = q ? sorted.filter((c) => c.name.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q)) : sorted;
  const exact = q ? sorted.some((c) => c.name.toLowerCase() === q || c.handle.toLowerCase() === q.replace(/^@/, "@")) : true;
  const verb = mode === "send" ? "envoyer" : "demander";

  return (
    <div className="screen-bg flex h-full flex-col">
      <header className="flex items-center gap-2 px-3 pb-2 pt-1">
        <button onClick={onBack} aria-label={STRINGS.back} className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors active:bg-white/10">
          <ArrowLeft width={22} height={22} strokeWidth={2.2} />
        </button>
        <h1 className="text-[17px] font-semibold text-white">{mode === "send" ? STRINGS.sendMoney : STRINGS.requestMoney}</h1>
      </header>

      <div className="px-5 pt-1">
        <div className="flex h-11 items-center gap-2 rounded-full bg-white/[0.11] px-3.5">
          <Search width={18} height={18} className="shrink-0 text-[#8e8e93]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={STRINGS.search}
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8e8e93]"
          />
        </div>
      </div>

      <div className="no-scrollbar mt-2 min-h-0 flex-1 overflow-y-auto pb-8" style={{ overscrollBehavior: "contain" }}>
        {!q && (
          <>
            <div className="px-5 pb-2 pt-4 text-[12px] font-medium text-[#a8adc7]">{STRINGS.recent}</div>
            <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-1">
              {CONTACTS.slice(0, 5).map((c) => (
                <button key={c.id} onClick={() => onPick(c)} className="flex w-[60px] shrink-0 flex-col items-center gap-1.5 transition-transform active:scale-95">
                  <Avatar contact={c} size={54} />
                  <span className="w-full truncate text-center text-[12px] text-white">{c.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
            <div className="px-5 pb-1 pt-5 text-[12px] font-medium text-[#a8adc7]">{STRINGS.allContacts}</div>
          </>
        )}

        <div className="px-2">
          {q && !exact && (
            <button onClick={() => onPick({ id: `new-${q}`, name: query.trim(), handle: STRINGS.newRecipient, initials: query.trim().charAt(0).toUpperCase(), color: "#3a3a3c" })} className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors active:bg-white/5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.11] text-white">
                <Plus width={20} height={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium text-white">{query.trim()}</span>
                <span className="block text-[12px] text-[#a8adc7]">{STRINGS.newRecipient} · {verb} par nom ou numéro</span>
              </span>
            </button>
          )}
          {matches.map((c) => (
            <button key={c.id} onClick={() => onPick(c)} className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors active:bg-white/5">
              <Avatar contact={c} size={44} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium text-white">{c.name}</span>
                <span className="block text-[12px] text-[#a8adc7]">{c.handle}</span>
              </span>
            </button>
          ))}
          {q && matches.length === 0 && exact === false && (
            <div className="px-3 py-6 text-center text-[13px] text-[#a8adc7]">Aucun contact trouvé — ajoutez « {query.trim()} » comme nouveau destinataire ci-dessus.</div>
          )}
        </div>
      </div>
    </div>
  );
}
