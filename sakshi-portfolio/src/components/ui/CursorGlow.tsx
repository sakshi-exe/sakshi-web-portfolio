"use client";

import { motion } from "framer-motion";
import { useMousePosition } from "@/src/hooks/useMousePosition";

export function CursorGlow() {
  const { x, y } = useMousePosition();

  if (x === 0 && y === 0) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[1000] h-24 w-24 rounded-full bg-[var(--primary-soft)] blur-3xl"
      animate={{ x: x - 96, y: y - 96 }}
      transition={{ ease: "linear", duration: 0.1 }}
    />
  );
}
