"use client";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import { getRoleNameInBangla, formatShortName } from "@/constants/navigation";
import { getFileUrl } from "@/lib/api/auth";

export default function NavbarUserNav() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="hidden sm:flex items-center gap-2">
        <div className="h-9 w-20 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />
        <div className="h-9 w-24 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (user) {
    return (
      <div className="hidden sm:flex items-center gap-2 sm:gap-3">
        {/* Dashboard Shortcut */}
        <Link href={`/dashboard/${user.role}`}>
          <Button
            size="sm"
            className="bg-linear-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all gap-1.5 px-3.5 py-2 cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">ড্যাশবোর্ড</span>
          </Button>
        </Link>

        {/* User Pill */}
        <Link
          href={`/dashboard/${user.role}/profile`}
          title="প্রোফাইল দেখুন"
          className="hidden lg:flex items-center gap-2.5 px-2 py-1 rounded-xl hover:bg-gray-100/70 dark:hover:bg-gray-800/70 transition group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-emerald-500 to-green-700 text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0 overflow-hidden">
            {user.avatar ? (
              <img
                src={getFileUrl(user.avatar)}
                alt={user.name || "User"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            ) : user.name ? (
              user.name.charAt(0).toUpperCase()
            ) : (
              <User className="w-4 h-4" />
            )}
          </div>

          <div className="leading-tight pr-1">
            <p className="text-xs font-bold text-gray-900 dark:text-gray-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 truncate max-w-30 transition-colors">
              {formatShortName(user.name)}
            </p>
            <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
              {getRoleNameInBangla(user.role)}
            </span>
          </div>
        </Link>

        {/* Logout */}
        <button
          onClick={logout}
          aria-label="লগআউট"
          title="লগআউট"
          className="p-2.5 rounded-2xl bg-gray-50 hover:bg-red-50 text-red-600 hover:text-red-700 dark:bg-gray-800/90 dark:hover:bg-red-950/40 dark:text-red-400 dark:hover:text-red-300 border border-gray-200/70 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-500 transition-all duration-200 shadow-xs group shrink-0 cursor-pointer"
        >
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
        </button>
      </div>
    );
  }

  return (
    <div className="hidden sm:flex items-center gap-2">
      <Link href="/login">
        <Button
          variant="outline"
          size="sm"
          className="border-gray-200 dark:border-gray-700 hover:border-emerald-500 text-gray-700 dark:text-gray-200 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold rounded-xl px-4 py-2 transition"
        >
          লগইন
        </Button>
      </Link>

      <Link href="/register">
        <Button
          size="sm"
          className="bg-linear-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition px-4 py-2 cursor-pointer"
        >
          অ্যাকাউন্ট খুলুন
        </Button>
      </Link>
    </div>
  );
}
