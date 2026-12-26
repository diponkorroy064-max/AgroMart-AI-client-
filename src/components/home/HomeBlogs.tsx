import Link from "next/link";
import { getBlogs } from "@/lib/api/blog";
import { BlogCard } from "@/components/blog";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ArrowRight, Sprout } from "lucide-react";

export default async function HomeBlogs() {
  const latestPosts = await getBlogs({ limit: 4 });

  if (!latestPosts || latestPosts.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2.5 border border-emerald-100 dark:border-emerald-800">
                <Sprout className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>কৃষি ব্লগ ও চাষাবাদ পরামর্শ</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                সর্বশেষ কৃষি আর্টিকেল ও টিপস
              </h2>

              <p className="mt-1.5 text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                আধুনিক খামার সরঞ্জাম, সার প্রয়োগ ও রোগবালাই দমনের বৈজ্ঞানিক গাইডলাইন
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-600/30 dark:border-emerald-700/60 bg-white dark:bg-gray-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:border-emerald-400 text-xs sm:text-sm font-semibold transition-all shadow-2xs group shrink-0 self-start sm:self-auto"
            >
              <span>সকল ব্লগ দেখুন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {latestPosts.map((post) => (
              <BlogCard key={post.id || post._id} post={post} variant="default" />
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
