"use client";

import { useState, useEffect } from "react";
import { Bookmark } from "lucide-react";

interface BlogBookmarkButtonProps {
  slug: string;
  className?: string;
}

const STORAGE_KEY = "agromart_saved_blogs";

export function BlogBookmarkButton({ slug, className = "" }: BlogBookmarkButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const list = JSON.parse(raw);
      if (Array.isArray(list) && list.includes(slug)) {
        setSaved(true);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [slug]);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !saved;
    setSaved(next);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const updated = next
        ? Array.from(new Set([...list, slug]))
        : list.filter((item) => item !== slug);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSave}
      aria-label={saved ? "সংরক্ষিত তালিকা থেকে সরান" : "পরে পড়ার জন্য সংরক্ষণ করুন"}
      title={saved ? "সংরক্ষিত" : "সংরক্ষণ করুন"}
      className={`p-1 rounded-sm transition-colors cursor-pointer shrink-0 ${
        saved
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-slate-400 hover:text-slate-700 dark:text-gray-500 dark:hover:text-gray-300"
      } ${className}`}
    >
      <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
