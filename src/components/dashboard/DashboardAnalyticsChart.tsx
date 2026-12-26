'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface BarChartDatum {
  label: string;
  value: number;
  colorClass: string;
  dotClass?: string;
}

interface HorizontalBarChartCardProps {
  title: string;
  subtitle?: string;
  data: BarChartDatum[];
  totalLabel?: string;
}

export function HorizontalBarChartCard({
  title,
  subtitle,
  data,
  totalLabel,
}: HorizontalBarChartCardProps) {
  const maxValue = Math.max(1, ...data.map((d) => d.value));
  const totalValue = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/80 dark:border-gray-800 p-5 sm:p-6 shadow-xs transition-colors">
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {totalLabel && (
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold shrink-0">
            {totalLabel}: {totalValue.toLocaleString('bn-BD')}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {data.map((item, idx) => {
          const pctOfMax = Math.max(item.value > 0 ? 4 : 0, Math.round((item.value / maxValue) * 100));
          const pctOfTotal = totalValue > 0 ? Math.round((item.value / totalValue) * 100) : 0;

          return (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-200">
                  {item.dotClass && (
                    <span className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`} />
                  )}
                  {item.label}
                </span>
                <span className="font-bold text-gray-900 dark:text-white tabular-nums">
                  {item.value.toLocaleString('bn-BD')}
                  <span className="text-[11px] font-normal text-gray-400 ml-1">
                    ({pctOfTotal.toLocaleString('bn-BD')}%)
                  </span>
                </span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pctOfMax}%` }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: 'easeOut' }}
                  className={`h-full rounded-full ${item.colorClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface DonutSegment {
  label: string;
  value: number;
  stroke: string;
  dotClass: string;
}

interface DonutProgressCardProps {
  title: string;
  subtitle?: string;
  centerValue: string;
  centerLabel: string;
  segments: DonutSegment[];
}

export function DonutProgressCard({
  title,
  subtitle,
  centerValue,
  centerLabel,
  segments,
}: DonutProgressCardProps) {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/80 dark:border-gray-800 p-5 sm:p-6 shadow-xs transition-colors">
      <div className="mb-5">
        <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* SVG Donut Ring */}
        <div className="relative w-36 h-36 shrink-0">
          <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              className="text-gray-100 dark:text-gray-800"
            />
            {total > 0 &&
              segments.map((seg, idx) => {
                const segFraction = Math.max(0, seg.value) / total;
                const dashLength = segFraction * circumference;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += dashLength;

                return (
                  <motion.circle
                    key={seg.label}
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke={seg.stroke}
                    strokeWidth="14"
                    strokeLinecap="butt"
                    strokeDasharray={`${dashLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                  />
                );
              })}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-xl font-black text-gray-900 dark:text-white tabular-nums leading-none">
              {centerValue}
            </span>
            <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 mt-1 px-2">
              {centerLabel}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-2.5">
          {segments.map((seg) => {
            const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
            return (
              <div
                key={seg.label}
                className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-gray-50/80 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-200">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${seg.dotClass}`} />
                  {seg.label}
                </span>
                <span className="text-xs font-bold text-gray-900 dark:text-white tabular-nums">
                  {seg.value.toLocaleString('bn-BD')}{' '}
                  <span className="text-[10px] font-normal text-gray-400">
                    ({pct.toLocaleString('bn-BD')}%)
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
