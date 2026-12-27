'use client';

import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked. The theme still changes for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="text-muted hover:bg-raised hover:text-ink flex size-10 cursor-pointer items-center justify-center rounded-md"
    >
      <Moon
        className="size-5 dark:hidden"
        aria-hidden
      />
      <Sun
        className="hidden size-5 dark:block"
        aria-hidden
      />
    </button>
  );
}
