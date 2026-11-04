export interface AIShoppingProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  availableStock: number;
  category: string;
  subcategory?: string;
  image?: string;
  unit?: string;
  sellerName?: string;
  warehouseLocation?: string;
  inStock: boolean;
}

export interface ProductComparisonItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  description: string;
  stock: number;
  stockStatus: string;
  seller: string;
  image?: string;
}

export interface AICartAction {
  type: "add" | "view";
  product?: AIShoppingProduct;
  quantity?: number;
  totalPrice?: number;
  cartSummary?: string;
}

export interface AIOrderInfo {
  orderNumber: string;
  status: string;
  statusLabel: string;
  totalAmount: number;
  itemsCount: number;
  createdAt: string;
  courierName?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string;
  orderId: string;
}

export interface AIUserOrderSummary {
  orderId: string;
  orderNumber: string;
  status: string;
  statusLabel: string;
  totalAmount: number;
  itemsCount: number;
  createdAt: string;
}

export interface AIShoppingResponse {
  success: boolean;
  reply: string;
  action: "search" | "compare" | "recommend" | "cart_add_confirm" | "cart_view" | "order_tracking" | "general";
  products?: AIShoppingProduct[];
  comparison?: {
    title: string;
    items: ProductComparisonItem[];
  };
  cartAction?: AICartAction;
  orderInfo?: AIOrderInfo;
  userOrders?: AIUserOrderSummary[];
  suggestions: string[];
  safetyWarning?: string;
  provider?: "gemini" | "builtin-agrimart-engine";
}

export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  products?: AIShoppingProduct[];
  comparison?: {
    title: string;
    items: ProductComparisonItem[];
  };
  cartAction?: AICartAction;
  orderInfo?: AIOrderInfo;
  userOrders?: AIUserOrderSummary[];
  suggestions?: string[];
  safetyWarning?: string;
}

export interface AISuggestionPrompt {
  id: string;
  text: string;
  category: string;
}
