export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'PACKED'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'DELIVERY_FAILED'
  | 'RETURN_REQUESTED'
  | 'RETURNED'
  // Backward compatibility with lowercase statuses
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'delivery_failed'
  | 'return_requested'
  | 'returned';

export interface IOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  sellerId?: string;
}

export interface IShippingAddress {
  name?: string;
  phone?: string;
  district?: string;
  address: string;
  city?: string;
  postalCode?: string;
  country?: string;
  note?: string;
}

export interface IOrderStatusHistory {
  status: OrderStatus;
  timestamp: string | Date;
  note?: string;
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string | Date;
  updatedBy?: {
    userId?: string;
    name?: string;
    role?: string;
  };
}

export interface ISellerShipment {
  shipmentId: string;
  sellerId: string;
  sellerName?: string;
  items: IOrderItem[];
  subtotal?: number;
  status: OrderStatus;
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string | Date;
  statusHistory?: IOrderStatusHistory[];
  cancellationReason?: string;
  returnReason?: string;
  stockRestored?: boolean;
  updatedAt?: string | Date;
}

export interface IOrder {
  _id: string;
  orderNumber?: string;
  userId: string;
  customerName?: string;
  customerPhone?: string;
  items: IOrderItem[];
  shipments?: ISellerShipment[];
  sellerShipment?: ISellerShipment; // Populated in seller context
  parentStatus?: OrderStatus;
  subtotal?: number;
  deliveryFee?: number;
  totalAmount: number;
  shippingAddress: IShippingAddress;
  paymentMethod?: 'cod' | 'bkash' | 'online';
  paymentStatus?: 'unpaid' | 'paid' | 'refunded';
  status: OrderStatus;
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string | Date;
  statusHistory?: IOrderStatusHistory[];
  cancellationReason?: string;
  returnReason?: string;
  stockRestored?: boolean;
  createdAt: string | Date;
  updatedAt?: string | Date;
}

export interface IOrderStatsSummary {
  TOTAL: number;
  PENDING: number;
  CONFIRMED: number;
  PROCESSING: number;
  PACKED: number;
  SHIPPED: number;
  OUT_FOR_DELIVERY: number;
  DELIVERED: number;
  CANCELLED: number;
  DELIVERY_FAILED: number;
  RETURN_REQUESTED: number;
  RETURNED: number;
}