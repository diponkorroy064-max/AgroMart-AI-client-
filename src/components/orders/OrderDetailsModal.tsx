'use client';
import { useState } from 'react';
import {
  X,
  Package,
  MapPin,
  Phone,
  CreditCard,
  ShoppingBag,
  Store,
  RotateCcw,
  XCircle,
  Truck,
} from 'lucide-react';
import { IOrder, ISellerShipment } from '@/types/Order';
import OrderStatusBadge from './OrderStatusBadge';
import OrderTrackingTimeline from './OrderTrackingTimeline';
import OrderCancelModal from './OrderCancelModal';
import OrderReturnModal from './OrderReturnModal';
import { Button } from '@/components/ui/Button';
import { cancelOrder, requestOrderReturn } from '@/lib/api/order';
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

interface OrderDetailsModalProps {
  order: IOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onOrderUpdated?: () => void;
  canCancel?: boolean;
  canReturn?: boolean;
}

export default function OrderDetailsModal({
  order,
  isOpen,
  onClose,
  onOrderUpdated,
  canCancel = true,
  canReturn = true,
}: OrderDetailsModalProps) {
  const { token } = useAuth();
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>('all');
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen || !order) return null;

  const orderId = order.orderNumber || `#ORD-${order._id.slice(-6)}`;
  const orderDate = new Date(order.createdAt).toLocaleString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const normalizedStatus = (order.status || 'PENDING').toUpperCase();
  const allowCancel = canCancel && (normalizedStatus === 'PENDING' || normalizedStatus === 'CONFIRMED');
  const allowReturn = canReturn && normalizedStatus === 'DELIVERED';

  const shipments: ISellerShipment[] = order.shipments || [];
  const hasMultipleShipments = shipments.length > 1;

  // Active shipment to display in tracking view
  const activeShipment =
    selectedShipmentId !== 'all'
      ? shipments.find((s) => s.shipmentId === selectedShipmentId)
      : shipments[0];

  const handleCancelConfirm = async (reason: string) => {
    try {
      await cancelOrder(order._id, reason, token || undefined);
      setActionMessage({ type: 'success', text: 'অর্ডারটি সফলভাবে বাতিল করা হয়েছে।' });
      onOrderUpdated?.();
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err?.message || 'অর্ডার বাতিল করতে সমস্যা হয়েছে' });
    }
  };

  const handleReturnConfirm = async (reason: string, shipmentId?: string) => {
    try {
      await requestOrderReturn(order._id, reason, shipmentId, token || undefined);
      setActionMessage({ type: 'success', text: 'পণ্য ফেরতের অনুরোধ সফলভাবে গ্রহণ করা হয়েছে।' });
      onOrderUpdated?.();
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err?.message || 'রিটার্ন অনুরোধ করতে ব্যর্থ হয়েছে' });
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
      >
        <div className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-4xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden my-auto max-h-[92vh] flex flex-col">
          {/* Top Modal Header */}
          <div className="px-5 sm:px-7 py-4.5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <ShoppingBag size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="font-extrabold text-base sm:text-lg text-gray-900 dark:text-white">
                    অর্ডার {orderId}
                  </h3>
                  <OrderStatusBadge status={order.status} size="sm" />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">অর্ডার তারিখ: {orderDate}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center justify-center transition cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Feedback banner */}
          {actionMessage && (
            <div
              className={`p-3 text-xs font-semibold text-center ${
                actionMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              {actionMessage.text}
            </div>
          )}

          {/* Modal Body Content */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1">
            {/* Multi-Vendor Shipment Selector Tabs */}
            {hasMultipleShipments && (
              <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/60 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Store size={15} />
                  <span>মাল্টি-ভেন্ডর শিপমেন্ট (একাধিক বিক্রেতার পণ্য)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedShipmentId('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      selectedShipmentId === 'all'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    সার্বিক অর্ডার ট্র্যাকিং ({order.items.length} টি পণ্য)
                  </button>

                  {shipments.map((shp) => (
                    <button
                      key={shp.shipmentId}
                      type="button"
                      onClick={() => setSelectedShipmentId(shp.shipmentId)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                        selectedShipmentId === shp.shipmentId
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-gray-700'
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

            {/* Visual Tracking Timeline */}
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
              orderNumber={orderId}
              showAuditLog={true}
            />

            {/* Ordered Items Breakdown */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/80 p-5 shadow-xs space-y-4">
              <h4 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                <Package size={16} className="text-emerald-600" />
                <span>অর্ডারকৃত পণ্যের তালিকা ({order.items.length})</span>
              </h4>

              <div className="divide-y divide-gray-100 dark:divide-gray-700/60">
                {(selectedShipmentId !== 'all' && activeShipment
                  ? activeShipment.items
                  : order.items
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between text-xs sm:text-sm"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 pr-4">
                      <OrderItemThumbnail image={item.image} name={item.name} />
                      <div className="min-w-0 truncate">
                        <p className="font-bold text-gray-900 dark:text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          পরিমাণ: {item.quantity} টি • প্রতিটির মূল্য: ৳ {item.price}
                        </p>
                      </div>
                    </div>

                    <span className="font-extrabold text-sm text-gray-900 dark:text-white shrink-0">
                      ৳ {item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Financials Summary */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>পণ্যের মোট মূল্য (Subtotal):</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    ৳ {order.subtotal || order.totalAmount - (order.deliveryFee || 80)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>ডেলিভারি চার্জ:</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    ৳ {order.deliveryFee ?? 80}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black pt-2 border-t border-gray-100 dark:border-gray-700 text-gray-900 dark:text-white">
                  <span>সর্বমোট প্রদেয়:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 text-base">
                    ৳ {order.totalAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* Address & Payment Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/80 p-4.5 text-xs space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                  <MapPin size={15} className="text-emerald-600" />
                  <span>ডেলিভারি ঠিকানা ও প্রাপক</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-semibold">
                  {order.shippingAddress?.name || order.customerName || 'সম্মানিত গ্রাহক'}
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
                  {order.shippingAddress?.city ? `, ${order.shippingAddress.city}` : ''}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/80 p-4.5 text-xs space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                  <CreditCard size={15} className="text-emerald-600" />
                  <span>পেমেন্ট ও লেনদেন পদ্ধতি</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-gray-500">পেমেন্ট মাধ্যম:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200 uppercase">
                    {order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : order.paymentMethod || 'ক্যাশ'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">পেমেন্ট স্ট্যাটাস:</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded-md ${
                      order.paymentStatus === 'paid'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {order.paymentStatus === 'paid' ? 'পরিশোধিত (Paid)' : 'অপরিশোধিত (পণ্য প্রাপ্তির পর)'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Actions Footer */}
          <div className="px-5 sm:px-7 py-4 border-t border-gray-100 dark:border-gray-700 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="text-xs text-gray-400">
              জরুরি প্রয়োজনে আমাদের হেল্পলাইনে যোগাযোগ করুন: <strong>16123</strong>
            </div>

            <div className="flex items-center gap-2">
              {allowCancel && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setIsCancelModalOpen(true)}
                  className="text-xs px-4 py-2 border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950/60 cursor-pointer flex items-center gap-1.5"
                >
                  <XCircle size={14} />
                  <span>অর্ডার বাতিল করুন</span>
                </Button>
              )}

              {allowReturn && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setIsReturnModalOpen(true)}
                  className="text-xs px-4 py-2 border-amber-300 text-amber-800 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300 dark:hover:bg-amber-950/60 cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw size={14} />
                  <span>পণ্য ফেরত অনুরোধ</span>
                </Button>
              )}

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
      </div>

      {/* Cancel Order Modal */}
      <OrderCancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelConfirm}
        orderNumber={orderId}
      />

      {/* Return Request Modal */}
      <OrderReturnModal
        isOpen={isReturnModalOpen}
        onClose={() => setIsReturnModalOpen(false)}
        onConfirm={handleReturnConfirm}
        orderNumber={orderId}
        shipmentId={selectedShipmentId !== 'all' ? selectedShipmentId : undefined}
      />
    </>
  );
}
