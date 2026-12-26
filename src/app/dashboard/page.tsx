import { redirect } from 'next/navigation';
import { getServerAuth } from '@/lib/auth/serverAuth';

export const dynamic = 'force-dynamic';

export default async function DashboardIndexPage() {
  const { user } = await getServerAuth();

  if (user?.role === 'admin' || user?.role === 'seller' || user?.role === 'farmer') {
    redirect(`/dashboard/${user.role}`);
  }

  redirect('/login');
}
