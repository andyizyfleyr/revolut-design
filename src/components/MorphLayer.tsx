"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Rect } from "@/lib/types";

export const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/** The amount shown on the success screen flies into the new statement row. */
export interface Morph {
  txId: string;
  from: Rect;
  to: Rect;
  text: string;
  fromFontSize: number;
  toColor: string;
}

interface Props {
  morph: Morph | null;
  onDone: () => void;
}

export function MorphLayer({ morph, onDone }: Props) {
  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {morph && (
          <motion.div
            key={morph.txId}
            className="absolute left-0 top-0 flex items-center justify-center overflow-hidden"
            initial={{ x: morph.from.x, y: morph.from.y, width: morph.from.w, height: morph.from.h }}
            animate={{ x: morph.to.x, y: morph.to.y, width: morph.to.w, height: morph.to.h }}
            transition={{ duration: 0.6, ease: EASE }}
            onAnimationComplete={onDone}
          >
            <motion.span
              className="whitespace-nowrap font-semibold tabular-nums text-white"
              initial={{ fontSize: morph.fromFontSize, color: "#ffffff" }}
              animate={{ fontSize: 15, color: morph.toColor }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {morph.text}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
