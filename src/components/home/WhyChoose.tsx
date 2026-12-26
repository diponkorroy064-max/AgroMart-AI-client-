import { whyChooseFeatures } from "@/data/home-data";
import { MotionReveal } from "@/components/ui/MotionReveal";

export default function WhyChoose() {
  return (
    <section className="py-14 md:py-20 bg-stone-50/70 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-3 border border-emerald-200/70 dark:border-emerald-800">
              আমাদের বৈশিষ্ট্য
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              কেন অ্যাগ্রোমার্ট এআই বেছে নেবেন?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              আধুনিক প্রযুক্তি ও আস্থার মেলবন্ধনে কৃষক ও ভোক্তার মধ্যে সরাসরি সংযোগ
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {whyChooseFeatures.map((item, idx) => {
            const isHeroFeature = idx === 0;
            const isWideAccent = idx === 1;
            const spanClass =
              isHeroFeature || isWideAccent
                ? "md:col-span-3"
                : "md:col-span-3 lg:col-span-2";

            return (
              <MotionReveal key={idx} delay={idx * 0.06} className={spanClass}>
                {isHeroFeature ? (
                  <div className="relative h-full overflow-hidden p-7 sm:p-8 rounded-3xl bg-linear-to-br from-emerald-800 via-emerald-700 to-teal-900 text-white shadow-lg flex flex-col justify-between">
                    <div
                      className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-400/20 blur-2xl"
                      aria-hidden="true"
                    />
                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md text-amber-300 flex items-center justify-center mb-5 border border-white/20">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-emerald-100/90 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`h-full p-6 rounded-2xl bg-white dark:bg-gray-900 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col items-start ${
                      isWideAccent
                        ? "border-amber-200/80 dark:border-amber-800/50 hover:border-amber-400/80"
                        : "border-gray-200/80 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0 ${
                        isWideAccent
                          ? "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50"
                          : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/60"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )}
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
