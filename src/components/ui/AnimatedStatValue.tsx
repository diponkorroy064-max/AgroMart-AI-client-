"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BN_TO_EN: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

function toEnglishDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
}

function toBengaliDigits(str: string): string {
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

interface AnimatedStatValueProps {
  value: string;
  className?: string;
}

export function AnimatedStatValue({ value, className = "" }: AnimatedStatValueProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;

    const hasBengali = /[০-৯]/.test(value);
    const match = value.match(/^([^0-9০-৯]*)([0-9০-৯.,]+)(.*)$/);
    if (!match) return;

    const [, prefix, numPart, suffix] = match;
    const rawNumStr = toEnglishDigits(numPart).replace(/,/g, "");
    const target = parseFloat(rawNumStr);
    if (!Number.isFinite(target) || target <= 0) return;

    const decimals = rawNumStr.includes(".") ? rawNumStr.split(".")[1].length : 0;
    const useCommas = numPart.includes(",");
    hasAnimated.current = true;

    const duration = 950;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      let formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toString();

      if (useCommas) {
        const parts = formatted.split(".");
        parts[0] = Number(parts[0]).toLocaleString("en-US");
        formatted = parts.join(".");
      }

      if (hasBengali) {
        formatted = toBengaliDigits(formatted);
      }

      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    const rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <p ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </p>
  );
}
