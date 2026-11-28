"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/src/hooks/useTheme";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/70 text-[#1f2937] shadow-soft transition hover:bg-[#faf5ff]"
      aria-label="Toggle color theme"
    >
      <Sun className="theme-icon theme-icon--sun" size={18} aria-hidden="true" />
      <Moon className="theme-icon theme-icon--moon" size={18} aria-hidden="true" />
    </button>
  );
}
