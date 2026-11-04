'use client';

import React, { useState } from 'react';
import {
  Check,
  Clock,
  Package,
  Truck,
  Send,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  ArrowLeftRight,
  Copy,
  Calendar,
  Building2,
  FileText,
  User,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { IOrderStatusHistory, OrderStatus } from '@/types/Order';
import { ORDER_STATUS_DETAILS } from './OrderStatusBadge';

interface OrderTrackingTimelineProps {
  currentStatus: OrderStatus | string;
  statusHistory?: IOrderStatusHistory[];
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string | Date;
  cancellationReason?: string;
  returnReason?: string;
  orderNumber?: string;
  showAuditLog?: boolean;
}

const PRIMARY_STEPS = [
  { key: 'PENDING', title: 'অর্ডার গৃহীত', subtitle: 'Order Placed', icon: Clock },
  { key: 'CONFIRMED', title: 'নিশ্চিতকৃত', subtitle: 'Confirmed', icon: Check },
  { key: 'PROCESSING', title: 'প্রস্তুতি চলছে', subtitle: 'Processing', icon: Package },
  { key: 'PACKED', title: 'প্যাকেট সম্পন্ন', subtitle: 'Packed', icon: Package },
  { key: 'SHIPPED', title: 'কুরিয়ারে হস্তান্তর', subtitle: 'Shipped', icon: Truck },
  { key: 'OUT_FOR_DELIVERY', title: 'ডেলিভারির পথে', subtitle: 'Out for Delivery', icon: Send },
  { key: 'DELIVERED', title: 'ডেলিভারি সম্পন্ন', subtitle: 'Delivered', icon: CheckCircle2 },
];

const formatBengaliDateTime = (dateInput?: string | Date) => {
  if (!dateInput) return '';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return d.toLocaleString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(dateInput);
  }
};

const formatBengaliDate = (dateInput?: string | Date) => {
  if (!dateInput) return '';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return d.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return String(dateInput);
  }
};

export default function OrderTrackingTimeline({
  currentStatus,
  statusHistory = [],
  courierName,
  trackingNumber,
  estimatedDeliveryDate,
  cancellationReason,
  returnReason,
  orderNumber,
  showAuditLog = true,
}: OrderTrackingTimelineProps) {
  const [copied, setCopied] = useState(false);
  const [auditOpen, setAuditOpen] = useState(true);

  const normalized = (currentStatus || 'PENDING').toUpperCase();
  const isCancelled = normalized === 'CANCELLED';
  const isDeliveryFailed = normalized === 'DELIVERY_FAILED';
  const isReturnRequested = normalized === 'RETURN_REQUESTED';
  const isReturned = normalized === 'RETURNED';

  // Map each primary step to its earliest timestamp in history
  const historyTimestamps = new Map<string, IOrderStatusHistory>();
  for (const h of statusHistory || []) {
    const hKey = (h.status || '').toUpperCase();
    if (!historyTimestamps.has(hKey)) {
      historyTimestamps.set(hKey, h);
    }
  }

  // Determine current active step index in standard progression
  let currentStepIdx = PRIMARY_STEPS.findIndex((s) => s.key === normalized);
  if (currentStepIdx === -1) {
    // If branch status, check highest recorded primary step in history
    let maxFound = 0;
    PRIMARY_STEPS.forEach((step, idx) => {
      if (historyTimestamps.has(step.key)) {
        maxFound = idx;
      }
    });
    currentStepIdx = maxFound;
  }

  const handleCopyTracking = () => {
    if (!trackingNumber) return;
    navigator.clipboard.writeText(trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Branch Alert Banners */}
      {isCancelled && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 p-4.5 text-rose-900 dark:text-rose-200 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/80 flex items-center justify-center shrink-0 text-rose-600 dark:text-rose-300">
            <XCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h4 className="font-bold text-sm sm:text-base text-rose-900 dark:text-rose-100">
              অর্ডারটি বাতিল করা হয়েছে (Order Cancelled)
            </h4>
            <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
              {cancellationReason ||
                'এই অর্ডারটি বাতিল করা হয়েছে। সংশ্লিষ্ট পণ্যগুলির স্টক স্বয়ংক্রিয়ভাবে পুনরুদ্ধার করা হয়েছে।'}
            </p>
          </div>
        </div>
      )}

      {isDeliveryFailed && (
        <div className="rounded-2xl bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-900 p-4.5 text-orange-900 dark:text-orange-200 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/80 flex items-center justify-center shrink-0 text-orange-600 dark:text-orange-300">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h4 className="font-bold text-sm sm:text-base text-orange-900 dark:text-orange-100">
              ডেলিভারি ব্যর্থ হয়েছে (Delivery Failed)
            </h4>
            <p className="text-xs text-orange-700 dark:text-orange-300 leading-relaxed">
              গ্রাহকের সাথে যোগাযোগ বা ঠিকানায় পৌঁছাতে সাময়িক জটিলতা হয়েছে। কুরিয়ার প্রতিনিধি খুব শীঘ্রই পুনরায় ডেলিভারির চেষ্টা করবেন।
            </p>
          </div>
        </div>
      )}

      {isReturnRequested && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 p-4.5 text-amber-900 dark:text-amber-200 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/80 flex items-center justify-center shrink-0 text-amber-700 dark:text-amber-300">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h4 className="font-bold text-sm sm:text-base text-amber-900 dark:text-amber-100">
              পণ্য ফেরতের অনুরোধ প্রক্রিয়াধীন (Return Requested)
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <strong>কারণ:</strong> {returnReason || 'গ্রাহক পণ্য ফেরতের অনুরোধ করেছেন। বিক্রেতা পর্যালোচনা করছেন।'}
            </p>
          </div>
        </div>
      )}

      {isReturned && (
        <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 p-4.5 text-slate-800 dark:text-slate-200 shadow-xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-300">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              পণ্য সফলভাবে ফেরত সম্পন্ন (Returned)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              পণ্যটি বিক্রেতার কাছে ফেরত এসেছে এবং ইনভেন্টরিতে স্টক পুনরায় যোগ করা হয়েছে।
            </p>
          </div>
        </div>
      )}

      {/* Primary Stepper (Horizontal on desktop, Vertical on mobile) */}
      <div className="bg-white dark:bg-gray-800/90 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 sm:p-6 shadow-xs">
        <h3 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
          লাইভ অর্ডার ট্র্যাকিং অগ্রগতি
        </h3>

        {/* Desktop Stepper */}
        <div className="hidden lg:block">
          <div className="relative flex items-center justify-between">
            {/* Background connecting bar */}
            <div className="absolute left-6 right-6 top-5 h-1 bg-gray-200 dark:bg-gray-700 -z-0" />
            {/* Active connecting bar */}
            <div
              className="absolute left-6 top-5 h-1 bg-emerald-500 transition-all duration-500 -z-0"
              style={{
                width: `${Math.min(100, Math.max(0, (currentStepIdx / (PRIMARY_STEPS.length - 1)) * 100))}%`,
              }}
            />

            {PRIMARY_STEPS.map((step, idx) => {
              const StepIcon = step.icon;
              const isPassed = idx < currentStepIdx;
              const isCurrent = idx === currentStepIdx && !isCancelled;
              const historyItem = historyTimestamps.get(step.key);

              return (
                <div
                  key={step.key}
                  className="relative z-10 flex flex-col items-center text-center max-w-[120px]"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                      isPassed
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100 dark:ring-emerald-950/60 shadow-sm'
                        : isCurrent
                        ? 'bg-white dark:bg-gray-900 border-2 border-emerald-500 text-emerald-600 ring-4 ring-emerald-200/70 dark:ring-emerald-900/50 shadow-md scale-110'
                        : 'bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-400'
                    }`}
                  >
                    {isPassed ? <Check size={16} /> : <StepIcon size={16} />}
                  </div>

                  <span
                    className={`mt-3 text-xs font-bold leading-tight block ${
                      isPassed || isCurrent
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {step.title}
                  </span>

                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    {step.subtitle}
                  </span>

                  {historyItem && (
                    <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400 mt-1 block">
                      {formatBengaliDateTime(historyItem.timestamp)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Stepper */}
        <div className="lg:hidden relative pl-6 space-y-6 before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700">
          {PRIMARY_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isPassed = idx < currentStepIdx;
            const isCurrent = idx === currentStepIdx && !isCancelled;
            const historyItem = historyTimestamps.get(step.key);

            return (
              <div key={step.key} className="relative flex items-start gap-4">
                <div
                  className={`absolute -left-6 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isPassed
                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-100 dark:ring-emerald-950 shadow-xs'
                      : isCurrent
                      ? 'bg-white dark:bg-gray-900 border-2 border-emerald-500 text-emerald-600 ring-2 ring-emerald-200 dark:ring-emerald-900 scale-105'
                      : 'bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-400'
                  }`}
                >
                  {isPassed ? <Check size={12} /> : <StepIcon size={12} />}
                </div>

                <div className="pl-3 min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      className={`text-xs font-bold ${
                        isPassed || isCurrent
                          ? 'text-gray-900 dark:text-white'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}
                    >
                      {step.title}
                    </p>
                    {isCurrent && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold">
                        চলমান
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-400">{step.subtitle}</p>
                  {historyItem && (
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5 font-medium">
                      {formatBengaliDateTime(historyItem.timestamp)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Courier & Tracking Details Box */}
      {(courierName || trackingNumber || estimatedDeliveryDate) && (
        <div className="rounded-2xl border border-sky-100 dark:border-sky-900/60 bg-linear-to-r from-sky-50/70 to-blue-50/50 dark:from-sky-950/30 dark:to-blue-950/20 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-sky-800 dark:text-sky-300 uppercase tracking-wider block">
                  কুরিয়ার ও কনসাইনমেন্ট তথ্য
                </span>
                <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mt-0.5">
                  {courierName || 'কুরিয়ার সার্ভিস'}
                </h4>
              </div>
            </div>

            {/* Tracking Number with Copy Button */}
            {trackingNumber && (
              <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-3.5 py-2 rounded-xl border border-sky-200 dark:border-sky-800 shadow-2xs">
                <div>
                  <span className="text-[10px] text-gray-400 block font-medium">ট্র্যাকিং নম্বর:</span>
                  <span className="font-mono font-bold text-xs sm:text-sm text-gray-900 dark:text-white tracking-wider">
                    {trackingNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyTracking}
                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-emerald-600 transition cursor-pointer"
                  title="ট্র্যাকিং কোড কপি করুন"
                >
                  <Copy size={14} className={copied ? 'text-emerald-600' : ''} />
                </button>
                {copied && (
                  <span className="text-[10px] font-bold text-emerald-600 animate-in fade-in">
                    কপি হয়েছে!
                  </span>
                )}
              </div>
            )}

            {/* Estimated Delivery Date */}
            {estimatedDeliveryDate && (
              <div className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                <Calendar size={14} className="text-sky-600 shrink-0" />
                <span>
                  <strong>সম্ভাব্য ডেলিভারি:</strong> {formatBengaliDate(estimatedDeliveryDate)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detailed Status History Audit Log */}
      {showAuditLog && statusHistory && statusHistory.length > 0 && (
        <div className="rounded-2xl border border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 p-5 shadow-2xs space-y-4">
          <button
            type="button"
            onClick={() => setAuditOpen(!auditOpen)}
            className="w-full flex items-center justify-between text-left font-bold text-xs sm:text-sm text-gray-900 dark:text-white cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-emerald-600" />
              <span>স্ট্যাটাস পরিবর্তন ইতিহাস ও অডিট লগ ({statusHistory.length})</span>
            </div>
            {auditOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {auditOpen && (
            <div className="divide-y divide-gray-100 dark:divide-gray-700/60 pt-2 space-y-3">
              {statusHistory
                .slice()
                .reverse()
                .map((log, i) => {
                  const logStatusKey = (log.status || '').toUpperCase();
                  const badgeInfo = ORDER_STATUS_DETAILS[logStatusKey] || ORDER_STATUS_DETAILS.PENDING;
                  const Icon = badgeInfo.icon;

                  return (
                    <div
                      key={i}
                      className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${badgeInfo.badgeClass}`}
                        >
                          <Icon size={12} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-gray-900 dark:text-gray-100">
                              {badgeInfo.label}
                            </span>
                            {log.updatedBy?.name && (
                              <span className="text-[11px] text-gray-400 flex items-center gap-1">
                                <User size={10} />
                                {log.updatedBy.name} ({log.updatedBy.role === 'admin' ? 'অ্যাডমিন' : log.updatedBy.role === 'seller' ? 'বিক্রেতা' : 'গ্রাহক'})
                              </span>
                            )}
                          </div>
                          {log.note && (
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                              {log.note}
                            </p>
                          )}
                          {log.courierName && (
                            <p className="text-[10px] text-sky-600 dark:text-sky-400 font-medium mt-0.5">
                              কুরিয়ার: {log.courierName} {log.trackingNumber ? `• ট্র্যাকিং: ${log.trackingNumber}` : ''}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="text-[11px] text-gray-400 whitespace-nowrap self-start sm:self-auto pl-9 sm:pl-0">
                        {formatBengaliDateTime(log.timestamp)}
                      </span>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
