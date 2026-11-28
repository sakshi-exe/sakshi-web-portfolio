"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const navigation = [
  { label: "Story", href: "#my-story" },
  { label: "Expertise", href: "#skills" },
  { label: "Selected work", href: "#work" },
  { label: "Journey", href: "#journey" },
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
          className="mobile-menu-backdrop fixed inset-0 z-50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mobile-menu-panel absolute right-0 top-0 mx-4 mt-4 w-[90vw] max-w-sm p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="eyebrow">Explore</p>
              <button
                type="button"
                className="mobile-menu-close rounded-full p-2 focus-visible:outline-none focus-visible:ring-2"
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
                  className="mobile-menu-link block px-4 py-4 text-lg font-semibold transition"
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
