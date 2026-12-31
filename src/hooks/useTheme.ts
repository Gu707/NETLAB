import { useState } from "react";
import { themeService, type Theme } from "../services/themeService";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(themeService.current);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    themeService.apply(next);
    setTheme(next);
  };
  return { theme, toggle };
}
