"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import type { Account, Contact } from "@/lib/config";
import type { AmountPayload, Step } from "@/lib/types";
import { RecipientsScreen } from "./flow/RecipientsScreen";
import { AmountScreen } from "./flow/AmountScreen";
import { SuccessScreen } from "./flow/SuccessScreen";

export type ExitMode = "push" | "pop" | "dismiss";

const variants: Variants = {
  enter: { x: "100%" },
  center: { x: 0 },
  exit: (mode: ExitMode) =>
    mode === "dismiss"
      ? { x: 0, opacity: 0, transition: { duration: 0.22, ease: "easeOut" } }
      : { x: "100%", transition: { duration: 0.26, ease: [0.32, 0.72, 0, 1] } },
};

interface Props {
  stack: Step[];
  exitMode: ExitMode;
  account: Account;
  accounts: Account[];
  onAccount: (account: Account) => void;
  onBack: () => void;
  onPickContact: (contact: Contact, mode: "send" | "request") => void;
  onConfirm: (payload: AmountPayload) => void;
  onDone: (step: Extract<Step, { name: "success" }>, from: DOMRect) => void;
}

export function FlowOverlay({ stack, exitMode, account, accounts, onAccount, onBack, onPickContact, onConfirm, onDone }: Props) {
  return (
    <AnimatePresence custom={exitMode} initial={false}>
      {stack.map((step, i) => (
        <motion.div
          key={i}
          custom={exitMode}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 z-40 bg-[#050409] text-white shadow-[-24px_0_48px_rgba(0,0,0,0.55)]"
        >
          {step.name === "recipients" && <RecipientsScreen mode={step.mode} onBack={onBack} onPick={(c) => onPickContact(c, step.mode)} />}
          {step.name === "amount" && (
            <AmountScreen mode={step.mode} contact={step.contact} account={account} accounts={accounts} onAccount={onAccount} onBack={onBack} onConfirm={onConfirm} />
          )}
          {step.name === "success" && <SuccessScreen step={step} onDone={(from) => onDone(step, from)} />}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
