import React from "react";
import Link from "next/link";
import { Phone, Truck } from "lucide-react";
import { SITE_HOTLINE, SITE_HOTLINE_HOURS } from "@/constants/navigation";
import NavbarLinks from "./NavbarLinks";
import NavbarCartBadge from "./NavbarCartBadge";
import NavbarUserNav from "./NavbarUserNav";
import NavbarMobileMenu from "./NavbarMobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  return (
    <>
      {/* 1. Top Announcement & Hotline Strip (Visible at top of page, scrolls out of view) */}
      <div className="w-full bg-linear-to-r from-emerald-900 via-green-800 to-teal-900 text-white text-xs py-1.5 sm:py-2 border-b border-emerald-800/60">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 text-emerald-100 font-medium text-center sm:text-left text-[11px] sm:text-xs">
            <span className="hidden sm:inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-full text-[10px] text-emerald-200 shrink-0">
              <Truck className="w-3 h-3 text-emerald-300" />
              ৬৪ জেলায় ক্যাশ অন ডেলিভারি
            </span>
            <span className="line-clamp-1 sm:line-clamp-none">
              🌾 ফসলের বীজ, জৈব সার ও খামার সরঞ্জাম ক্রয়ে সর্বোচ্চ ছাড়!
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-emerald-200 text-[10px] sm:text-[11px] font-semibold">
            <div className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>কৃষি হটলাইন: {SITE_HOTLINE}</span>
            </div>
            <span className="hidden md:inline text-emerald-400/60">•</span>
            <span className="hidden md:inline">{SITE_HOTLINE_HOURS}</span>
          </div>
        </div>
      </div>

      {/* 2. Main Glassmorphism Navbar (Sticky at top: 0 during scrolling) */}
      <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-xs transition-colors duration-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-15 sm:h-18 items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex flex-col min-w-0 group shrink-0 select-none py-0.5"
              aria-label="AgroMart AI Home"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-none flex items-center">
                  <span className="bg-linear-to-r from-emerald-600 via-emerald-500 to-green-600 bg-clip-text text-transparent group-hover:from-emerald-700 group-hover:to-green-700 transition-all duration-300">
                    Agro
                  </span>
                  <span className="text-slate-900 dark:text-white group-hover:text-emerald-950 dark:group-hover:text-emerald-300 transition-colors duration-300">
                    Mart
                  </span>
                </span>

                <span className="relative inline-flex items-center px-2 py-0.5 rounded-lg bg-linear-to-r from-emerald-600 via-teal-500 to-emerald-600 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-xs shadow-emerald-500/25 border border-emerald-400/40 group-hover:shadow-emerald-500/40 group-hover:scale-105 transition-all duration-300">
                  AI
                </span>
              </div>

              <div className="flex items-center gap-1.5 mt-0.5 hidden sm:flex">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 tracking-wide">
                  স্মার্ট কৃষি মার্কেটপ্লেস
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Client leaf for active state) */}
            <NavbarLinks />

            {/* Right Action Tools */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Shopping Cart Icon with Live Badge (Client Leaf) */}
              <NavbarCartBadge />

              {/* Theme Toggle Button (Navbar Only) */}
              <ThemeToggle />

              {/* User Authentication & Dashboard Controls (Client Leaf, visible sm+) */}
              <NavbarUserNav />

              {/* Mobile Menu Hamburger (Client Leaf) */}
              <NavbarMobileMenu />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
