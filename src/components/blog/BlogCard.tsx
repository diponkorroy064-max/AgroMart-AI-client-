import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { BlogPost } from "@/types/blog";
import { getBlogImageUrl } from "@/lib/api/blog";

export interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "featured" | "compact";
  priorityImage?: boolean;
}

export function BlogCard({
  post,
  variant = "default",
  priorityImage = false,
}: BlogCardProps) {
  const imageUrl = getBlogImageUrl(post.image);
  const blogSlug = post.slug || post.id || post._id || "";
  const blogUrl = `/blog/${blogSlug}`;

  if (variant === "featured") {
    return (
      <article className="group bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-gray-800 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-0">
        {/* Left Column: Image with Padding & Compact Frame */}
        <div className="md:col-span-4 p-3.5 sm:p-4 lg:p-5 flex items-center justify-center">
          <Link
            href={blogUrl}
            className="relative w-full h-48 sm:h-56 md:h-full min-h-48 sm:min-h-56 md:min-h-64 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 dark:bg-gray-800 block shadow-2xs"
          >
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={priorityImage}
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-700 text-white shadow-xs">
                {post.category}
              </span>
            </div>
          </Link>
        </div>

        {/* Right Column: Content */}
        <div className="md:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-gray-400 mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {post.date}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {post.readTime}
              </span>
            </div>

            <Link href={blogUrl}>
              <h2 className="text-base sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-200 leading-snug mb-2.5">
                {post.title}
              </h2>
            </Link>

            <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 sm:line-clamp-3">
              {post.excerpt}
            </p>

            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="space-y-1.5 mb-4 hidden sm:block">
                {post.keyTakeaways.slice(0, 2).map((takeaway, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{takeaway}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3.5 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-gray-700 shadow-2xs">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                  {post.author.name}
                </h4>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-gray-400 line-clamp-1">
                  {post.author.role}
                </p>
              </div>
            </div>

            <Link
              href={blogUrl}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0 shadow-xs"
            >
              সম্পূর্ণ পড়ুন <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // 2. Compact Variant (For Related Posts or Sidebar)
  if (variant === "compact") {
    return (
      <article className="group bg-white dark:bg-gray-900 rounded-xl border border-slate-200/80 dark:border-gray-800 hover:border-slate-300 dark:hover:border-gray-700 hover:shadow-xs transition-all overflow-hidden flex flex-col justify-between">
        <Link href={blogUrl} className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-gray-900 block">
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-102 transition-transform duration-300"
          />
          <span className="absolute top-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-700 text-white shadow-2xs">
            {post.category}
          </span>
        </Link>

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] text-slate-400 dark:text-gray-500 mb-1.5 font-medium">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                {post.date}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                {post.readTime}
              </span>
            </div>

            <Link href={blogUrl}>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition mb-2 leading-snug">
                {post.title}
              </h3>
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between text-xs">
            <span className="text-[11px] font-medium text-slate-600 dark:text-gray-300 truncate max-w-32.5">
              {post.author.name}
            </span>
            <Link
              href={blogUrl}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 inline-flex items-center gap-1"
            >
              পড়ুন <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // 3. Default Standard Grid Card Variant
  return (
    <article className="group bg-white dark:bg-gray-900 rounded-2xl border border-slate-200/80 dark:border-gray-800 shadow-2xs hover:shadow-md hover:border-slate-300 dark:hover:border-gray-700 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Card Image */}
        <Link href={blogUrl} className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-gray-900 block">
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priorityImage}
            className="object-cover group-hover:scale-102 transition-transform duration-400"
          />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-semibold shadow-xs">
              {post.category}
            </span>
          </div>
        </Link>

        {/* Card Content */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-gray-400 mb-2 font-medium">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {post.date || "আজ"}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {post.readTime || "৫ মিনিট পড়া"}
            </span>
          </div>

          <Link href={blogUrl}>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-3">
              {post.title}
            </h3>
          </Link>

          {/* Minimalist Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {post.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="text-[11px] bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 px-2 py-0.5 rounded-md font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 dark:border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-gray-700 shadow-2xs">
            <Image
              src={post.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
              alt={post.author?.name || "লেখক"}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          <span className="text-xs font-semibold text-slate-700 dark:text-gray-300 truncate max-w-32.5">
            {post.author?.name || "অ্যাগ্রোমার্ট টিম"}
          </span>
        </div>

        <Link
          href={blogUrl}
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition"
        >
          পড়ুন <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
