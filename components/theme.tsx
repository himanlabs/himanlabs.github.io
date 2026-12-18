"use client";

import { ThemeProvider as P, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => (
  <P attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    {children}
  </P>
);

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function handleToggle() {
    const isDark =
      document.documentElement.classList.contains("dark") ||
      resolvedTheme === "dark";
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={handleToggle}
      className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-surface text-foreground transition-colors duration-150 hover:border-amber-500/50 hover:bg-muted active:scale-[0.98]"
    >
      <Sun size={16} strokeWidth={1.75} className="text-amber-500 dark:hidden" />
      <Moon size={15} strokeWidth={1.75} className="hidden text-sky-300 dark:block" />
    </button>
  );
}
