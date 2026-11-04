import { IOrder, IOrderItem, IShippingAddress, OrderStatus } from '@/types/Order';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface CreateOrderPayload {
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }[];
  shippingAddress: IShippingAddress;
  paymentMethod?: 'cod' | 'bkash' | 'online';
  note?: string;
}

export interface CreateOrderResponse {
  success: boolean;
  message: string;
  orderId: string;
  orderNumber: string;
  order: IOrder;
}

// Create a new Cash on Delivery order
export const createOrder = async (
  orderData: CreateOrderPayload,
  tokenParam?: string
): Promise<CreateOrderResponse> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    throw new Error('অর্ডার সম্পন্ন করতে অনুগ্রহ করে প্রথমে লগইন করুন');
  }

  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'অর্ডার গ্রহণ করতে ব্যর্থ হয়েছে');
  }

  return data;
};

// Get current farmer's orders
export const getMyOrders = async (tokenParam?: string): Promise<IOrder[]> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    return [];
  }

  const response = await fetch(`${API_URL}/orders/my-orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'অর্ডার তালিকা লোড করতে ব্যর্থ হয়েছে');
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.orders || [];
};

// Get single order details & tracking info
export const getOrderById = async (
  orderId: string,
  tokenParam?: string
): Promise<IOrder> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    throw new Error('অনুগ্রহ করে লগইন করুন');
  }

  const response = await fetch(`${API_URL}/orders/${orderId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'অর্ডারের বিবরণ লোড করতে ব্যর্থ হয়েছে');
  }

  return data;
};

// Get orders for sellers
export const getSellerOrders = async (tokenParam?: string): Promise<IOrder[]> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    return [];
  }

  const response = await fetch(`${API_URL}/orders/seller`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('বিক্রেতার অর্ডার তালিকা লোড করতে ব্যর্থ হয়েছে');
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.orders || [];
};

export interface UpdateOrderStatusOptions {
  shipmentId?: string;
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string | Date;
  note?: string;
}

// Update order status (Seller or Admin)
export const updateOrderStatus = async (
  orderId: string,
  status: OrderStatus,
  options?: UpdateOrderStatusOptions,
  tokenParam?: string
) => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    throw new Error('অননুমোদিত অ্যাক্সেস');
  }

  const payload = {
    status,
    shipmentId: options?.shipmentId,
    courierName: options?.courierName,
    trackingNumber: options?.trackingNumber,
    estimatedDeliveryDate: options?.estimatedDeliveryDate,
    note: options?.note,
  };

  const response = await fetch(`${API_URL}/orders/seller/${orderId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'অর্ডার স্ট্যাটাস আপডেট করতে ব্যর্থ হয়েছে');
  }

  return data;
};

// Customer cancel order with optional reason
export const cancelOrder = async (
  orderId: string,
  reason?: string,
  tokenParam?: string
) => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    throw new Error('অননুমোদিত অ্যাক্সেস');
  }

  const response = await fetch(`${API_URL}/orders/${orderId}/cancel`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ reason }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'অর্ডার বাতিল করতে সমস্যা হয়েছে');
  }

  return data;
};

// Customer request return on delivered order
export const requestOrderReturn = async (
  orderId: string,
  reason: string,
  shipmentId?: string,
  tokenParam?: string
) => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    throw new Error('অননুমোদিত অ্যাক্সেস');
  }

  const response = await fetch(`${API_URL}/orders/${orderId}/return`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ reason, shipmentId }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'রিটার্ন অনুরোধ করতে সমস্যা হয়েছে');
  }

  return data;
};

// Get order stats
export const getOrderStatusStats = async (tokenParam?: string) => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    return { counts: {}, totalAmount: 0 };
  }

  const response = await fetch(`${API_URL}/orders/stats/summary`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'পরিসংখ্যান লোড করতে ব্যর্থ হয়েছে');
  }

  return data;
};