'use client';

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import withAuth from '@/hooks/withAuth';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import {
  ShoppingCart,
  Search,
  RefreshCw,
  MapPin,
  Calendar,
  Truck,
  AlertCircle,
  User,
  Shield,
  Eye,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getAdminOrders } from '@/lib/api/admin';
import { IOrder } from '@/types/Order';
import OrderStatusBadge from '@/components/orders/OrderStatusBadge';
import AdminOrderManagementModal from '@/components/orders/AdminOrderManagementModal';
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

interface AdminOrdersClientProps {
  initialOrders?: any[];
}

function AdminOrdersClient({ initialOrders = [] }: AdminOrdersClientProps) {
  const breadcrumb = [
    { label: 'ড্যাশবোর্ড', href: '/dashboard/admin' },
    { label: 'সকল অর্ডার ট্র্যাকিং ও ব্যবস্থাপনা' },
  ];

  const [orders, setOrders] = useState<IOrder[]>(initialOrders);
  const [loading, setLoading] = useState(initialOrders.length === 0);
  const [activeStatus, setActiveStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [selectedOrderForAdmin, setSelectedOrderForAdmin] = useState<IOrder | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<IOrder | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getAdminOrders(activeStatus === 'all' ? undefined : activeStatus, search);
      const orderList = Array.isArray(res) ? res : res.orders || [];
      setOrders(orderList);
    } catch (err: any) {
      console.error('Failed to load orders:', err);
      setError(err?.message || 'অর্ডার তালিকা লোড করতে ব্যর্থ হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [activeStatus, search]);

  useEffect(() => {
    if (initialOrders.length === 0 || activeStatus !== 'all' || search !== '') {
      loadOrders();
    }
  }, [loadOrders, activeStatus, search, initialOrders.length]);

  // Real-time statistics across all loaded orders
  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((o) => (o.status || '').toUpperCase() === 'PENDING').length;
    const inTransit = orders.filter((o) => {
      const s = (o.status || '').toUpperCase();
      return ['CONFIRMED', 'PROCESSING', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY'].includes(s);
    }).length;
    const delivered = orders.filter((o) => (o.status || '').toUpperCase() === 'DELIVERED').length;
    const issues = orders.filter((o) => {
      const s = (o.status || '').toUpperCase();
      return ['CANCELLED', 'DELIVERY_FAILED', 'RETURN_REQUESTED', 'RETURNED'].includes(s);
    }).length;
    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    return { total, pending, inTransit, delivered, issues, totalRevenue };
  }, [orders]);

  const handleOpenAdminModal = (order: IOrder) => {
    setSelectedOrderForAdmin(order);
    setIsAdminModalOpen(true);
  };

  const handleOpenDetails = (order: IOrder) => {
    setSelectedOrderForDetails(order);
    setIsDetailsModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <DashboardHeader title="সার্বিক প্ল্যাটফর্ম অর্ডার ট্র্যাকিং ও অডিট" breadcrumb={breadcrumb} />
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            সমগ্র দেশের কৃষকদের দেওয়া সার্বিক অর্ডারের লাইভ ট্র্যাকিং, ডেলিভারি সমাধান ও অ্যাডমিন নিয়ন্ত্রণ।
          </p>
        </div>

        <Button
          onClick={loadOrders}
          variant="secondary"
          disabled={loading}
          className="flex items-center gap-2 text-xs sm:text-sm px-3.5 py-2 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin text-emerald-600' : ''} />
          <span>রিফ্রেশ</span>
        </Button>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-gray-400 font-medium block">মোট অর্ডার</span>
          <span className="text-xl font-black text-gray-900 dark:text-white mt-1 block">
            {stats.total} টি
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-amber-600 dark:text-amber-400 font-medium block">নতুন অপেক্ষমান</span>
          <span className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1 block">
            {stats.pending} টি
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium block">চলমান ডেলিভারি</span>
          <span className="text-xl font-black text-blue-600 dark:text-blue-400 mt-1 block">
            {stats.inTransit} টি
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium block">ডেলিভারি সম্পন্ন</span>
          <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">
            {stats.delivered} টি
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-xs text-rose-600 dark:text-rose-400 font-medium block">বাতিল / রিটার্ন / ব্যর্থ</span>
          <span className="text-xl font-black text-rose-600 dark:text-rose-400 mt-1 block">
            {stats.issues} টি
          </span>
        </div>
      </div>

      {/* Error notification */}
      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800 rounded-xl text-sm flex items-center gap-2">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status filters */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: 'সকল অর্ডার' },
            { id: 'PENDING', label: 'অপেক্ষমান' },
            { id: 'CONFIRMED', label: 'নিশ্চিতকৃত' },
            { id: 'PROCESSING', label: 'প্রস্তুতকরণ' },
            { id: 'SHIPPED', label: 'কুরিয়ারে' },
            { id: 'OUT_FOR_DELIVERY', label: 'ডেলিভারির পথে' },
            { id: 'DELIVERED', label: 'সম্পন্ন' },
            { id: 'RETURN_REQUESTED', label: 'রিটার্ন অনুরোধ' },
            { id: 'CANCELLED', label: 'বাতিল' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveStatus(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                activeStatus === tab.id
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Live Search */}
        <div className="relative w-full md:w-80">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="অর্ডার আইডি, ক্রেতা, কুরিয়ার বা ট্র্যাকিং..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-emerald-500 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 text-sm">
            <RefreshCw size={24} className="animate-spin mx-auto text-emerald-500 mb-2" />
            <p>অর্ডার তালিকা লোড হচ্ছে...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-xs text-gray-400 space-y-2">
            <ShoppingCart size={28} className="mx-auto text-gray-300" />
            <p className="font-semibold text-gray-700 dark:text-gray-300">কোনো অর্ডার পাওয়া যায়নি</p>
            <p className="text-gray-400">ফিল্টার বা সার্চ পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-gray-50/80 dark:bg-gray-900/40 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-5 py-3.5">অর্ডার আইডি</th>
                  <th className="px-5 py-3.5">ক্রেতা ও জেলা</th>
                  <th className="px-5 py-3.5">অর্ডারকৃত পণ্য</th>
                  <th className="px-5 py-3.5">কুরিয়ার ও ট্র্যাকিং</th>
                  <th className="px-5 py-3.5">মোট মূল্য</th>
                  <th className="px-5 py-3.5">স্ট্যাটাস</th>
                  <th className="px-5 py-3.5 text-right">পদক্ষেপ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                {orders.map((order) => {
                  const customerName = order.customerName || order.shippingAddress?.name || 'সম্মানিত কৃষক';
                  const district = order.shippingAddress?.district || order.shippingAddress?.city || 'বাংলাদেশ';
                  const phone = order.customerPhone || order.shippingAddress?.phone || '';
                  const firstItem = order.items?.[0]?.name || 'কৃষি পণ্য';
                  const extraCount = (order.items?.length || 1) - 1;
                  const courier = order.courierName || order.shipments?.[0]?.courierName;
                  const tracking = order.trackingNumber || order.shipments?.[0]?.trackingNumber;

                  return (
                    <tr
                      key={String(order._id)}
                      className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-bold text-xs text-gray-900 dark:text-white">
                        <span>{order.orderNumber || `#${String(order._id).slice(-6).toUpperCase()}`}</span>
                        <span className="block text-[11px] text-gray-400 font-normal mt-0.5">
                          {formatBengaliDate(order.createdAt)}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <User size={13} className="text-gray-400 shrink-0" />
                          <span className="font-semibold text-xs text-gray-900 dark:text-white">
                            {customerName}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                          <MapPin size={11} className="text-gray-400 shrink-0" />
                          <span>{district}</span>
                          {phone && <span>• {phone}</span>}
                        </p>
                      </td>

                      <td className="px-5 py-3.5 text-xs">
                        <p className="font-medium text-gray-800 dark:text-gray-200 line-clamp-1">
                          {firstItem}
                        </p>
                        {extraCount > 0 && (
                          <span className="text-[10px] text-gray-400">
                            + আরও {extraCount} টি পণ্য
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-xs">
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
                          <span className="text-gray-400 text-[11px]">কুরিয়ার নেই</span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 font-bold text-xs text-emerald-700 dark:text-emerald-400">
                        ৳ {formatBengaliNumber(order.totalAmount)}
                        <span className="block text-[10px] text-gray-400 font-normal">
                          {order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : 'ক্যাশ'}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <OrderStatusBadge status={order.status} size="sm" />
                      </td>

                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            onClick={() => handleOpenAdminModal(order)}
                            className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-xs font-semibold transition cursor-pointer shadow-2xs flex items-center gap-1.5"
                          >
                            <Shield size={12} />
                            <span>নিয়ন্ত্রণ</span>
                          </Button>

                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => handleOpenDetails(order)}
                            className="px-2.5 py-1.5 text-xs cursor-pointer"
                            title="সম্পূর্ণ বিবরণ দেখুন"
                          >
                            <Eye size={13} />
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

      {/* Admin Order Management & Override Modal */}
      <AdminOrderManagementModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        order={selectedOrderForAdmin}
        onSuccess={() => {
          loadOrders();
        }}
      />

      {/* General Order Inspection Modal */}
      <OrderDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        order={selectedOrderForDetails}
        onOrderUpdated={loadOrders}
        canCancel={false}
        canReturn={false}
      />
    </div>
  );
}

export default withAuth(AdminOrdersClient, ['admin']);
