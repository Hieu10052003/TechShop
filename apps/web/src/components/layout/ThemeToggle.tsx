"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark" | "system";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme") as Theme | null;
    if (stored) setTheme(stored);
  }, []);

  const applyTheme = (t: Theme) => {
    const root = document.documentElement;
    if (t === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
    } else {
      root.classList.toggle("dark", t === "dark");
    }
  };

  const handleToggle = () => {
    const next: Theme = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  };

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  return (
    <button
      onClick={handleToggle}
      className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-muted transition-colors"
      aria-label={`Chuyển đổi giao diện (hiện tại: ${theme})`}
      title={`Giao diện: ${theme === "light" ? "Sáng" : theme === "dark" ? "Tối" : "Hệ thống"}`}
    >
      <div className="relative w-5 h-5">
        <Sun
          className={cn(
            "h-5 w-5 text-yellow-500 transition-all duration-300 absolute inset-0",
            theme !== "light" && "opacity-0 rotate-90 scale-50"
          )}
        />
        <Moon
          className={cn(
            "h-5 w-5 text-blue-500 transition-all duration-300 absolute inset-0",
            theme !== "dark" && "opacity-0 -rotate-90 scale-50"
          )}
        />
        <Monitor
          className={cn(
            "h-5 w-5 text-muted-foreground transition-all duration-300 absolute inset-0",
            theme !== "system" && "opacity-0 rotate-90 scale-50"
          )}
        />
      </div>
    </button>
  );
}
