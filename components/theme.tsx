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
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-border sm:size-9"
    >
      <Sun size={16} className="dark:hidden" />
      <Moon size={16} className="hidden dark:block" />
    </button>
  );
}
