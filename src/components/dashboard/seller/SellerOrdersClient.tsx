'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import {
  ShoppingCart,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
  Package,
  RefreshCw,
  MapPin,
  Phone,
  AlertCircle,
  X,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IOrder } from '@/types/Order';
import { getSellerOrders } from '@/lib/api/order';
import OrderStatusBadge from '@/components/orders/OrderStatusBadge';
import SellerTrackingModal from '@/components/orders/SellerTrackingModal';
import OrderDetailsModal from '@/components/orders/OrderDetailsModal';

const formatBengaliDate = (dateInput?: string | Date) => {
  if (!dateInput) return 'তারিখ অনুপলব্ধ';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return d.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return String(dateInput);
  }
};

const formatBengaliNumber = (num: number) => {
  return Number(num || 0).toLocaleString('bn-BD');
};

interface SellerOrdersClientProps {
  initialOrders: IOrder[];
}

export default function SellerOrdersClient({ initialOrders }: SellerOrdersClientProps) {
  const { token } = useAuth();

  const [orders, setOrders] = useState<IOrder[]>(initialOrders);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<IOrder | null>(null);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);

  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<IOrder | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const loadOrders = useCallback(async (isSilent = false) => {
    try {
      if (!isSilent) setLoading(true);
      const data = await getSellerOrders(token || undefined);
      setOrders(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.error('Failed to load seller orders:', err);
      showNotification('error', err?.message || 'অর্ডার তালিকা লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    if (token && initialOrders.length === 0) {
      loadOrders(true);
    }
  }, [token, initialOrders.length, loadOrders]);

  const handleManualRefresh = () => {
    setRefreshing(true);
    loadOrders(true);
  };

  const handleOpenTracking = (order: IOrder) => {
    setSelectedOrderForTracking(order);
    setIsTrackingModalOpen(true);
  };

  const handleOpenDetails = (order: IOrder) => {
    setSelectedOrderForDetails(order);
    setIsDetailsModalOpen(true);
  };

  const filteredOrders = orders.filter((order) => {
    const norm = (order.status || 'PENDING').toUpperCase();

    if (activeTab === 'pending' && norm !== 'PENDING') return false;
    if (activeTab === 'confirmed' && norm !== 'CONFIRMED') return false;
    if (activeTab === 'processing' && norm !== 'PROCESSING' && norm !== 'PACKED') return false;
    if (activeTab === 'shipped' && norm !== 'SHIPPED' && norm !== 'OUT_FOR_DELIVERY') return false;
    if (activeTab === 'delivered' && norm !== 'DELIVERED') return false;
    if (activeTab === 'issues' && !['CANCELLED', 'DELIVERY_FAILED', 'RETURN_REQUESTED', 'RETURNED'].includes(norm))
      return false;

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const orderNum = (order.orderNumber || '').toLowerCase();
      const customerName = (order.customerName || order.shippingAddress?.name || '').toLowerCase();
      const phone = (order.customerPhone || order.shippingAddress?.phone || '').toLowerCase();
      const district = (order.shippingAddress?.district || '').toLowerCase();
      const tracking = (order.trackingNumber || order.sellerShipment?.trackingNumber || '').toLowerCase();
      const courier = (order.courierName || order.sellerShipment?.courierName || '').toLowerCase();

      return (
        orderNum.includes(q) ||
        customerName.includes(q) ||
        phone.includes(q) ||
        district.includes(q) ||
        tracking.includes(q) ||
        courier.includes(q)
      );
    }
    return true;
  });

  const counts = {
    total: orders.length,
    pending: orders.filter((o) => (o.status || '').toUpperCase() === 'PENDING').length,
    confirmed: orders.filter((o) => (o.status || '').toUpperCase() === 'CONFIRMED').length,
    processing: orders.filter((o) => {
      const s = (o.status || '').toUpperCase();
      return s === 'PROCESSING' || s === 'PACKED';
    }).length,
    shipped: orders.filter((o) => {
      const s = (o.status || '').toUpperCase();
      return s === 'SHIPPED' || s === 'OUT_FOR_DELIVERY';
    }).length,
    delivered: orders.filter((o) => (o.status || '').toUpperCase() === 'DELIVERED').length,
    issues: orders.filter((o) => {
      const s = (o.status || '').toUpperCase();
      return ['CANCELLED', 'DELIVERY_FAILED', 'RETURN_REQUESTED', 'RETURNED'].includes(s);
    }).length,
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            কৃষকদের অর্ডার প্রস্তুত করুন, কুরিয়ার ও ট্র্যাকিং তথ্য যুক্ত করুন এবং লাইভ ডেলিভারি পরিচালনা করুন।
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button
            onClick={handleManualRefresh}
            variant="secondary"
            disabled={loading || refreshing}
            className="flex items-center gap-2 text-xs sm:text-sm px-3.5 py-2 cursor-pointer shadow-2xs"
            title="রিফ্রেশ করুন"
          >
            <RefreshCw size={14} className={refreshing || loading ? 'animate-spin text-emerald-600' : ''} />
            <span>{refreshing ? 'আপডেট হচ্ছে...' : 'রিফ্রেশ'}</span>
          </Button>

          <Link href="/dashboard/seller/products">
            <Button className="flex items-center gap-2 text-xs sm:text-sm px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm cursor-pointer transition">
              <Plus size={15} />
              <span>নতুন পণ্য যোগ করুন</span>
            </Button>
          </Link>
        </div>
      </div>

      {notification && (
        <div
          className={`flex items-center justify-between p-3.5 rounded-xl text-sm font-medium transition-all ${
            notification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {notification.type === 'success' ? (
              <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle size={18} className="text-rose-600 dark:text-rose-400 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">মোট প্রাপ্ত অর্ডার</span>
            <ShoppingCart size={18} className="text-gray-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {loading ? '...' : counts.total}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">নতুন অপেক্ষমান</span>
            <Clock size={18} className="text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400">
            {loading ? '...' : counts.pending}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">শিপমেন্ট ও ইন ট্রানজিট</span>
            <Truck size={18} className="text-blue-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-blue-600 dark:text-blue-400">
            {loading ? '...' : counts.processing + counts.shipped}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">ডেলিভারি সম্পন্ন</span>
            <CheckCircle2 size={18} className="text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {loading ? '...' : counts.delivered}
          </p>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: `সকল (${counts.total})` },
            { id: 'pending', label: `নতুন (${counts.pending})` },
            { id: 'confirmed', label: `নিশ্চিত (${counts.confirmed})` },
            { id: 'processing', label: `প্যাকেজিং (${counts.processing})` },
            { id: 'shipped', label: `কুরিয়ারে (${counts.shipped})` },
            { id: 'delivered', label: `সম্পন্ন (${counts.delivered})` },
            { id: 'issues', label: `বাতিল/ফেরত (${counts.issues})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-60 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="অর্ডার নং, ক্রেতা, কুরিয়ার বা ট্র্যাকিং..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-400 text-sm">
            <RefreshCw size={24} className="animate-spin mx-auto text-emerald-500 mb-2" />
            <p>অর্ডার তথ্য লোড হচ্ছে...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-16 text-center px-4 space-y-2">
            <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 flex items-center justify-center mx-auto">
              <ShoppingCart size={22} />
            </div>
            <p className="font-medium text-gray-700 dark:text-gray-300 text-sm">কোনো অর্ডার পাওয়া যায়নি</p>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              {searchTerm || activeTab !== 'all'
                ? 'বর্তমান ফিল্টারের সাথে মিলছে এমন কোনো অর্ডার নেই।'
                : 'আপনার দোকানে এখনো কোনো অর্ডার আসেনি। কৃষকদের অর্ডারের জন্য অপেক্ষা করুন।'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-gray-50/80 dark:bg-gray-900/40 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-4 py-3.5">অর্ডার আইডি</th>
                  <th className="px-4 py-3.5">ক্রেতা (কৃষক)</th>
                  <th className="px-4 py-3.5">গন্তব্য ও ঠিকানা</th>
                  <th className="px-4 py-3.5">আইটেম তালিকা</th>
                  <th className="px-4 py-3.5">কুরিয়ার ও ট্র্যাকিং</th>
                  <th className="px-4 py-3.5">স্ট্যাটাস</th>
                  <th className="px-4 py-3.5 text-right">পদক্ষেপ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                {filteredOrders.map((order) => {
                  const customerName = order.customerName || order.shippingAddress?.name || 'সম্মানিত কৃষক';
                  const customerPhone = order.customerPhone || order.shippingAddress?.phone || '';
                  const district = order.shippingAddress?.district || order.shippingAddress?.city || 'বাংলাদেশ';
                  const address = order.shippingAddress?.address || '';
                  const courier = order.sellerShipment?.courierName || order.courierName;
                  const tracking = order.sellerShipment?.trackingNumber || order.trackingNumber;

                  return (
                    <tr
                      key={String(order._id)}
                      className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <span className="font-bold text-xs text-gray-900 dark:text-white">
                          {order.orderNumber || `#${String(order._id).slice(-6).toUpperCase()}`}
                        </span>
                        <span className="block text-[11px] text-gray-400 mt-0.5">
                          {formatBengaliDate(order.createdAt)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-xs text-gray-900 dark:text-white">
                          {customerName}
                        </p>
                        {customerPhone && (
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                            <Phone size={11} className="text-gray-400 shrink-0" />
                            <span>{customerPhone}</span>
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-medium text-gray-800 dark:text-gray-200 flex items-center gap-1">
                          <MapPin size={12} className="text-emerald-600 shrink-0" />
                          <span>{district}</span>
                        </p>
                        {address && (
                          <p className="text-[11px] text-gray-400 truncate max-w-40 mt-0.5" title={address}>
                            {address}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-xs">
                        <div className="space-y-1">
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                              <span className="text-gray-800 dark:text-gray-200 line-clamp-1">
                                {item.name} × {item.quantity} টি
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-xs">
                        {courier ? (
                          <div>
                            <span className="font-semibold text-gray-800 dark:text-gray-200 block">
                              {courier}
                            </span>
                            {tracking && (
                              <span className="font-mono text-[10px] text-sky-600 dark:text-sky-400 block mt-0.5">
                                #{tracking}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 text-[11px]">কুরিয়ার নির্ধারিত হয়নি</span>
                        )}
                      </td>

                      <td className="px-4 py-3.5">
                        <OrderStatusBadge status={order.status} size="sm" />
                      </td>

                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            onClick={() => handleOpenTracking(order)}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition cursor-pointer shadow-2xs flex items-center gap-1.5"
                          >
                            <Truck size={13} />
                            <span>শিপমেন্ট পরিচালনা</span>
                          </Button>

                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => handleOpenDetails(order)}
                            className="px-2.5 py-1.5 text-xs cursor-pointer"
                            title="বিস্তারিত দেখুন"
                          >
                            <ExternalLink size={13} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Seller Tracking & Status Update Modal */}
      <SellerTrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
        order={selectedOrderForTracking}
        onSuccess={() => {
          showNotification('success', 'শিপমেন্ট ও অর্ডার স্ট্যাটাস সফলভাবে আপডেট করা হয়েছে');
          loadOrders(true);
        }}
      />

      {/* Full Order Inspection Modal */}
      <OrderDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        order={selectedOrderForDetails}
        onOrderUpdated={() => loadOrders(true)}
        canCancel={false}
        canReturn={false}
      />
    </div>
  );
}
