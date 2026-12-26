import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Sprout, Star, BadgeCheck, Bot } from "lucide-react";
import { trendingSearches } from "@/data/home-data";
import { HeroInteractiveBar } from "./HeroInteractiveBar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 py-10 md:py-14 lg:py-16 transition-colors">
      {/* Subtle Ambient Dot Grid & Radial Glows */}
      <div className="pointer-events-none absolute inset-0 bg-dot-emerald opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 -left-24 w-96 h-96 rounded-full bg-emerald-400/15 dark:bg-emerald-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 w-96 h-96 rounded-full bg-amber-400/12 dark:bg-amber-500/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid items-center grid-cols-1 gap-10 lg:gap-14 lg:grid-cols-12">
        {/* Content Column */}
        <div className="order-2 lg:order-1 text-center lg:text-left lg:col-span-6">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>বাংলাদেশের নির্ভরযোগ্য এআই স্মার্ট কৃষি প্ল্যাটফর্ম</span>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-gray-950 dark:text-white leading-[1.2] mb-4">
            আধুনিক চাষাবাদ ও উন্নত ফলনে —
            <span className="block mt-1.5 text-transparent bg-clip-text bg-linear-to-r from-emerald-600 via-emerald-500 to-teal-600 dark:from-emerald-400 dark:via-emerald-300 dark:to-teal-400">
              কৃষকের আস্থার স্মার্ট মার্কেটপ্লেস
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
            সরাসরি বিশ্বস্ত কৃষক ও সরবরাহকারীদের কাছ থেকে খাঁটি ফসল, প্রত্যয়িত বীজ, সার ও আধুনিক কৃষি সরঞ্জাম কিনুন এবং খামারের সর্বোচ্চ লাভ নিশ্চিত করুন।
          </p>

          {/* Integrated Search + AI Trigger */}
          <HeroInteractiveBar />

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 mb-5 max-w-xl mx-auto lg:mx-0">
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md transition active:scale-[0.98] cursor-pointer"
            >
              <span>কেনাকাটা শুরু করুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-white dark:bg-gray-900 hover:bg-emerald-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200 font-semibold text-xs sm:text-sm border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition active:scale-[0.98] cursor-pointer"
            >
              <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>বিক্রেতা হিসেবে যোগ দিন</span>
            </Link>
          </div>

          {/* Trending Quick Search Chips */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 text-xs text-gray-500 dark:text-gray-400 max-w-lg mx-auto lg:mx-0">
            <span className="font-semibold text-gray-700 dark:text-gray-300 text-[11px]">জনপ্রিয়:</span>
            {trendingSearches.map((item) => (
              <Link
                key={item.label}
                href={`/products?category=${encodeURIComponent(item.category)}`}
                className="px-2.5 py-1 rounded-lg bg-stone-100/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/70 hover:text-emerald-700 dark:hover:text-emerald-300 border border-gray-200/80 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600/60 text-[11px] font-medium transition-all cursor-pointer select-none"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Image Showcase */}
        <div className="order-1 lg:order-2 relative lg:col-span-6 flex items-center justify-center w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-none mx-auto">
          {/* Visual Frame */}
          <div className="relative w-full aspect-4/3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-emerald-100/90 dark:border-gray-800">
            <Image
              src="/agromartai.png"
              alt="স্মার্ট কৃষি ফসল ও খামার"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
              className="object-cover"
            />

            {/* Bottom Overlay */}
            <div className="absolute bottom-3 left-3 right-3 bg-gray-950/75 backdrop-blur-md rounded-xl p-3 text-white flex items-center justify-between border border-white/15 shadow-sm">
              <div>
                <p className="text-[10px] sm:text-xs font-semibold text-emerald-300">স্মার্ট এগ্রিকালচার</p>
                <p className="text-xs sm:text-sm font-bold leading-tight">গুণগত মানসম্পন্ন কৃষি পণ্য</p>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-600 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-xs">
                <Bot className="w-3.5 h-3.5" />
                <span>AI পাওয়ার্ড</span>
              </div>
            </div>
          </div>

          {/* Gently Floating Metric Badges */}
          <div className="animate-float-1 absolute -top-3 -right-2 sm:-right-3 bg-white dark:bg-gray-900 px-3.5 py-2 rounded-xl shadow-lg border border-gray-200/80 dark:border-gray-700 flex items-center gap-1.5 z-10 transition-colors">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span className="text-xs font-bold text-gray-900 dark:text-white">৪.৯ রেটিং</span>
          </div>

          <div className="animate-float-2 absolute -bottom-3 -left-2 sm:-left-3 bg-white dark:bg-gray-900 px-3.5 py-2 rounded-xl shadow-lg border border-gray-200/80 dark:border-gray-700 flex items-center gap-1.5 z-10 transition-colors">
            <BadgeCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-xs font-bold text-gray-900 dark:text-white">১০০% খাঁটি পণ্য</span>
          </div>
        </div>
      </div>
    </section>
  );
}
