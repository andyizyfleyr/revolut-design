"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { BRAND } from "@/lib/config";
import { STRINGS } from "@/lib/strings";
import { formatTime } from "@/lib/time";
import { Battery, Reset, Signal, Wifi } from "./icons";

const PHONE_W = 420;
const PHONE_H = 844;
const STATUS_H = 50;

type Layout = { mode: "frame" | "column"; scale: number };

/**
 * Two presentations:
 * - frame   → iPhone mockup (bezel, status bar, home indicator), scaled to fit. Used only when the
 *             viewport is tall enough to show the phone at ≥ 80 %, so the UI never gets tiny.
 * - column  → the app itself, 1:1, as a ≤ 430 px column filling the height (phones, small preview
 *             panes, short windows). No wasted pixels, no downscaled text.
 */
function useLayout(): Layout {
  const [layout, setLayout] = useState<Layout>({ mode: "column", scale: 1 });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scale = Math.min(1, (h - 88) / PHONE_H, (w - 64) / PHONE_W);
      setLayout({ mode: w >= 480 && scale >= 0.8 ? "frame" : "column", scale });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return layout;
}

function StatusBar() {
  // Horloge réelle, format 24 h (comme sur un téléphone français).
  const [now, setNow] = useState(() => formatTime());
  useEffect(() => {
    const id = setInterval(() => setNow(formatTime()), 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-end justify-between px-8 pb-[9px] text-[15px] font-semibold tracking-tight text-white"
      style={{ height: STATUS_H }}
    >
      <span className="tabular-nums">{now}</span>
      <div className="flex items-center gap-1.5">
        <Signal />
        <Wifi />
        <Battery />
      </div>
    </div>
  );
}

function HomeIndicator() {
  return <div className="pointer-events-none absolute bottom-[8px] left-1/2 z-20 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white/90" />;
}

function ResetButton({ onReset, className }: { onReset: () => void; className: string }) {
  return (
    <button
      onClick={onReset}
      className={
        "flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-[12px] font-medium text-[#050409] transition-colors hover:bg-white active:scale-[0.97] " +
        className
      }
    >
      <Reset width={14} height={14} />
      {STRINGS.resetDemo}
    </button>
  );
}

export default function PhoneFrame({ children, onReset }: { children: ReactNode; onReset: () => void }) {
  const { mode, scale } = useLayout();

  if (mode === "column") {
    return (
      <main className="fixed inset-0 flex select-none justify-center bg-[#f3f4f5]">
        <div
          className="relative h-full w-full max-w-[430px] overflow-hidden screen-bg text-white min-[480px]:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
          style={{ "--home-inset": "max(14px, env(safe-area-inset-bottom))", "--status-h": "0px", paddingTop: "env(safe-area-inset-top)" } as CSSProperties}
        >
          {children}
        </div>
        <span className="pointer-events-none absolute bottom-6 left-6 hidden text-[13px] font-semibold tracking-tight text-[#050409] min-[640px]:block">
          {BRAND}
        </span>
        <ResetButton onReset={onReset} className="absolute bottom-5 right-6 hidden min-[640px]:flex" />
      </main>
    );
  }

  return (
    <main className="flex min-h-dvh w-full select-none flex-col items-center justify-center gap-4 bg-[#f3f4f5] py-4">
      <div style={{ width: PHONE_W * scale, height: PHONE_H * scale }}>
        <div className="relative" style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {/* bezel */}
          <div
            className="h-full w-full rounded-[62px] bg-[#050409] p-[10px]"
            style={{ boxShadow: "0 40px 90px -30px rgba(0,0,0,0.45), 0 0 0 1.5px rgba(0,0,0,0.35), inset 0 0 0 1.5px rgba(255,255,255,0.06)" }}
          >
            {/* screen */}
            <div className="relative h-full w-full overflow-hidden rounded-[52px] screen-bg text-white">
              <StatusBar />
              <div
                className="absolute inset-x-0 bottom-0"
                style={{ top: STATUS_H, "--home-inset": "max(28px, env(safe-area-inset-bottom))", "--status-h": `${STATUS_H}px` } as CSSProperties}
              >
                {children}
              </div>
              <HomeIndicator />
            </div>
          </div>
        </div>
      </div>

      <footer className="flex items-center gap-4 text-[13px] text-[#5b5b5c]">
        <span className="font-semibold tracking-tight text-[#050409]">{BRAND}</span>
        <span className="hidden md:inline">Tableau de bord · Transferts · Cartes — prototype interactif</span>
        <ResetButton onReset={onReset} className="" />
      </footer>
    </main>
  );
}
