'use client';

import React, { useEffect, useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import DashboardCard from '@/components/dashboard/DashboardCard';
import EmptyState from '@/components/dashboard/EmptyState';
import {
  ShoppingBag,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  Search,
  RotateCcw,
  XCircle,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { getMyOrders } from '@/lib/api/order';
import { getFileUrl } from '@/lib/api/auth';
import { IOrder } from '@/types/Order';
import OrderStatusBadge from '@/components/orders/OrderStatusBadge';
import OrderDetailsModal from '@/components/orders/OrderDetailsModal';

function OrderItemThumbnail({ image, name }: { image?: string; name: string }) {
  const [hasError, setHasError] = useState(false);
  const src = image && !hasError ? getFileUrl(image) : '';

  return (
    <div className="w-11 h-11 rounded-xl overflow-hidden border border-gray-200/80 dark:border-gray-700 bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center shrink-0 text-emerald-700 dark:text-emerald-400">
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <Package className="w-4 h-4" />
      )}
    </div>
  );
}

interface FarmerOrdersClientProps {
  initialOrders: IOrder[];
}

export default function FarmerOrdersClient({ initialOrders }: FarmerOrdersClientProps) {
  const { token } = useAuth();
  const [orders, setOrders] = useState<IOrder[]>(initialOrders);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchOrders = useCallback(async () => {
    if (!token) return;
    try {
      const data = await getMyOrders(token);
      if (Array.isArray(data)) {
        setOrders(data);
        // If modal is open, refresh selected order
        if (selectedOrder) {
          const updated = data.find((o) => o._id === selectedOrder._id);
          if (updated) setSelectedOrder(updated);
        }
      }
    } catch (err) {
      console.warn('Failed to refresh orders:', err);
    }
  }, [token, selectedOrder]);

  // Client-side fallback sync
  useEffect(() => {
    if (token && initialOrders.length === 0) {
      fetchOrders();
    }
  }, [token, initialOrders.length, fetchOrders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const norm = (order.status || 'PENDING').toUpperCase();

      let matchesStatus = true;
      if (statusFilter === 'all') matchesStatus = true;
      else if (statusFilter === 'pending') matchesStatus = norm === 'PENDING';
      else if (statusFilter === 'confirmed') matchesStatus = norm === 'CONFIRMED';
      else if (statusFilter === 'processing')
        matchesStatus = norm === 'PROCESSING' || norm === 'PACKED';
      else if (statusFilter === 'shipped')
        matchesStatus = norm === 'SHIPPED' || norm === 'OUT_FOR_DELIVERY';
      else if (statusFilter === 'delivered') matchesStatus = norm === 'DELIVERED';
      else if (statusFilter === 'issues')
        matchesStatus =
          norm === 'CANCELLED' ||
          norm === 'DELIVERY_FAILED' ||
          norm === 'RETURN_REQUESTED' ||
          norm === 'RETURNED';

      const orderId = order.orderNumber || `#ORD-${order._id.slice(-6)}`;
      const matchesSearch =
        !searchTerm.trim() ||
        orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (order.trackingNumber &&
          order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
        order.items.some((i) => i.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        order.shippingAddress?.address?.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, searchTerm]);

  // Statistics
  const totalCount = orders.length;
  const inTransitCount = orders.filter((o) => {
    const s = (o.status || '').toUpperCase();
    return s === 'SHIPPED' || s === 'OUT_FOR_DELIVERY' || s === 'PROCESSING' || s === 'PACKED';
  }).length;
  const deliveredCount = orders.filter((o) => (o.status || '').toUpperCase() === 'DELIVERED').length;
  const totalSpent = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const handleOpenTrackingModal = (order: IOrder) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium block">
            মোট ক্রয়কৃত অর্ডার
          </span>
          <span className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-1 block">
            {totalCount} টি
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium block">
            চলমান ডেলিভারি
          </span>
          <span className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-400 mt-1 block">
            {inTransitCount} টি
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium block">
            ডেলিভারি সম্পন্ন
          </span>
          <span className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1 block">
            {deliveredCount} টি
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs">
          <span className="text-xs text-amber-600 dark:text-amber-400 font-medium block">
            সর্বমোট ব্যয়
          </span>
          <span className="text-xl sm:text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1 block">
            ৳ {totalSpent.toLocaleString('bn-BD')}
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="অর্ডার নম্বর, ট্র্যাকিং কোড বা পণ্যের নাম দিয়ে খুঁজুন..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'all', label: 'সকল' },
            { id: 'pending', label: 'নতুন অর্ডার' },
            { id: 'confirmed', label: 'নিশ্চিত' },
            { id: 'processing', label: 'প্যাকেজিং' },
            { id: 'shipped', label: 'শিপমেন্ট' },
            { id: 'delivered', label: 'ডেলিভার্ড' },
            { id: 'issues', label: 'বাতিল/ফেরত' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition cursor-pointer whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <DashboardCard title="অর্ডারের বিবরণ ও ডেলিভারি স্ট্যাটাস">
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-12 h-12 text-emerald-600/60" />}
            title={orders.length === 0 ? 'আপনার কোনো অর্ডার পাওয়া যায়নি' : 'ফিল্টারে কোনো অর্ডার মিলছে না'}
            description={
              orders.length === 0
                ? 'আপনি এখনো পর্যন্ত কোনো পণ্যের অর্ডার করেননি। প্রয়োজনীয় বীজ, সার ও আধুনিক কৃষি যন্ত্রপাতি এখনই ক্যাশ অন ডেলিভারিতে অর্ডার করুন।'
                : 'অন্য কোনো ফিল্টার বা অনুসন্ধান শব্দ দিয়ে চেষ্টা করুন।'
            }
            action={
              orders.length === 0
                ? {
                    label: 'কৃষি পণ্যসমূহ দেখুন',
                    onClick: () => (window.location.href = '/products'),
                  }
                : undefined
            }
          />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const orderId = order.orderNumber || `#ORD-${order._id.slice(-6)}`;
              const orderDate = new Date(order.createdAt).toLocaleDateString('bn-BD', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              });

              return (
                <div
                  key={order._id}
                  className="rounded-2xl border border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 p-5 shadow-2xs hover:border-emerald-300 dark:hover:border-emerald-600/60 transition-all space-y-4"
                >
                  {/* Order Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-gray-700/70">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-gray-900 dark:text-white text-sm sm:text-base tracking-tight">
                        {orderId}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        • {orderDate}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <OrderStatusBadge status={order.status} />
                    </div>
                  </div>

                  {/* Order Items List */}
                  <div className="divide-y divide-gray-100 dark:divide-gray-700/60">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-4">
                          <OrderItemThumbnail image={item.image} name={item.name} />
                          <div className="min-w-0 truncate">
                            <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-gray-400">
                              পরিমাণ: {item.quantity} টি • একক মূল্য: ৳ {item.price}
                            </p>
                          </div>
                        </div>

                        <span className="font-bold text-gray-800 dark:text-gray-200 shrink-0">
                          ৳ {item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Bottom Info & Actions */}
                  <div className="pt-3 border-t border-gray-100 dark:border-gray-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                    <div className="text-gray-500 dark:text-gray-400 space-y-0.5">
                      <p>
                        <strong className="text-gray-700 dark:text-gray-300">ডেলিভারি ঠিকানা:</strong>{' '}
                        {order.shippingAddress?.address}
                        {order.shippingAddress?.district ? `, ${order.shippingAddress.district}` : ''}
                      </p>
                      <p>
                        <strong className="text-gray-700 dark:text-gray-300">মোট প্রদেয় মূল্য:</strong>{' '}
                        <span className="font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                          ৳ {order.totalAmount}
                        </span>{' '}
                        (ক্যাশ অন ডেলিভারি)
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <Button
                        type="button"
                        onClick={() => handleOpenTrackingModal(order)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-xs transition"
                      >
                        <Truck size={14} />
                        <span>লাইভ ট্র্যাকিং ও বিস্তারিত</span>
                      </Button>

                      <Link href={`/dashboard/farmer/orders/${order._id}`}>
                        <Button
                          variant="secondary"
                          className="text-xs px-2.5 py-2 cursor-pointer text-gray-600 hover:text-emerald-600"
                          title="সম্পূর্ণ ট্র্যাকিং পেজ দেখুন"
                        >
                          <ExternalLink size={14} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DashboardCard>

      {/* Comprehensive Order Details & Tracking Modal */}
      <OrderDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        order={selectedOrder}
        onOrderUpdated={fetchOrders}
        canCancel={true}
        canReturn={true}
      />
    </div>
  );
}
