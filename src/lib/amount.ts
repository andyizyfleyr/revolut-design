export type Op = "+" | "-" | "×" | "÷";
export const OPS: Op[] = ["+", "-", "×", "÷"];

export interface Calc {
  expr: string;
  /** true once "=" has been pressed: the next digit starts a new expression */
  done: boolean;
}

export const EMPTY_CALC: Calc = { expr: "", done: false };

function lastOperand(expr: string): string {
  let i = -1;
  for (const op of OPS) {
    const j = expr.lastIndexOf(op);
    if (j > i) i = j;
  }
  return expr.slice(i + 1);
}

const isOp = (ch: string | undefined): ch is Op => !!ch && (OPS as string[]).includes(ch);

/** Pure reducer for the calculator keypad. */
export function press(calc: Calc, key: string): Calc {
  const { expr, done } = calc;

  if (/^\d$/.test(key)) {
    if (done) return { expr: key, done: false };
    const operand = lastOperand(expr);
    if (operand.replace(".", "").length >= 9) return calc;
    if (operand === "0") return { expr: expr.slice(0, -1) + key, done: false };
    return { expr: expr + key, done: false };
  }

  if (key === ".") {
    if (done) return { expr: "0.", done: false };
    const operand = lastOperand(expr);
    if (operand.includes(".")) return calc;
    if (operand === "") return { expr: expr + "0.", done: false };
    return { expr: expr + ".", done: false };
  }

  if (key === "⌫") {
    if (done) return EMPTY_CALC;
    return { expr: expr.slice(0, -1), done: false };
  }

  if (key === "=") {
    if (!expr) return calc;
    const cleaned = isOp(expr.slice(-1)) ? expr.slice(0, -1) : expr;
    const value = evaluate(cleaned);
    if (value == null) return { expr: cleaned, done: false };
    return { expr: plain(value), done: true };
  }

  if (isOp(key)) {
    if (done) return { expr: expr + key, done: false };
    if (!expr) return calc;
    if (isOp(expr.slice(-1))) return { expr: expr.slice(0, -1) + key, done: false };
    return { expr: expr + key, done: false };
  }

  return calc;
}

/** Evaluates an expression with × ÷ precedence over + −. Returns null when invalid. */
export function evaluate(expr: string): number | null {
  const tokens: (number | Op)[] = [];
  let num = "";
  for (const ch of expr) {
    if (/[\d.]/.test(ch)) {
      num += ch;
      continue;
    }
    if (isOp(ch)) {
      if (num === "") return null;
      tokens.push(parseFloat(num), ch);
      num = "";
      continue;
    }
    return null;
  }
  if (num !== "") tokens.push(parseFloat(num));
  if (tokens.length === 0) return null;

  let i = 0;
  const factor = (): number | null => {
    const t = tokens[i++];
    return typeof t === "number" ? t : null;
  };
  const term = (): number | null => {
    let v = factor();
    if (v == null) return null;
    while (tokens[i] === "×" || tokens[i] === "÷") {
      const op = tokens[i++] as Op;
      const r = factor();
      if (r == null) return null;
      v = op === "×" ? v * r : r === 0 ? NaN : v / r;
    }
    return v;
  };
  let v = term();
  if (v == null) return null;
  while (tokens[i] === "+" || tokens[i] === "-") {
    const op = tokens[i++] as Op;
    const r = term();
    if (r == null) return null;
    v = op === "+" ? v + r : v - r;
  }
  if (i !== tokens.length || !Number.isFinite(v)) return null;
  return v;
}

/** Value the Send button will use: evaluates trailing operators away. */
export function result(calc: Calc): number | null {
  if (!calc.expr) return null;
  const cleaned = isOp(calc.expr.slice(-1)) ? calc.expr.slice(0, -1) : calc.expr;
  const v = evaluate(cleaned);
  return v != null && v > 0 ? Number(v.toFixed(2)) : null;
}

export function plain(n: number): string {
  return String(Number(n.toFixed(2)));
}

/* ---------- formats français : « 12 480,60 £ » (symbole après le montant) ---------- */

const LOCALE = "fr-FR";
/** espace fine insécable entre le montant et le symbole */
const GAP = "\u202F";

const twoDecimals = (n: number) => n.toLocaleString(LOCALE, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const smartDecimals = (n: number) => {
  const hasCents = Math.round(n) !== n;
  return n.toLocaleString(LOCALE, { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: 2 });
};

/** « 100 £ » ou « 12,99 £ » — centimes seulement quand ils comptent (écran montant, confirmation). */
export function formatAmount(n: number, symbol: string): string {
  return smartDecimals(n) + GAP + symbol;
}

export function formatNumber(n: number): string {
  return smartDecimals(n);
}

/** « 12 480,60 £ » — toujours deux décimales. */
export function formatBalance(n: number, symbol: string): string {
  return twoDecimals(n) + GAP + symbol;
}

export function amountFontSize(text: string): number {
  const len = text.length;
  if (len <= 6) return 60;
  if (len <= 9) return 48;
  if (len <= 12) return 40;
  return 32;
}

/** « 12 480,60 £ » — toujours deux décimales (soldes, lignes du relevé). */
export function formatMoney(n: number, symbol: string): string {
  return twoDecimals(Math.abs(n)) + GAP + symbol;
}

/** « −25,00 £ » / « +120,00 £ » pour les lignes du relevé. */
export function formatSigned(n: number, symbol: string): string {
  return (n < 0 ? "−" : "+") + formatMoney(n, symbol);
}
