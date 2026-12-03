"use client";

import { Backspace } from "./icons";

const OPS = ["+", "-", "×", "÷"] as const;
const DIGITS: [string, string][] = [
  ["1", ""],
  ["2", "ABC"],
  ["3", "DEF"],
  ["4", "GHI"],
  ["5", "JKL"],
  ["6", "MNO"],
  ["7", "PQRS"],
  ["8", "TUV"],
  ["9", "WXYZ"],
];
/** Le clavier affiche « − » (U+2212) mais envoie « - » au calculateur. */
const DISPLAY: Record<string, string> = { "-": "−" };

const KEY =
  "relative flex h-[50px] items-center justify-center rounded-[8px] bg-[#3a3a3c] text-[24px] leading-none text-white transition-colors duration-75 active:bg-[#606064] [@media(max-height:700px)]:h-[42px]";

export function Keypad({ onKey }: { onKey: (key: string) => void }) {
  return (
    <div className="shrink-0 select-none bg-white/[0.11] px-2 pt-1" style={{ paddingBottom: "calc(var(--home-inset, 28px) + 4px)" }}>
      <div className="grid h-10 grid-cols-5 items-center text-[20px] leading-none text-white [@media(max-height:700px)]:h-8">
        {[...OPS, "="].map((k) => (
          <button key={k} data-key={k} onClick={() => onKey(k)} className="h-full w-full transition-opacity active:opacity-40">
            {DISPLAY[k] ?? k}
          </button>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-3 gap-1.5">
        {DIGITS.map(([k, letters]) => (
          <button key={k} data-key={k} onClick={() => onKey(k)} className={KEY}>
            {k}
            {letters && <span className="absolute bottom-[3px] left-0 right-0 text-[9px] font-medium tracking-[0.14em] text-[#a8adc7]">{letters}</span>}
          </button>
        ))}
        <button data-key="." onClick={() => onKey(".")} className={`${KEY} bg-transparent text-[26px] active:bg-transparent`}>
          .
        </button>
        <button data-key="0" onClick={() => onKey("0")} className={KEY}>
          0
        </button>
        <button data-key="⌫" onClick={() => onKey("⌫")} className={`${KEY} bg-transparent active:bg-transparent`} aria-label="Supprimer">
          <Backspace width={26} height={26} />
        </button>
      </div>
    </div>
  );
}
