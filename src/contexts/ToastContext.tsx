"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

let toastCounter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "success", duration = 3000) => {
      const id = ++toastCounter;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismiss(id);
      }, duration);
    },
    [dismiss]
  );

  const styleMap: Record<ToastType, { wrap: string; icon: React.ReactNode }> = {
    success: {
      wrap: "bg-emerald-950/95 dark:bg-emerald-900/95 border-emerald-500/40 text-emerald-50",
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    },
    error: {
      wrap: "bg-rose-950/95 dark:bg-rose-900/95 border-rose-500/40 text-rose-50",
      icon: <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />,
    },
    info: {
      wrap: "bg-slate-900/95 dark:bg-gray-800/95 border-slate-600/50 text-slate-50",
      icon: <Info className="w-4 h-4 text-amber-400 shrink-0" />,
    },
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Top-right floating toast stack (avoids bottom-right AI widget) */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed top-20 right-4 z-[70] flex flex-col gap-2.5 pointer-events-none max-w-xs sm:max-w-sm w-full"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const style = styleMap[toast.type];
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, x: 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.95 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg backdrop-blur-md text-xs sm:text-sm font-medium ${style.wrap}`}
              >
                {style.icon}
                <span className="flex-1 leading-snug">{toast.message}</span>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="বন্ধ করুন"
                  className="p-0.5 rounded-md opacity-70 hover:opacity-100 transition cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
