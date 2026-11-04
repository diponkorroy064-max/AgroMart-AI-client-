import { NotificationResponse } from '@/types/Notification';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const getMyNotifications = async (
  tokenParam?: string
): Promise<NotificationResponse> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) {
    return { success: true, unreadCount: 0, notifications: [] };
  }

  const response = await fetch(`${API_URL}/notifications`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return { success: false, unreadCount: 0, notifications: [] };
  }

  return data;
};

export const markNotificationRead = async (
  id: string,
  tokenParam?: string
): Promise<boolean> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) return false;

  const response = await fetch(`${API_URL}/notifications/${id}/read`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.ok;
};

export const markAllNotificationsRead = async (
  tokenParam?: string
): Promise<boolean> => {
  const token =
    tokenParam ||
    (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (!token) return false;

  const response = await fetch(`${API_URL}/notifications/read-all`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.ok;
};
