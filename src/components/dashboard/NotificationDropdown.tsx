'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck, Clock, Package, AlertCircle, ExternalLink } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getMyNotifications, markNotificationRead, markAllNotificationsRead } from '@/lib/api/notification';
import { INotification } from '@/types/Notification';

export default function NotificationDropdown() {
  const { token } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fetchList = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await getMyNotifications(token);
      if (res.success) {
        setNotifications(res.notifications || []);
        setUnreadCount(res.unreadCount || 0);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
    // Poll every 30 seconds for live order status updates
    const interval = setInterval(fetchList, 30000);
    return () => clearInterval(interval);
  }, [token]);

  // Handle outside click to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleMarkOne = async (id: string, link?: string) => {
    await markNotificationRead(id, token || undefined);
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((c) => Math.max(0, c - 1));
    if (link) {
      setIsOpen(false);
    }
  };

  const handleMarkAll = async () => {
    await markAllNotificationsRead(token || undefined);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) fetchList();
        }}
        aria-label="বিজ্ঞপ্তি"
        title="বিজ্ঞপ্তি"
        className="relative p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-gray-800 transition cursor-pointer"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 min-w-4.5 h-4.5 px-1 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center justify-center ring-2 ring-white dark:ring-gray-900 animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 z-110 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="p-3.5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/50">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white">
                বিজ্ঞপ্তিসমূহ
              </span>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  {unreadCount} নতুন
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAll}
                className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 flex items-center gap-1 cursor-pointer"
              >
                <CheckCheck size={13} />
                <span>সব পঠিত করুন</span>
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700/60">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-gray-400 space-y-1">
                <Bell size={24} className="mx-auto text-gray-300 dark:text-gray-600" />
                <p className="text-xs font-medium">কোনো নতুন বিজ্ঞপ্তি নেই</p>
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item._id}
                  onClick={() => handleMarkOne(item._id, item.link)}
                  className={`p-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                    !item.isRead
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50/80'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      !item.isRead
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
                    }`}
                  >
                    <Package size={14} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-xs text-gray-900 dark:text-white truncate">
                        {item.title}
                      </p>
                      <span className="text-[10px] text-gray-400 shrink-0">
                        {new Date(item.createdAt).toLocaleDateString('bn-BD', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-0.5 leading-snug line-clamp-2">
                      {item.message}
                    </p>

                    {item.link && (
                      <Link
                        href={item.link}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkOne(item._id, item.link);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline mt-1.5"
                      >
                        <span>অর্ডার দেখুন</span>
                        <ExternalLink size={10} />
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
