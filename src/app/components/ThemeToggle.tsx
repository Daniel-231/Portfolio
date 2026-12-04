"use client";

import React, { useEffect } from "react";
import { Lightbulb, LightbulbOff } from "lucide-react";

type Theme = "light" | "dark";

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

// The theme lives on <html data-theme>, not in React state. CSS picks the
// icon from that attribute, so the button is already right before hydration.
export default function ThemeToggle(): React.ReactNode {
  // The inline script has set data-theme already. This syncs the theme-color
  // meta tag, and restores the attribute after React's dev-mode remount.
  useEffect(() => {
    applyTheme(resolveTheme());
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next: Theme = root.getAttribute("data-theme") === "light" ? "dark" : "light";

    // Change every colour in one step. Cards and buttons have hover
    // transitions that would otherwise fade to the new theme while the page
    // behind them switches at once. globals.css turns transitions off while
    // this attribute is set.
    root.setAttribute("data-theme-switching", "");
    applyTheme(next);
    // Reading a computed style makes the browser apply the new colours now,
    // while transitions are still off.
    void window.getComputedStyle(root).color;
    root.removeAttribute("data-theme-switching");

    try {
      localStorage.setItem("theme", next);
    } catch {
      // theme still applies for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      // size-11: 44px square, the smallest size that is comfortable to tap
      className="inline-flex items-center justify-center size-11 rounded-xl border border-current cursor-pointer"
    >
      <Lightbulb size={16} aria-hidden="true" className="theme-icon-dark" />
      <LightbulbOff size={16} aria-hidden="true" className="theme-icon-light" />
    </button>
  );
}
