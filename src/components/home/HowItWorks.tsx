import { howItWorksSteps } from "@/data/home-data";
import { MotionReveal } from "@/components/ui/MotionReveal";

export default function HowItWorks() {
  return (
    <section className="py-14 md:py-20 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center max-w-4xl mx-auto mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2.5 border border-emerald-100 dark:border-emerald-800">
              সহজ ৪ ধাপ
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              কীভাবে কাজ করে অ্যাগ্রোমার্ট?
            </h2>
            <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              কৃষি পণ্য কেনাবেচা এখন আগের চেয়ে অনেক সহজ, দ্রুত ও নিরাপদ
            </p>
          </div>
        </MotionReveal>

        <div className="relative">
          {/* Desktop dashed connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] border-t-2 border-dashed border-emerald-300/70 dark:border-emerald-800/80 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {howItWorksSteps.map((step, idx) => (
              <MotionReveal key={step.number} delay={idx * 0.08}>
                <div className="h-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-2xs hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shadow-emerald-600/20">
                      <step.icon className="w-5 h-5" />
                    </div>
                    <span className="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
