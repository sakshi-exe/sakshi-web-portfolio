"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/src/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-button inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-soft transition"
      aria-label="Toggle color theme"
      aria-pressed={theme === "light"}
      title={`Switch to ${nextTheme} mode`}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
    >
      <Sun className="theme-icon theme-icon--sun" size={18} aria-hidden="true" />
      <Moon className="theme-icon theme-icon--moon" size={18} aria-hidden="true" />
    </motion.button>
  );
}
