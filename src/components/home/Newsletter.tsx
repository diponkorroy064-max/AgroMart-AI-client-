import { Leaf } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { newsletterTrustCues } from "@/data/home-data";

export default function Newsletter() {
  return (
    <section className="py-12 md:py-16 bg-stone-50/70 dark:bg-gray-900/40 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-3 border border-emerald-100 dark:border-emerald-800">
              <Leaf className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              অ্যাগ্রোমার্ট আপডেট
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3">
              নিয়মিত কৃষি টিপস ও অফার পেতে যুক্ত থাকুন
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 mb-7 max-w-2xl mx-auto leading-relaxed">
              মৌসুমি চাষের আধুনিক পরামর্শ, খামার সরঞ্জাম ও সার-বীজের বিশেষ মূল্যছাড় সরাসরি আপনার ইনবক্সে।
            </p>

            <NewsletterForm />

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 text-xs text-gray-500 dark:text-gray-400">
              {newsletterTrustCues.map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <item.icon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
