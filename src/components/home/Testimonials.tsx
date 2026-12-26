import { testimonialsData } from "@/data/home-data";
import { MotionReveal } from "@/components/ui/MotionReveal";
import TestimornialCard from "./TestimornialCard";

export default function Testimonials() {
  return (
    <section className="py-12 md:py-16 bg-stone-50/70 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2.5 border border-emerald-100 dark:border-emerald-800">
              কৃষক ও ক্রেতাদের আস্থা
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              গ্রাহকদের বাস্তব অভিজ্ঞতা
            </h2>
            <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              সারা দেশের কৃষক, বিক্রেতা এবং ভোক্তাদের আস্থা ও সন্তুষ্টির চিত্র।
            </p>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonialsData.map((testimonial, index) => (
              <TestimornialCard key={index} item={testimonial} />
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
