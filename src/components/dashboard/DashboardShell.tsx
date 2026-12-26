'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from './Sidebar';
import DashboardNavbar from './DashboardNavbar';

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  // Desktop sidebar visibility (visible by default)
  const [sidebarOpen, setSidebarOpen] = useState(true);
  // Mobile drawer visibility (closed by default)
  const [mobileOpen, setMobileOpen] = useState(false);

  // Redirect unauthenticated users immediately to /login from any dashboard route
  useEffect(() => {
    if (!loading && (!token || !user)) {
      router.replace('/login');
    }
  }, [loading, token, user, router]);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50/60 dark:bg-gray-950 text-gray-500 dark:text-gray-400">
        <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!token || !user) {
    return null;
  }

  // Toggle button handler for both desktop and mobile
  const handleToggleSidebar = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50/60 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col">
      {/* Sidebar for Desktop (Fixed Full-Height) & Mobile Drawer */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Dashboard Column with padding matching the fixed sidebar */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'lg:pl-64 xl:pl-72' : 'lg:pl-0'
        }`}
      >
        {/* Dedicated Dashboard Navbar with the single logo */}
        <DashboardNavbar
          sidebarOpen={sidebarOpen}
          mobileOpen={mobileOpen}
          onToggleSidebar={handleToggleSidebar}
        />

        {/* Dashboard Main Content Area */}
        <main className="flex-1 p-3 sm:p-5 lg:p-7 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
