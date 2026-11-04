import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { getServerAuth } from '@/lib/auth/serverAuth';
import { getOrderById } from '@/lib/api/order';
import { IOrder } from '@/types/Order';
import FarmerOrderDetailsClient from './FarmerOrderDetailsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'অর্ডার ট্র্যাকিং ও বিস্তারিত | AgroMart AI',
  description: 'অর্ডারের লাইভ অগ্রগতি, কুরিয়ার ট্র্যাকিং ও সার্বিক বিবরণ।',
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function FarmerOrderTrackingPage({ params }: Props) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;
  const { token } = await getServerAuth();

  let order: IOrder | null = null;
  if (token && orderId) {
    try {
      order = await getOrderById(orderId, token);
    } catch (err) {
      console.warn('Failed to fetch order on server:', err);
    }
  }

  const breadcrumb = [
    { label: 'ড্যাশবোর্ড', href: '/dashboard/farmer' },
    { label: 'আমার অর্ডারসমূহ', href: '/dashboard/farmer/orders' },
    { label: order?.orderNumber || 'অর্ডার ট্র্যাকিং' },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <DashboardHeader
          title={order?.orderNumber ? `অর্ডার ট্র্যাকিং: ${order.orderNumber}` : 'লাইভ অর্ডার ট্র্যাকিং ও বিস্তারিত'}
          breadcrumb={breadcrumb}
        />
        <Link href="/dashboard/farmer/orders">
          <Button
            variant="secondary"
            className="text-xs px-4 py-2 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <ArrowLeft size={14} />
            <span>সকল অর্ডারে ফিরে যান</span>
          </Button>
        </Link>
      </div>

      <FarmerOrderDetailsClient initialOrder={order} orderId={orderId} />
    </div>
  );
}
