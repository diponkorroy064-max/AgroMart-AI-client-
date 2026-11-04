import { QuickKrishiTip } from "@/types/blog";
import { Sparkles, PhoneCall } from "lucide-react";

interface BlogKrishiTipsProps {
  tips: QuickKrishiTip[];
}

export function BlogKrishiTips({ tips }: BlogKrishiTipsProps) {
  if (!tips || tips.length === 0) return null;

  return (
    <section aria-labelledby="krishi-tips-heading" className="bg-slate-50/70 dark:bg-gray-900 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-gray-800 p-5 sm:p-8 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold mb-1">
            <Sparkles className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
            <span>জরুরি কৃষি টিপস</span>
          </div>
          <h2 id="krishi-tips-heading" className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            এক নজরে প্রয়োজনীয় খামার পরামর্শ
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-xl border border-slate-200/70 dark:border-gray-700 self-start sm:self-auto">
          <PhoneCall className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>ফ্রি খামার পরামর্শ: প্রতি শুক্রবার ৯টা-১২টা</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {tips.map((tip) => (
          <div
            key={tip.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-slate-200/70 dark:border-gray-700/80 hover:border-emerald-300 dark:hover:border-emerald-500 hover:shadow-2xs transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800">
                  {tip.badge}
                </span>
                <span className="text-[11px] text-slate-400 dark:text-gray-500 font-medium">{tip.category}</span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm mb-1.5 leading-snug">
                {tip.title}
              </h3>
            </div>
            <p className="text-slate-600 dark:text-gray-300 text-xs leading-relaxed mt-1">
              {tip.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
