import type { Rect } from "./types";

export function toRelative(rect: DOMRect, container: DOMRect): Rect {
  return {
    x: rect.left - container.left,
    y: rect.top - container.top,
    w: rect.width,
    h: rect.height,
  };
}

export const uid = (): string => Math.random().toString(36).slice(2, 9);

export function vibrate(ms = 8): void {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* unsupported */
  }
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
