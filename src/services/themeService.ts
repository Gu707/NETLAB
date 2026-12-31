export type Theme = "light" | "dark";
const KEY = "netlab:theme:v1";

export const themeService = {
  current: (): Theme =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  apply(theme: Theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // armazenamento bloqueado: o tema vale só nesta visita
    }
  },
};
