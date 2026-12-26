'use client';
import React, { useState, useEffect, useCallback } from 'react';
import {
  Package,
  MapPin,
  Phone,
  CreditCard,
  Store,
  RotateCcw,
  XCircle,
  Truck,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { IOrder, ISellerShipment } from '@/types/Order';
import OrderStatusBadge from '@/components/orders/OrderStatusBadge';
import OrderTrackingTimeline from '@/components/orders/OrderTrackingTimeline';
import OrderCancelModal from '@/components/orders/OrderCancelModal';
import OrderReturnModal from '@/components/orders/OrderReturnModal';
import { Button } from '@/components/ui/Button';
import { getOrderById, cancelOrder, requestOrderReturn } from '@/lib/api/order';
import { getFileUrl } from '@/lib/api/auth';
import { useAuth } from '@/contexts/AuthContext';

function OrderItemThumbnail({ image, name }: { image?: string; name: string }) {
  const [hasError, setHasError] = useState(false);
  const src = image && !hasError ? getFileUrl(image) : '';

  return (
    <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <Package size={20} />
      )}
    </div>
  );
}

interface FarmerOrderDetailsClientProps {
  initialOrder: IOrder | null;
  orderId: string;
}

export default function FarmerOrderDetailsClient({
  initialOrder,
  orderId,
}: FarmerOrderDetailsClientProps) {
  const { token, loading: authLoading } = useAuth();
  const [order, setOrder] = useState<IOrder | null>(initialOrder);
  const [loading, setLoading] = useState(initialOrder === null);
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>('all');
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadOrder = useCallback(async () => {
    if (!token || !orderId) return;
    try {
      setLoading(true);
      const data = await getOrderById(orderId, token);
      setOrder(data);
    } catch (err: any) {
      setNotification({ type: 'error', message: err?.message || 'অর্ডার তথ্য লোড করতে সমস্যা হয়েছে' });
    } finally {
      setLoading(false);
    }
  }, [token, orderId]);

  useEffect(() => {
    if (!initialOrder) {
      if (token) {
        loadOrder();
      } else if (!authLoading) {
        setLoading(false);
      }
    }
  }, [initialOrder, token, authLoading, loadOrder]);

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-400 space-y-2">
        <RefreshCw size={28} className="animate-spin text-emerald-500 mx-auto" />
        <p className="text-sm">অর্ডার ট্র্যাকিং তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-16 text-center space-y-3 bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700">
        <AlertCircle size={36} className="text-rose-500 mx-auto" />
        <h3 className="font-bold text-base text-gray-900 dark:text-white">
          অর্ডারটি খুঁজে পাওয়া যায়নি
        </h3>
        <p className="text-xs text-gray-400 max-w-sm mx-auto">
          অর্ডার আইডি সঠিক আছে কি না যাচাই করুন অথবা আপনার অর্ডার তালিকা থেকে পুনরায় চেষ্টা করুন।
        </p>
      </div>
    );
  }

  const normalizedStatus = (order.status || 'PENDING').toUpperCase();
  const allowCancel = normalizedStatus === 'PENDING' || normalizedStatus === 'CONFIRMED';
  const allowReturn = normalizedStatus === 'DELIVERED';

  const shipments: ISellerShipment[] = order.shipments || [];
  const hasMultipleShipments = shipments.length > 1;

  const activeShipment =
    selectedShipmentId !== 'all'
      ? shipments.find((s) => s.shipmentId === selectedShipmentId)
      : shipments[0];

  const handleCancelConfirm = async (reason: string) => {
    try {
      await cancelOrder(order._id, reason, token || undefined);
      setNotification({ type: 'success', message: 'অর্ডারটি সফলভাবে বাতিল করা হয়েছে।' });
      loadOrder();
    } catch (err: any) {
      setNotification({ type: 'error', message: err?.message || 'অর্ডার বাতিল করতে সমস্যা হয়েছে' });
    }
  };

  const handleReturnConfirm = async (reason: string, shipmentId?: string) => {
    try {
      await requestOrderReturn(order._id, reason, shipmentId, token || undefined);
      setNotification({ type: 'success', message: 'পণ্য ফেরতের অনুরোধ পাঠানো হয়েছে।' });
      loadOrder();
    } catch (err: any) {
      setNotification({ type: 'error', message: err?.message || 'রিটার্ন অনুরোধ করতে ব্যর্থ হয়েছে' });
    }
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div
          className={`p-4 rounded-2xl text-xs font-semibold flex items-center justify-between ${
            notification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
              : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
          }`}
        >
          <span>{notification.message}</span>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Overview Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
              {order.orderNumber || `#ORD-${order._id.slice(-6)}`}
            </h2>
            <OrderStatusBadge status={order.status} size="lg" />
          </div>
          <p className="text-xs text-gray-400 mt-1">
            অর্ডারের তারিখ: {new Date(order.createdAt).toLocaleDateString('bn-BD', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {allowCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsCancelModalOpen(true)}
              className="text-xs px-3.5 py-2 border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950/60 cursor-pointer flex items-center gap-1.5"
            >
              <XCircle size={14} />
              <span>অর্ডার বাতিল</span>
            </Button>
          )}

          {allowReturn && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsReturnModalOpen(true)}
              className="text-xs px-3.5 py-2 border-amber-300 text-amber-800 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300 dark:hover:bg-amber-950/60 cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span>পণ্য ফেরত অনুরোধ</span>
            </Button>
          )}

          <Button
            type="button"
            variant="secondary"
            onClick={loadOrder}
            className="text-xs px-3 py-2 cursor-pointer"
            title="রিফ্রেশ করুন"
          >
            <RefreshCw size={14} />
          </Button>
        </div>
      </div>

      {/* Multi-Vendor Tabs */}
      {hasMultipleShipments && (
        <div className="p-4 rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300">
            <Store size={15} className="text-emerald-600" />
            <span>মাল্টি-ভেন্ডর শিপমেন্ট ট্র্যাকিং:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedShipmentId('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                selectedShipmentId === 'all'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              সার্বিক অর্ডার ({order.items.length} টি পণ্য)
            </button>
            {shipments.map((shp) => (
              <button
                key={shp.shipmentId}
                type="button"
                onClick={() => setSelectedShipmentId(shp.shipmentId)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  selectedShipmentId === shp.shipmentId
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                <Truck size={12} />
                <span>{shp.sellerName || 'বিক্রেতা'}</span>
                <OrderStatusBadge status={shp.status} size="sm" showIcon={false} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Visual Tracking Stepper & Courier details */}
      <OrderTrackingTimeline
        currentStatus={
          selectedShipmentId !== 'all' && activeShipment
            ? activeShipment.status
            : order.status
        }
        statusHistory={
          selectedShipmentId !== 'all' && activeShipment?.statusHistory?.length
            ? activeShipment.statusHistory
            : order.statusHistory
        }
        courierName={
          selectedShipmentId !== 'all' && activeShipment
            ? activeShipment.courierName
            : order.courierName || activeShipment?.courierName
        }
        trackingNumber={
          selectedShipmentId !== 'all' && activeShipment
            ? activeShipment.trackingNumber
            : order.trackingNumber || activeShipment?.trackingNumber
        }
        estimatedDeliveryDate={
          selectedShipmentId !== 'all' && activeShipment
            ? activeShipment.estimatedDeliveryDate
            : order.estimatedDeliveryDate || activeShipment?.estimatedDeliveryDate
        }
        cancellationReason={order.cancellationReason || activeShipment?.cancellationReason}
        returnReason={order.returnReason || activeShipment?.returnReason}
        orderNumber={order.orderNumber}
        showAuditLog={true}
      />

      {/* Product Items & Pricing */}
      <div className="rounded-3xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-xs space-y-4">
        <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
          <Package size={16} className="text-emerald-600" />
          <span>অর্ডারকৃত পণ্যের তালিকা</span>
        </h4>

        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {(selectedShipmentId !== 'all' && activeShipment
            ? activeShipment.items
            : order.items
          ).map((item, idx) => (
            <div
              key={idx}
              className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between text-xs sm:text-sm"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-4">
                <OrderItemThumbnail image={item.image} name={item.name} />
                <div className="min-w-0 truncate">
                  <p className="font-bold text-gray-900 dark:text-white truncate">{item.name}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    পরিমাণ: {item.quantity} টি • একক মূল্য: ৳ {item.price}
                  </p>
                </div>
              </div>

              <span className="font-extrabold text-sm text-gray-900 dark:text-white shrink-0">
                ৳ {item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2 text-xs">
          <div className="flex justify-between text-gray-500">
            <span>পণ্যের মূল্য (Subtotal):</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">
              ৳ {order.subtotal || order.totalAmount - (order.deliveryFee || 80)}
            </span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>ডেলিভারি ফি:</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">
              ৳ {order.deliveryFee ?? 80}
            </span>
          </div>
          <div className="flex justify-between text-base font-black pt-2 border-t border-gray-100 dark:border-gray-700 text-gray-900 dark:text-white">
            <span>সর্বমোট প্রদেয়:</span>
            <span className="text-emerald-700 dark:text-emerald-400">
              ৳ {order.totalAmount}
            </span>
          </div>
        </div>
      </div>

      {/* Address & Payment Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-3xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 text-xs space-y-2 shadow-2xs">
          <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
            <MapPin size={15} className="text-emerald-600" />
            <span>ডেলিভারি ঠিকানা ও প্রাপক</span>
          </div>
          <p className="font-semibold text-gray-800 dark:text-gray-200">
            {order.shippingAddress?.name || order.customerName || 'সম্মানিত কৃষক'}
          </p>
          {order.shippingAddress?.phone && (
            <p className="text-gray-500 flex items-center gap-1.5">
              <Phone size={12} />
              <span>{order.shippingAddress.phone}</span>
            </p>
          )}
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {order.shippingAddress?.address}
            {order.shippingAddress?.district ? `, ${order.shippingAddress.district}` : ''}
          </p>
        </div>

        <div className="rounded-3xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 text-xs space-y-2 shadow-2xs">
          <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
            <CreditCard size={15} className="text-emerald-600" />
            <span>পেমেন্ট পদ্ধতি</span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-gray-500">মাধ্যম:</span>
            <span className="font-semibold text-gray-800 dark:text-gray-200 uppercase">
              {order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : order.paymentMethod || 'ক্যাশ'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">স্ট্যাটাস:</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              {order.paymentStatus === 'paid' ? 'পরিশোধিত' : 'অপরিশোধিত (পণ্য প্রাপ্তির পর)'}
            </span>
          </div>
        </div>
      </div>

      {/* Modals */}
      <OrderCancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelConfirm}
        orderNumber={order.orderNumber}
      />

      <OrderReturnModal
        isOpen={isReturnModalOpen}
        onClose={() => setIsReturnModalOpen(false)}
        onConfirm={handleReturnConfirm}
        orderNumber={order.orderNumber}
        shipmentId={selectedShipmentId !== 'all' ? selectedShipmentId : undefined}
      />
    </div>
  );
}
