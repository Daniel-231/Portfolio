"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const THEME_COLORS: Record<Theme, string> = {
  dark: "#0a0a0a",
  light: "#f8f9fa",
};

// Keep the mobile browser chrome tinted with the active theme
const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
};

const isTheme = (value: string | null): value is Theme =>
  value === "light" || value === "dark";

// Saved choice first, then the OS preference. Mirrors the inline script in
// layout.tsx, which applies the same result before first paint.
const resolveTheme = (): Theme => {
  try {
    const saved = localStorage.getItem("theme");
    if (isTheme(saved)) return saved;
  } catch {
    // localStorage can be unavailable (private mode, blocked storage)
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export const ThemeSwitcherProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");

  // Sync with html[data-theme] on mount + avoid hydration mismatch
  useEffect(() => {
    const initialTheme = resolveTheme();
    // One-time sync from localStorage/DOM (unavailable during SSR) into React
    // state on mount, to avoid a hydration mismatch — not a cascading update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // theme still applies for this visit
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);