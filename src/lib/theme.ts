"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

// v2 (2026-12-10): dark is the default again for everyone; older saved choices under "fs-theme" are ignored.
const STORAGE_KEY = "fs-theme-v2";
const THEME_COLORS: Record<Theme, string> = { dark: "#04070d", light: "#f6f7f9" };
const EVENT = "fs-theme-change";

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
};

/** Current site theme. The inline script in the layout sets it before paint; dark is the default. */
export const useTheme = () => useSyncExternalStore(subscribe, read, () => "dark" as Theme);

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode: the choice lasts for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
};

/** Switches theme with a cross-fade where the browser supports view transitions. */
export const setTheme = (theme: Theme) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduced) doc.startViewTransition(() => apply(theme));
  else apply(theme);
};
