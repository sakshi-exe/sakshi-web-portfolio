"use client";

import { useEffect } from "react";

const storageKey = "sakshi-theme";

export function useTheme() {
  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    document.documentElement.classList.toggle("light", saved === "light");
  }, []);

  const toggleTheme = () => {
    const isLight = document.documentElement.classList.toggle("light");
    window.localStorage.setItem(storageKey, isLight ? "light" : "dark");
  };

  return { toggleTheme };
}
