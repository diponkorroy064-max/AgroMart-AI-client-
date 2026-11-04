'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Shield,
  Truck,
  Package,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Phone,
  MapPin,
  RotateCcw,
  User,
  ShoppingBag,
} from 'lucide-react';
import { IOrder, OrderStatus } from '@/types/Order';
import OrderStatusBadge, { ORDER_STATUS_DETAILS } from './OrderStatusBadge';
import OrderTrackingTimeline from './OrderTrackingTimeline';
import { Button } from '@/components/ui/Button';
import { updateOrderStatus } from '@/lib/api/order';
import { useAuth } from '@/contexts/AuthContext';

interface AdminOrderManagementModalProps {
  order: IOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const ALL_ADMIN_STATUSES: OrderStatus[] = [
  'PENDING',
  'CONFIRMED',
  'PROCESSING',
  'PACKED',
  'SHIPPED',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED',
  'DELIVERY_FAILED',
  'RETURN_REQUESTED',
  'RETURNED',
];

const COURIER_OPTIONS = [
  'Steadfast Courier (স্টেডফাস্ট)',
  'Pathao Courier (পাঠাও)',
  'RedX (রেডএক্স)',
  'Sundarban Courier (সুন্দরবন)',
  'SA Paribahan (এসএ পরিবহন)',
  'Paperfly (পেপারফ্লাই)',
  'eCourier (ই-কুরিয়ার)',
  'নিজস্ব পরিবহন (Own Delivery)',
  'অন্যান্য (Other)',
];

export default function AdminOrderManagementModal({
  order,
  isOpen,
  onClose,
  onSuccess,
}: AdminOrderManagementModalProps) {
  const { token } = useAuth();
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>('PENDING');
  const [courierName, setCourierName] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (order) {
      const current = (order.status || 'PENDING').toUpperCase() as OrderStatus;
      setSelectedStatus(current);
      setCourierName(order.courierName || '');
      setTrackingNumber(order.trackingNumber || '');
      if (order.estimatedDeliveryDate) {
        setEstimatedDeliveryDate(new Date(order.estimatedDeliveryDate).toISOString().split('T')[0]);
      } else {
        setEstimatedDeliveryDate('');
      }
      setNote('');
      setError(null);
    }
  }, [order]);

  if (!isOpen || !order) return null;

  const currentStatus = (order.status || 'PENDING').toUpperCase() as OrderStatus;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await updateOrderStatus(
        order._id,
        selectedStatus,
        {
          courierName,
          trackingNumber: trackingNumber.trim(),
          estimatedDeliveryDate: estimatedDeliveryDate || undefined,
          note: note.trim() || `অ্যাডমিন কর্তৃক স্ট্যাটাস হালনাগাদ: ${selectedStatus}`,
        },
        token || undefined
      );

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err?.message || 'অর্ডার আপডেট করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-4xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 flex items-center justify-center shrink-0">
              <Shield size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="font-extrabold text-base sm:text-lg text-gray-900 dark:text-white">
                  অ্যাডমিন অর্ডার নিরীক্ষা ও নিয়ন্ত্রণ
                </h3>
                <OrderStatusBadge status={currentStatus} size="sm" />
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                অর্ডার: {order.orderNumber || `#${order._id.slice(-6)}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="w-8 h-8 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center justify-center transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {error && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Admin Override Controls Box */}
          <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/80 dark:border-purple-900 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-purple-900 dark:text-purple-300 flex items-center gap-2">
              <Shield size={14} />
              <span>অ্যাডমিন স্ট্যাটাস ও শিপমেন্ট নিয়ন্ত্রণ</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  সার্বিক অর্ডার স্ট্যাটাস পরিবর্তন:
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                >
                  {ALL_ADMIN_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {ORDER_STATUS_DETAILS[st]?.label || st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  কুরিয়ার সার্ভিস:
                </label>
                <select
                  value={courierName}
                  onChange={(e) => setCourierName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">কুরিয়ার নির্বাচন করুন</option>
                  {COURIER_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  কুরিয়ার ট্র্যাকিং নম্বর:
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="যেমন: TRK-982341"
                  className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  সম্ভাব্য ডেলিভারি তারিখ:
                </label>
                <input
                  type="date"
                  value={estimatedDeliveryDate}
                  onChange={(e) => setEstimatedDeliveryDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                অ্যাডমিন নোট / অ্যাকশন লগ:
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="যেমন: কুরিয়ারে বিলম্বের কারণে গ্রাহকের সাথে সমন্বয় করা হয়েছে..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="flex justify-end pt-1">
              <Button
                type="submit"
                disabled={loading}
                className="text-xs px-5 py-2 bg-purple-700 hover:bg-purple-800 text-white font-medium rounded-xl cursor-pointer shadow-xs"
              >
                {loading ? 'সংরক্ষণ হচ্ছে...' : 'অ্যাডমিন স্ট্যাটাস কার্যকর করুন'}
              </Button>
            </div>
          </form>

          {/* Timeline and History */}
          <OrderTrackingTimeline
            currentStatus={order.status}
            statusHistory={order.statusHistory}
            courierName={order.courierName}
            trackingNumber={order.trackingNumber}
            estimatedDeliveryDate={order.estimatedDeliveryDate}
            cancellationReason={order.cancellationReason}
            returnReason={order.returnReason}
            orderNumber={order.orderNumber}
            showAuditLog={true}
          />

          {/* Items & Financials */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-xs space-y-3">
            <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
              <Package size={16} className="text-emerald-600" />
              <span>পণ্য ও লেনদেনের বিস্তারিত</span>
            </h4>

            <div className="divide-y divide-gray-100 dark:divide-gray-700 text-xs">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{item.name}</p>
                    <p className="text-[11px] text-gray-400">
                      পরিমাণ: {item.quantity} টি • একক মূল্য: ৳ {item.price}
                    </p>
                  </div>
                  <span className="font-black text-gray-900 dark:text-white">
                    ৳ {item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between font-black text-sm text-emerald-700 dark:text-emerald-400">
              <span>সর্বমোট মূল্য:</span>
              <span>৳ {order.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end bg-gray-50/50 dark:bg-gray-900/50">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="text-xs px-4 py-2 cursor-pointer"
          >
            বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}
