"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const navigation = [
  { label: "My Story", href: "#my-story" },
  { label: "What I Know", href: "#skills" },
  { label: "Things I've Built", href: "#work" },
  { label: "Beyond Coding", href: "#leadership" },
  { label: "Journey", href: "#journey" },
  { label: "Moments", href: "#moments" },
  { label: "Contact", href: "#contact" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute right-0 top-0 mx-4 mt-4 w-[90vw] max-w-sm rounded-[32px] border border-white/10 bg-white/95 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Menu</p>
              <button
                type="button"
                className="rounded-full border border-[#e5e7eb] bg-white p-2 text-[#111827] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/40"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-3xl border border-[#e5e7eb] bg-[#f8f5f2] px-4 py-4 text-lg font-semibold text-[#111827] transition hover:bg-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
