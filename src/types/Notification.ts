export interface INotification {
  _id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  orderId?: string;
  orderNumber?: string;
  shipmentId?: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface NotificationResponse {
  success: boolean;
  unreadCount: number;
  notifications: INotification[];
}
