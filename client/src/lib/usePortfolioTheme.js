import { useEffect, useState } from "react";

const themes = {
  dark: {
    "--bg": "#0D0D0F",
    "--bg-2": "#0D0D0F",
    "--surface": "#171717",
    "--surface-2": "#262626",
    "--line": "rgba(229,229,229,.08)",
    "--line-2": "rgba(229,229,229,.16)",
    "--text": "#FAFAFA",
    "--muted": "#A1A1A1",
    "--faint": "#737373",
    "--accent-grad":
      "linear-gradient(100deg, #8B5CF6 0%, #FB64B6 50%, #FF4545 100%)",
    "--glow": "rgba(251,100,182,.22)",
    "--nav-bg": "rgba(23,23,23,.72)",
  },
  light: {
    "--bg": "#FAFAFA",
    "--bg-2": "#F5F5F5",
    "--surface": "#FFFFFF",
    "--surface-2": "#F5F5F5",
    "--line": "rgba(23,23,23,.1)",
    "--line-2": "rgba(23,23,23,.18)",
    "--text": "#171717",
    "--muted": "#737373",
    "--faint": "#A1A1A1",
    "--accent-grad": "linear-gradient(100deg, #8B5CF6 0%, #FB64B6 50%, #FF4545 100%)",
    "--glow": "rgba(251,100,182,.15)",
    "--nav-bg": "rgba(255,255,255,.8)",
  },
};

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* Storage may be unavailable in private browsing. */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function usePortfolioTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const activeTheme = theme === "light" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset.theme = activeTheme;
    root.style.colorScheme = activeTheme;
    Object.entries(themes[activeTheme]).forEach(([key, value]) =>
      root.style.setProperty(key, value),
    );
    try {
      window.localStorage.setItem("theme", activeTheme);
    } catch {
      /* Storage is optional. */
    }
  }, [theme]);

  return [theme, setTheme];
}
