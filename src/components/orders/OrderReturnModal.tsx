'use client';

import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface OrderReturnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string, shipmentId?: string) => Promise<void>;
  orderNumber?: string;
  shipmentId?: string;
}

export default function OrderReturnModal({
  isOpen,
  onClose,
  onConfirm,
  orderNumber,
  shipmentId,
}: OrderReturnModalProps) {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('অনুগ্রহ করে পণ্য ফেরতের কারণ লিখুন');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onConfirm(reason.trim(), shipmentId);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'রিটার্ন অনুরোধ করতে ব্যর্থ হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden my-auto">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <RotateCcw size={18} />
            <h3 className="font-bold text-base text-gray-900 dark:text-white">
              পণ্য ফেরতের (Return) অনুরোধ
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-gray-600 dark:text-gray-300">
            অর্ডার <strong>#{orderNumber}</strong> এর পণ্য ফেরত দিতে কারণ উল্লেখ করুন।
            আপনার অনুরোধটি বিক্রেতা ও অ্যাডমিন কর্তৃক যাচাই করে ব্যবস্থা নেওয়া হবে।
          </p>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              ফেরতের সুনির্দিষ্ট কারণ:*
            </label>
            <textarea
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="যেমন: পণ্যের গুণমান ঠিক ছিল না, ভুল পণ্য বা প্যাকেজ ক্ষতিগ্রস্ত..."
              rows={3}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {error && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2">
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
              disabled={loading}
              className="text-xs px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg cursor-pointer"
            >
              {loading ? 'প্রেরণ হচ্ছে...' : 'রিটার্ন অনুরোধ পাঠান'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
