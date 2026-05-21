"use client";

import { useTheme } from "@/contexts/theme-context";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ThemeToggle({ className, size = "md" }: ThemeToggleProps) {
  const { isDark, toggleMode } = useTheme();

  const sizeClasses = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-11 w-11 text-base",
  };

  const iconSize = { sm: 14, md: 16, lg: 20 }[size];

  return (
    <button
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center rounded-lg",
        "border border-[var(--color-border)]",
        "bg-[var(--color-surface)] text-[var(--color-text-muted)]",
        "hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)]",
        "transition-all duration-[var(--transition-fast)]",
        "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]",
        sizeClasses[size],
        className,
      )}
    >
      {isDark ? <Sun size={iconSize} /> : <Moon size={iconSize} />}
    </button>
  );
}
