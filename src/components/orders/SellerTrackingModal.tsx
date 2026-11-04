'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Truck,
  Package,
  Calendar,
  FileText,
  AlertCircle,
  CheckCircle2,
  Phone,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { IOrder, OrderStatus } from '@/types/Order';
import OrderStatusBadge, { ORDER_STATUS_DETAILS } from './OrderStatusBadge';
import { Button } from '@/components/ui/Button';
import { updateOrderStatus } from '@/lib/api/order';
import { useAuth } from '@/contexts/AuthContext';

interface SellerTrackingModalProps {
  order: IOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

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

export const SELLER_ALLOWED_TRANSITIONS: Record<string, OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['PACKED', 'CANCELLED'],
  PACKED: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['OUT_FOR_DELIVERY', 'DELIVERY_FAILED'],
  OUT_FOR_DELIVERY: ['DELIVERED', 'DELIVERY_FAILED'],
  DELIVERY_FAILED: ['OUT_FOR_DELIVERY', 'CANCELLED', 'RETURNED'],
  RETURN_REQUESTED: ['RETURNED', 'DELIVERED'],
  DELIVERED: ['RETURN_REQUESTED'],
  CANCELLED: [],
  RETURNED: [],
};

export default function SellerTrackingModal({
  order,
  isOpen,
  onClose,
  onSuccess,
}: SellerTrackingModalProps) {
  const { token } = useAuth();
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>('CONFIRMED');
  const [courierName, setCourierName] = useState('');
  const [customCourier, setCustomCourier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (order) {
      const current = (order.status || 'PENDING').toUpperCase() as OrderStatus;
      const allowed = SELLER_ALLOWED_TRANSITIONS[current] || [];
      setSelectedStatus(allowed[0] || current);

      const existingCourier = order.sellerShipment?.courierName || order.courierName || '';
      if (COURIER_OPTIONS.includes(existingCourier)) {
        setCourierName(existingCourier);
      } else if (existingCourier) {
        setCourierName('অন্যান্য (Other)');
        setCustomCourier(existingCourier);
      } else {
        setCourierName('');
      }

      setTrackingNumber(order.sellerShipment?.trackingNumber || order.trackingNumber || '');
      const estDate = order.sellerShipment?.estimatedDeliveryDate || order.estimatedDeliveryDate;
      if (estDate) {
        setEstimatedDeliveryDate(new Date(estDate).toISOString().split('T')[0]);
      } else {
        setEstimatedDeliveryDate('');
      }
      setNote('');
      setError(null);
    }
  }, [order]);

  if (!isOpen || !order) return null;

  const currentStatus = (order.status || 'PENDING').toUpperCase() as OrderStatus;
  const allowedNext = SELLER_ALLOWED_TRANSITIONS[currentStatus] || [];
  const shipmentId = order.sellerShipment?.shipmentId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const resolvedCourier =
        courierName === 'অন্যান্য (Other)' ? customCourier.trim() : courierName;

      await updateOrderStatus(
        order._id,
        selectedStatus,
        {
          shipmentId,
          courierName: resolvedCourier,
          trackingNumber: trackingNumber.trim(),
          estimatedDeliveryDate: estimatedDeliveryDate || undefined,
          note: note.trim() || undefined,
        },
        token || undefined
      );

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err?.message || 'স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে');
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
      <div className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-lg shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Truck size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 dark:text-white">
                শিপমেন্ট ও ট্র্যাকিং পরিচালনা
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                অর্ডার: {order.orderNumber || `#${order._id.slice(-6)}`}
                {shipmentId ? ` • শিপমেন্ট: ${shipmentId}` : ''}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4.5 flex-1">
          {error && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Current Status Box */}
          <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs">
            <span className="text-gray-500 font-medium">বর্তমান স্ট্যাটাস:</span>
            <OrderStatusBadge status={currentStatus} size="sm" />
          </div>

          {/* Return Request Banner if active */}
          {currentStatus === 'RETURN_REQUESTED' && (
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-xs space-y-1">
              <span className="font-bold text-amber-900 dark:text-amber-200 block">
                গ্রাহক পণ্য ফেরতের অনুরোধ জানিয়েছেন:
              </span>
              <p className="text-amber-800 dark:text-amber-300">
                {order.returnReason || 'কারণ উল্লেখ করা হয়নি'}
              </p>
              <p className="text-[11px] text-amber-700 dark:text-amber-400 pt-1">
                অনুরোধ গ্রহণ করলে স্ট্যাটাস <strong>RETURNED</strong> নির্বাচন করুন (স্টক স্বয়ংক্রিয়ভাবে ফিরে আসবে)।
              </p>
            </div>
          )}

          {/* Next Allowed Status Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
              পরবর্তী স্ট্যাটাস নির্বাচন করুন:*
            </label>
            {allowedNext.length === 0 ? (
              <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs text-gray-500">
                এই অর্ডারের জন্য আর কোনো পরবর্তী স্ট্যাটাস পরিবর্তন প্রযোজ্য নয়।
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {allowedNext.map((st) => {
                  const details = ORDER_STATUS_DETAILS[st] || ORDER_STATUS_DETAILS.PENDING;
                  const Icon = details.icon;
                  const isSelected = selectedStatus === st;

                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStatus(st)}
                      className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition cursor-pointer ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                        }`}
                      >
                        <Icon size={12} />
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-xs text-gray-900 dark:text-white block">
                          {details.label}
                        </span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          {details.sublabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Courier Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
              কুরিয়ার সার্ভিস:
            </label>
            <select
              value={courierName}
              onChange={(e) => setCourierName(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="">কুরিয়ার নির্বাচন করুন (ঐচ্ছিক)</option>
              {COURIER_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {courierName === 'অন্যান্য (Other)' && (
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                কুরিয়ারের নাম লিখুন:
              </label>
              <input
                type="text"
                value={customCourier}
                onChange={(e) => setCustomCourier(e.target.value)}
                placeholder="যেমন: এজেআর পার্সেল সার্ভিস"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          )}

          {/* Tracking Number & Delivery Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                কুরিয়ার ট্র্যাকিং কোড:
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="যেমন: SF-98234190"
                className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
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
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Note Input */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
              মন্তব্য / শিপমেন্ট নোট (ঐচ্ছিক):
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="যেমন: প্যাকেজিং সম্পন্ন করে সুন্দরবন কুরিয়ারে বুকিং দেওয়া হয়েছে..."
              rows={2}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {/* Bottom Controls */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
              className="text-xs px-4 py-2 cursor-pointer"
            >
              বাতিল
            </Button>
            <Button
              type="submit"
              disabled={loading || allowedNext.length === 0}
              className="text-xs px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg cursor-pointer"
            >
              {loading ? 'আপডেট হচ্ছে...' : 'স্ট্যাটাস ও শিপমেন্ট সংরক্ষণ'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
