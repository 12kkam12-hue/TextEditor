import { useEffect, useState } from "react";
import { THEMES } from "../themes";

const STORAGE_KEY = "editor-theme";

export function useTheme(defaultTheme = "dark") {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || defaultTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return {
    theme,
    setTheme,
    themes: THEMES,
  };
}