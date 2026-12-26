import { marketplaceStatistics } from "@/data/home-data";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { AnimatedStatValue } from "@/components/ui/AnimatedStatValue";

export default function Statistics() {
  return (
    <section className="relative overflow-hidden py-14 md:py-20 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white border-b border-emerald-900 transition-colors">
      {/* Subtle ambient glow accents */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-amber-400/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-4xl mx-auto mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold mb-3 border border-white/15">
              আমাদের অর্জন
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              হাজারো কৃষক ও ক্রেতার আস্থার প্রতীক
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-emerald-100/80 max-w-3xl mx-auto leading-relaxed">
              সারা দেশের খামারি, কৃষি উদ্যোক্তা ও ভোক্তাদের এক ছাদের নিচে নির্ভরযোগ্য সমাধান
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {marketplaceStatistics.map((stat, idx) => (
            <MotionReveal key={idx} delay={idx * 0.05}>
              <div className="h-full p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 hover:border-amber-300/40 transition-all duration-200 text-center flex flex-col items-center justify-center group">
                <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center mb-3 shrink-0 border border-amber-300/25 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-5 h-5" />
                </div>
                <AnimatedStatValue
                  value={stat.value}
                  className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1"
                />
                <h3 className="text-xs sm:text-sm font-bold text-emerald-200 mb-1">
                  {stat.title}
                </h3>
                <p className="text-[11px] text-emerald-100/70 leading-snug line-clamp-2">
                  {stat.description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
