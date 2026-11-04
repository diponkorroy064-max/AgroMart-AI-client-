import React from "react";

interface ITextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = "", ...props }: ITextareaProps) {
  return (
    <div className="space-y-2 mb-4">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <textarea
        className={`w-full rounded-xl border px-4 py-3 bg-white dark:bg-gray-800/90 text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 shadow-sm outline-none transition-all duration-200 focus:border-green-600 dark:focus:border-emerald-500 focus:ring-4 focus:ring-green-100 dark:focus:ring-emerald-950/40 ${
          error ? "border-red-500" : "border-gray-300 dark:border-gray-700"
        } ${className}`}
        {...props}
      ></textarea>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
