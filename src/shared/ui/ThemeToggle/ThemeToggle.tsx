"use client";

import { useTheme } from "@/shared/theme/ThemeProvider";
import { Button } from "@/shared/ui/Button/Button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="secondary"
      onClick={toggleTheme}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
    >
      {isDark ? "Светлая тема" : "Тёмная тема"}
    </Button>
  );
}
