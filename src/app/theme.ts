import { useEffect } from "react";

export type ThemeMode = "light" | "dark" | "auto";

const STORAGE_KEY = "dhaka-weather-theme";

function systemPrefersDark(): boolean {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function applyMode(mode: ThemeMode) {
  const dark = mode === "dark" || (mode === "auto" && systemPrefersDark());
  document.documentElement.classList.toggle("dark", dark);
}

function readMode(): ThemeMode {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark" || saved === "auto") return saved;
  return "auto";
}

/**
 * Wires every "Colour mode" switch on the page (light / dark / auto), keeping the
 * pressed state in sync and remembering the visitor's choice between pages.
 */
export function useThemeSwitch(_routeKey: string) {
  useEffect(() => {
    const mode = readMode();
    applyMode(mode);

    const sync = () => {
      const current = readMode();
      applyMode(current);
      document.querySelectorAll<HTMLElement>(".ds-theme-switch").forEach((group) => {
        group.querySelectorAll<HTMLButtonElement>("button").forEach((btn) => {
          const label = (btn.getAttribute("aria-label") || "").toLowerCase();
          const isActive =
            (current === "light" && label === "light") ||
            (current === "dark" && label === "dark") ||
            (current === "auto" && label === "auto");
          btn.classList.toggle("ds-active", isActive);
          btn.setAttribute("aria-pressed", String(isActive));
        });
      });
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const btn = target?.closest<HTMLButtonElement>(".ds-theme-switch button");
      if (!btn) return;
      const label = (btn.getAttribute("aria-label") || "").toLowerCase();
      if (label !== "light" && label !== "dark" && label !== "auto") return;
      localStorage.setItem(STORAGE_KEY, label);
      sync();
    };

    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (readMode() === "auto") applyMode("auto");
    };

    sync();
    document.addEventListener("click", onClick);
    media?.addEventListener("change", onSystemChange);
    return () => {
      document.removeEventListener("click", onClick);
      media?.removeEventListener("change", onSystemChange);
    };
  }, [_routeKey]);
}
