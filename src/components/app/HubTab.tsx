"use client";

import { BRAND, ME } from "@/lib/config";
import { STRINGS } from "@/lib/strings";
import { Bell, ChevronRight, HelpCircle, Shield, Sliders, User, LogOut } from "@/components/icons";

const ROWS = [
  { label: STRINGS.profile, Icon: User },
  { label: STRINGS.security, Icon: Shield },
  { label: STRINGS.notifications, Icon: Bell },
  { label: STRINGS.preferences, Icon: Sliders },
  { label: STRINGS.help, Icon: HelpCircle },
  { label: STRINGS.logOut, Icon: LogOut },
];

export function HubTab({ onRow }: { onRow: (label: string) => void }) {
  return (
    <div className="no-scrollbar h-full overflow-y-auto px-5 pb-8 pt-2" style={{ overscrollBehavior: "contain" }}>
      <h1 className="text-[24px] font-semibold tracking-tight text-white">{STRINGS.hub}</h1>

      <button onClick={() => onRow(STRINGS.profile)} className="mt-5 flex w-full items-center gap-3 rounded-2xl bg-white/[0.11] p-4 text-left transition-transform active:scale-[0.99]">
        <img src={ME.avatar} alt="" draggable={false} className="h-12 w-12 rounded-full object-cover" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[16px] font-semibold text-white">{ME.name}</span>
          <span className="block text-[12px] text-[#a8adc7]">
            {ME.handle} · {STRINGS.plan} {ME.plan}
          </span>
        </span>
        <ChevronRight width={18} height={18} className="text-[#a8adc7]" />
      </button>

      <div className="mt-4 overflow-hidden rounded-2xl bg-white/[0.11]">
        {ROWS.map(({ label, Icon }, i) => (
          <button
            key={label}
            onClick={() => onRow(label)}
            className={`flex w-full items-center gap-3 px-4 py-3.5 text-left text-[15px] text-white transition-colors active:bg-white/5 ${i > 0 ? "border-t border-white/5" : ""}`}
          >
            <Icon width={20} height={20} className="text-[#a8adc7]" />
            <span className="flex-1">{label}</span>
            <ChevronRight width={18} height={18} className="text-[#a8adc7]" />
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-[11px] text-[#6e6e73]">
        {BRAND} · prototype · v0.1
      </p>
    </div>
  );
}
