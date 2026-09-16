"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/src/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/70 text-[#1f2937] shadow-soft transition hover:bg-[#faf5ff]"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
