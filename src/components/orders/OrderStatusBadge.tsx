'use client';

import React from 'react';
import {
  Clock,
  CheckCircle2,
  Package,
  Truck,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Check,
  Send,
  Cog,
  ArrowLeftRight,
} from 'lucide-react';
import { OrderStatus } from '@/types/Order';

export const ORDER_STATUS_DETAILS: Record<
  string,
  {
    label: string;
    sublabel: string;
    badgeClass: string;
    icon: React.ElementType;
    stepIndex: number;
    color: string;
  }
> = {
  PENDING: {
    label: 'অপেক্ষমান (Pending)',
    sublabel: 'অর্ডার গৃহীত হয়েছে',
    badgeClass:
      'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    icon: Clock,
    stepIndex: 1,
    color: '#f59e0b',
  },
  CONFIRMED: {
    label: 'নিশ্চিতকৃত (Confirmed)',
    sublabel: 'অর্ডার নিশ্চিত করা হয়েছে',
    badgeClass:
      'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    icon: Check,
    stepIndex: 2,
    color: '#3b82f6',
  },
  PROCESSING: {
    label: 'প্রস্তুতি চলছে (Processing)',
    sublabel: 'পণ্য প্রস্তুত করা হচ্ছে',
    badgeClass:
      'bg-purple-50 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    icon: Cog,
    stepIndex: 3,
    color: '#a855f7',
  },
  PACKED: {
    label: 'প্যাকেট সম্পন্ন (Packed)',
    sublabel: 'শিপমেন্টের জন্য প্রস্তুত',
    badgeClass:
      'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    icon: Package,
    stepIndex: 4,
    color: '#6366f1',
  },
  SHIPPED: {
    label: 'কুরিয়ারে হস্তান্তর (Shipped)',
    sublabel: 'শিপমেন্ট ইন ট্রানজিট',
    badgeClass:
      'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    icon: Truck,
    stepIndex: 5,
    color: '#0284c7',
  },
  OUT_FOR_DELIVERY: {
    label: 'ডেলিভারির পথে (Out for Delivery)',
    sublabel: 'আজই পৌঁছাতে পারে',
    badgeClass:
      'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    icon: Send,
    stepIndex: 6,
    color: '#06b6d4',
  },
  DELIVERED: {
    label: 'ডেলিভারি সম্পন্ন (Delivered)',
    sublabel: 'সফলভাবে পণ্য পৌঁছে দেওয়া হয়েছে',
    badgeClass:
      'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    icon: CheckCircle2,
    stepIndex: 7,
    color: '#10b981',
  },
  CANCELLED: {
    label: 'বাতিলকৃত (Cancelled)',
    sublabel: 'অর্ডার বাতিল ও স্টক পুনরুদ্ধার',
    badgeClass:
      'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    icon: XCircle,
    stepIndex: -1,
    color: '#f43f5e',
  },
  DELIVERY_FAILED: {
    label: 'ডেলিভারি ব্যর্থ (Delivery Failed)',
    sublabel: 'পুনরায় চেষ্টা করা হবে',
    badgeClass:
      'bg-orange-50 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 border-orange-200 dark:border-orange-800',
    icon: AlertTriangle,
    stepIndex: -2,
    color: '#ea580c',
  },
  RETURN_REQUESTED: {
    label: 'রিটার্ন অনুরোধ (Return Requested)',
    sublabel: 'রিটার্ন আবেদন যাচাইাধীন',
    badgeClass:
      'bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border-amber-300 dark:border-amber-700',
    icon: RotateCcw,
    stepIndex: -3,
    color: '#d97706',
  },
  RETURNED: {
    label: 'পণ্য ফেরত সম্পন্ন (Returned)',
    sublabel: 'পণ্য ফেরত এসেছে ও স্টক রিস্টোর',
    badgeClass:
      'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700',
    icon: ArrowLeftRight,
    stepIndex: -4,
    color: '#64748b',
  },
};

interface OrderStatusBadgeProps {
  status: OrderStatus | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export default function OrderStatusBadge({
  status,
  size = 'md',
  showIcon = true,
  className = '',
}: OrderStatusBadgeProps) {
  const normalizedKey = (status || 'PENDING').toUpperCase();
  const info = ORDER_STATUS_DETAILS[normalizedKey] || ORDER_STATUS_DETAILS.PENDING;
  const IconComponent = info.icon;

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-semibold',
  };

  const iconSizes = {
    sm: 11,
    md: 13,
    lg: 15,
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border shadow-2xs whitespace-nowrap ${info.badgeClass} ${sizeClasses[size]} ${className}`}
    >
      {showIcon && <IconComponent size={iconSizes[size]} className="shrink-0" />}
      <span>{info.label}</span>
    </span>
  );
}
