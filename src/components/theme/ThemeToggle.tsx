"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export function ThemeToggle({ className, compact = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-cursor="hover"
      className={cn(
        "relative inline-flex items-center justify-center rounded-full border border-foreground/15 bg-surface/70 text-foreground backdrop-blur-md transition-colors duration-300 hover:border-brand-purple/60 hover:text-brand-purple-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/60",
        compact ? "h-10 w-10" : "h-10 w-10 lg:w-auto lg:gap-2 lg:px-3.5",
        className
      )}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <Sun
          size={16}
          aria-hidden="true"
          className={cn(
            "absolute transition-all duration-300",
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          )}
        />
        <Moon
          size={16}
          aria-hidden="true"
          className={cn(
            "absolute transition-all duration-300",
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          )}
        />
      </span>
      {!compact && (
        <span className="hidden lg:inline text-[10px] font-mono font-bold uppercase tracking-widest">
          {isDark ? "Light" : "Dark"}
        </span>
      )}
    </button>
  );
}
