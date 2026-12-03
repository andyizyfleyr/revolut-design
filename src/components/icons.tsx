import type {SVGProps, ReactElement } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export const ArrowLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="M19 12H5" />
    <path d="M11 18l-6-6 6-6" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base(p)} strokeWidth={3}>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const ChevronDown = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const ChevronRight = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const Close = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

export const Backspace = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M21 6H8l-5 6 5 6h13a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z" />
    <path d="M18 9l-6 6" />
    <path d="M12 9l6 6" />
  </svg>
);

export const Calendar = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M8 3v4M16 3v4M3.5 10h17" />
  </svg>
);

export const Clock = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const Plus = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

/* ---------- quick actions ---------- */

export const ArrowUpRight = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const ArrowDownLeft = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M17 7L7 17" />
    <path d="M16 17H7V8" />
  </svg>
);

export const Swap = (p: P) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M7 4v16" />
    <path d="M3 8l4-4 4 4" />
    <path d="M17 20V4" />
    <path d="M21 16l-4 4-4-4" />
  </svg>
);

/* ---------- tabs ---------- */

export const Home = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2v-9z" />
  </svg>
);

export const Payments = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M4 8h13" />
    <path d="M13 4l4 4-4 4" />
    <path d="M20 16H7" />
    <path d="M11 12l-4 4 4 4" />
  </svg>
);

export const Card = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <rect x="2.5" y="5" width="19" height="14" rx="3" />
    <path d="M2.5 10h19" />
    <path d="M6 15h4" />
  </svg>
);

export const Hub = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </svg>
);

/* ---------- misc ---------- */

export const Bell = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export const Eye = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOff = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <path d="M1 1l22 22" />
  </svg>
);

export const Search = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const Snowflake = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M12 2v20" />
    <path d="M4.9 7l14.2 10" />
    <path d="M4.9 17L19.1 7" />
    <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" />
  </svg>
);

export const Contactless = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M8.5 8.5a5 5 0 0 1 0 7" />
    <path d="M12 6a9 9 0 0 1 0 12" />
    <path d="M15.5 3.5a13 13 0 0 1 0 17" />
  </svg>
);

export const Sticker = (p: P) => (
  <svg {...base(p)} strokeWidth={1.7}>
    <path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6l-7 7H7a3 3 0 0 1-3-3V7z" />
    <path d="M20 13h-4a3 3 0 0 0-3 3v4" />
    <path d="M9 10.5h.01M13.5 10.5h.01" strokeWidth={2.4} />
    <path d="M9 13.6a3.2 3.2 0 0 0 4.4 0" />
  </svg>
);

export const Reset = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </svg>
);

/* ---------- iOS status bar glyphs ---------- */

export const Signal = () => (
  <svg width="17" height="11" viewBox="0 0 18 12" fill="currentColor" aria-hidden>
    <rect x="0" y="8" width="3" height="4" rx="0.8" />
    <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
    <rect x="10" y="3" width="3" height="9" rx="0.8" />
    <rect x="15" y="0" width="3" height="12" rx="0.8" />
  </svg>
);

export const Wifi = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M1.5 4.3a9.5 9.5 0 0 1 13 0" />
    <path d="M4.2 7.2a5.8 5.8 0 0 1 7.6 0" />
    <circle cx="8" cy="10.2" r="1.3" fill="currentColor" stroke="none" />
  </svg>
);

export const Battery = () => (
  <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden>
    <rect x="0.5" y="0.5" width="22" height="12" rx="3.8" stroke="currentColor" strokeOpacity="0.4" />
    <rect x="2" y="2" width="19" height="9" rx="2.2" fill="currentColor" />
    <path d="M24.3 4.3v4.4c1-.3 1.7-1.2 1.7-2.2s-.7-1.9-1.7-2.2z" fill="currentColor" fillOpacity="0.4" />
  </svg>
);

/* ---------- hub ---------- */

export const User = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

export const Shield = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const Sliders = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M4 7h8M16 7h4" />
    <path d="M4 17h4M12 17h8" />
    <circle cx="14" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </svg>
);

export const LogOut = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </svg>
);

export const HelpCircle = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" />
    <path d="M12 17h.01" />
  </svg>
);

/* ---------- flags (inline SVG: emoji flags do not render on Windows) ---------- */

function starPoints(cx: number, cy: number, R: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = (i * 36 - 90) * (Math.PI / 180);
    const radius = i % 2 === 0 ? R : r;
    pts.push(`${(cx + radius * Math.cos(rad)).toFixed(2)},${(cy + radius * Math.sin(rad)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const UnionJack = () => (
  <svg viewBox="0 0 60 60" width="100%" height="100%">
    <rect width="60" height="60" fill="#0b2a5b" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#fff" strokeWidth="14" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#c8102e" strokeWidth="6" />
    <path d="M30 0V60M0 30H60" stroke="#fff" strokeWidth="22" />
    <path d="M30 0V60M0 30H60" stroke="#c8102e" strokeWidth="13" />
  </svg>
);

const EuFlag = () => (
  <svg viewBox="0 0 60 60" width="100%" height="100%">
    <rect width="60" height="60" fill="#003399" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = ((i * 30 - 90) * Math.PI) / 180;
      return <polygon key={i} points={starPoints(30 + 18 * Math.cos(a), 30 + 18 * Math.sin(a), 3.6, 1.5)} fill="#ffcc00" />;
    })}
  </svg>
);

const BeninFlag = () => (
  <svg viewBox="0 0 60 60" width="100%" height="100%">
    <rect width="60" height="60" fill="#fcd116" />
    <rect width="24" height="60" fill="#008751" />
    <rect x="24" y="30" width="36" height="30" fill="#e8112d" />
  </svg>
);

const FLAGS: Record<string, () => ReactElement> = {
  GBP: UnionJack,
  UK: UnionJack,
  GB: UnionJack,
  EUR: EuFlag,
  XOF: BeninFlag,
  BJ: BeninFlag,
};

/** Round flag badge keyed by currency / country code; falls back to a code badge. */
export function Flag({ code, size = 18, className = "" }: { code: string; size?: number; className?: string }) {
  const key = code.toUpperCase();
  const F = FLAGS[key] ?? FLAGS[key.slice(0, 2)];
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2c2c2e] ${className}`}
      style={{ width: size, height: size, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
    >
      {F ? <F /> : <span className="text-[8px] font-bold text-white">{key.slice(0, 2)}</span>}
    </span>
  );
}
