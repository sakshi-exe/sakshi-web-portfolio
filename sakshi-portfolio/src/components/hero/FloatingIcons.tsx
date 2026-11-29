"use client";

import { motion } from "framer-motion";

const bubbles = [
  { className: "left-10 top-14 h-24 w-24 bg-[var(--accent-soft)]/30 blur-xl" },
  { className: "right-14 top-20 h-32 w-32 bg-[var(--primary-soft)] blur-2xl" },
  { className: "left-1/2 top-36 h-16 w-16 bg-[var(--primary)]/25 blur-2xl" },
];

export function FloatingIcons() {
  return (
    <>
      {bubbles.map((bubble, index) => (
        <motion.div
          key={index}
          className={`pointer-events-none absolute rounded-full ${bubble.className}`}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 10 + index * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}
