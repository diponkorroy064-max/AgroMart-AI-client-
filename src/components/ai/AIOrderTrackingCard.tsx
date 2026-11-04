'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, ArrowRight, Package, Clock, ShieldCheck } from 'lucide-react';
import { AIOrderInfo } from '@/types/ai';

interface AIOrderTrackingCardProps {
  orderInfo: AIOrderInfo;
}

export default function AIOrderTrackingCard({ orderInfo }: AIOrderTrackingCardProps) {
  const {
    orderNumber,
    statusLabel,
    totalAmount,
    itemsCount,
    createdAt,
    courierName,
    trackingNumber,
    orderId,
  } = orderInfo;

  return (
    <div className="my-3 p-4 rounded-2xl bg-white dark:bg-gray-800 border border-emerald-300/80 dark:border-emerald-700/80 shadow-xs space-y-3">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 dark:border-gray-700/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              অর্ডার ট্র্যাকিং আপডেট
            </span>
            <h4 className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">
              {orderNumber}
            </h4>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          {statusLabel}
        </span>
      </div>

      {/* Meta Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-0.5">
          <span className="text-[10px] text-gray-400 block font-medium">অর্ডারের তারিখ:</span>
          <span className="font-bold text-gray-800 dark:text-gray-200">{createdAt}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-0.5">
          <span className="text-[10px] text-gray-400 block font-medium">সর্বমোট প্রদেয়:</span>
          <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
            ৳ {totalAmount.toLocaleString('bn-BD')}
          </span>
        </div>
      </div>

      {courierName && (
        <div className="p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30 text-xs flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-300 font-medium">কুরিয়ার: {courierName}</span>
          {trackingNumber && (
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">
              ট্র্যাকিং: {trackingNumber}
            </span>
          )}
        </div>
      )}

      {/* Action to Full Tracking Page */}
      <div className="pt-1 flex items-center justify-between">
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>ক্যাশ অন ডেলিভারি সুরক্ষা</span>
        </span>

        <Link
          href={`/dashboard/farmer/orders/${orderId}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-2xs"
        >
          <span>লাইভ ট্র্যাকিং পেজ</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
