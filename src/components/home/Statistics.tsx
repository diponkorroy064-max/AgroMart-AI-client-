import { marketplaceStatistics } from "@/data/home-data";

export default function Statistics() {
  return (
    <section className="py-6 md:py-8 lg:py-10 bg-gray-50/60 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2 border border-emerald-100 dark:border-emerald-800">
            আমাদের অর্জন
          </span>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            হাজারো কৃষক ও ক্রেতার আস্থার প্রতীক
          </h2>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            সারা দেশের খামারি, কৃষি উদ্যোক্তা ও ভোক্তাদের এক ছাদের নিচে নির্ভরযোগ্য সমাধান
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {marketplaceStatistics.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/70 dark:border-gray-800 shadow-xs text-center flex flex-col items-center justify-center hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-2.5 shrink-0 border border-emerald-100 dark:border-emerald-900/60 group-hover:scale-105 transition-transform">
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight mb-1">
                {stat.value}
              </p>
              <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white mb-1">
                {stat.title}
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-snug line-clamp-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
