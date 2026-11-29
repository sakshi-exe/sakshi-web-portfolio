"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const lines = [
  "> welcome to sakshi’s creative terminal",
  "> type inspire() and step into elegant storytelling.",
  "> hidden features: contact, community, research.",
  "~ press esc to close",
];

export function TerminalModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "t" && event.ctrlKey && event.shiftKey) {
        setOpen((current) => !current);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-950/50 p-6"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="terminal-modal-panel w-full max-w-3xl rounded-[32px] border border-white/10 bg-slate-950/95 p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-white/60">Interactive Terminal</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Hidden easter egg</h3>
              </div>
              <button
                type="button"
                className="terminal-modal-close rounded-full border border-white/20 bg-white/5 p-2 text-white transition hover:bg-white/10"
                onClick={() => setOpen(false)}
                aria-label="Close interactive terminal"
              >
                <X size={18} />
              </button>
            </div>
            <div className="terminal-modal-content rounded-3xl border border-white/10 bg-slate-950 p-6 text-sm text-slate-300">
              {lines.map((line) => (
                <p key={line} className="mb-3 font-mono leading-7">
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
