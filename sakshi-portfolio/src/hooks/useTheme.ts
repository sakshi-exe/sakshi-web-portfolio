"use client";

import { useEffect } from "react";

const storageKey = "sakshi-theme";

export function useTheme() {
  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved === "dark" || (saved !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    window.localStorage.setItem(storageKey, isDark ? "dark" : "light");
  };

  return { toggleTheme };
}
