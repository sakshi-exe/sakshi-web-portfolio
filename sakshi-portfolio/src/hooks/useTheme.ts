"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const storageKey = "sakshi-theme";

type Theme = "light" | "dark";
const themeListeners = new Set<() => void>();

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

function notifyThemeChanged() {
  themeListeners.forEach((listener) => listener());
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("light", theme === "light");
  root.classList.toggle("dark", theme === "dark");
}

function readSavedTheme(): Theme | null {
  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return null;
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemPreference = (event: MediaQueryListEvent) => {
      if (readSavedTheme() === null) {
        const nextTheme = event.matches ? "light" : "dark";
        applyTheme(nextTheme);
        notifyThemeChanged();
      }
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return;
      }

      const nextTheme = event.newValue === "light" || event.newValue === "dark"
        ? event.newValue
        : mediaQuery.matches ? "light" : "dark";
      applyTheme(nextTheme);
      notifyThemeChanged();
    };

    mediaQuery.addEventListener("change", handleSystemPreference);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemPreference);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    notifyThemeChanged();

    try {
      window.localStorage.setItem(storageKey, nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }, []);

  return { theme, toggleTheme };
}
