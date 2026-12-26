"use client";

import React from "react";
import { Bot, Sparkles } from "lucide-react";

interface AskAIAboutProductButtonProps {
  productName: string;
}

export function AskAIAboutProductButton({ productName }: AskAIAboutProductButtonProps) {
  const handleAsk = () => {
    if (typeof window === "undefined") return;
    const prompt = `"${productName}" পণ্যটি কীভাবে ব্যবহার করব এবং এর উপকারিতা কী?`;
    window.dispatchEvent(new CustomEvent("open-agromart-ai", { detail: { prompt } }));
  };

  return (
    <button
      type="button"
      onClick={handleAsk}
      className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/12 hover:bg-amber-500/20 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-400/50 dark:border-amber-500/40 text-xs sm:text-sm font-bold transition-all active:scale-[0.98] cursor-pointer"
    >
      <Bot className="w-4 h-4 text-amber-600 dark:text-amber-400" />
      <span>এই পণ্য সম্পর্কে AI-কে প্রশ্ন করুন</span>
      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
    </button>
  );
}
