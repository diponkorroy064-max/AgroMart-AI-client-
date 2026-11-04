"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="w-10 h-10 rounded-2xl border border-gray-200/70 bg-gray-50/50 dark:bg-gray-800/50 dark:border-gray-700/60 shrink-0"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2.5 rounded-2xl bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 dark:bg-gray-800/90 dark:hover:bg-gray-700 dark:text-gray-200 dark:hover:text-emerald-400 border border-gray-200/70 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-500 transition-all duration-200 shadow-xs cursor-pointer group shrink-0"
      aria-label={isDark ? "লাইট মোডে পরিবর্তন করুন" : "ডার্ক মোডে পরিবর্তন করুন"}
      title={isDark ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 group-hover:scale-110 transition-transform duration-300" />
      ) : (
        <Moon className="w-5 h-5 text-gray-600 group-hover:-rotate-12 group-hover:scale-110 transition-transform duration-300" />
      )}
    </button>
  );
}

