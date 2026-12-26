"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Bot, Sparkles } from "lucide-react";

export function HeroInteractiveBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const handleOpenAI = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-agromart-ai"));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-5 max-w-xl mx-auto lg:mx-0">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex-1 flex items-center bg-white dark:bg-gray-900 border border-gray-200/90 dark:border-gray-700 rounded-xl shadow-xs focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition overflow-hidden"
      >
        <Search className="w-4 h-4 text-gray-400 ml-3 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="বীজ, সার, কীটনাশক খুঁজুন..."
          aria-label="পণ্য খুঁজুন"
          className="w-full px-2.5 py-2.5 text-xs sm:text-sm bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer shrink-0"
        >
          খুঁজুন
        </button>
      </form>

      <button
        type="button"
        onClick={handleOpenAI}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 dark:bg-amber-500/20 dark:hover:bg-amber-500/30 text-amber-800 dark:text-amber-300 border border-amber-400/50 dark:border-amber-500/40 text-xs sm:text-sm font-bold transition active:scale-[0.98] cursor-pointer shrink-0 shadow-2xs"
      >
        <Bot className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        <span>AI সহায়ক</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
      </button>
    </div>
  );
}
