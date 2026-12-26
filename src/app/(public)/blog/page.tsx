import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Star } from "lucide-react";
import { getBlogs, getBlogImageUrl } from "@/lib/api/blog";
import { getBlogCategories, getQuickKrishiTips } from "@/lib/blog";
import { BlogPost } from "@/types/blog";
import {
  BlogSearch,
  BlogCategoryNav,
  BlogEmptyState,
  BlogKrishiTips,
  BlogMarketplaceBanner,
  BlogEditorialHero,
  BlogBookmarkButton,
} from "@/components/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "কৃষি ব্লগ ও আধুনিক চাষাবাদ নির্দেশিকা | AgroMart AI",
  description:
    "আধুনিক কৃষি প্রযুক্তি, মাচা পদ্ধতিতে ছাগল পালন, সুষম সার ব্যবস্থাপনা ও লাভজনক খামার পরিচালনার সেরা আর্টিকেল ও পরামর্শ।",
  keywords: [
    "কৃষি ব্লগ",
    "ছাগল পালন",
    "মাচা পদ্ধতি",
    "আধুনিক খামার",
    "কৃষি প্রযুক্তি",
    "জৈব সার",
    "AgroMart AI",
  ],
  openGraph: {
    title: "কৃষি ব্লগ ও আধুনিক চাষাবাদ নির্দেশিকা | AgroMart AI",
    description:
      "আধুনিক কৃষি প্রযুক্তি, মাচা পদ্ধতিতে ছাগল পালন ও বৈজ্ঞানিক ফসল উৎপাদনের নির্ভরযোগ্য গাইডলাইন।",
    type: "website",
  },
};

interface BlogPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
}

function SectionHeading({ id, title }: { id?: string; title: string }) {
  return (
    <div className="border-b border-slate-200 dark:border-gray-800 mb-7">
      <h2
        id={id}
        className="inline-block pb-2.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-emerald-400 -mb-px"
      >
        {title}
      </h2>
    </div>
  );
}

function getSlug(post: BlogPost): string {
  return post.slug || post.id || post._id || "";
}

function AuthorMeta({
  post,
  showStar = true,
  compact = false,
}: {
  post: BlogPost;
  showStar?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "text-[11px] leading-relaxed" : "text-xs leading-relaxed"}>
      <p className="text-slate-800 dark:text-gray-200 font-medium truncate">
        {post.author?.name || "অ্যাগ্রোমার্ট টিম"}
        {post.category && (
          <span className="text-slate-400 dark:text-gray-500 font-normal">
            {" "}
            • {post.category}
          </span>
        )}
      </p>
      <p className="text-slate-500 dark:text-gray-400 inline-flex items-center gap-1.5">
        <span>{post.date || "আজ"}</span>
        <span>·</span>
        <span>{post.readTime || "৫ মিনিট পড়া"}</span>
        {showStar && (
          <Star className="w-3 h-3 fill-slate-400 text-slate-400 dark:fill-emerald-400 dark:text-emerald-400 inline-block" />
        )}
      </p>
    </div>
  );
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams?.category || "all";
  const currentSearch = resolvedParams?.q || "";

  const posts = await getBlogs({
    category: currentCategory,
    search: currentSearch,
  });

  const categories = getBlogCategories();
  const krishiTips = getQuickKrishiTips();

  const isDefaultView = currentCategory === "all" && !currentSearch.trim();

  // Order featured posts so explicit featured item leads the spotlight
  const leadFeatured = posts.find((p) => p.featured) || posts[0];
  const remainingForFeatured = leadFeatured
    ? posts.filter((p) => getSlug(p) !== getSlug(leadFeatured))
    : [];
  const middleFeatured = remainingForFeatured.slice(0, 2);
  const rightFeatured = remainingForFeatured.slice(2, 5);

  // Latest grid & Popular numbered list
  const latestPosts = isDefaultView && posts.length > 6 ? posts.slice(0, 8) : posts;
  const popularPosts = posts.slice(0, 5);

  const activeCategoryName =
    categories.find((c) => c.slug === currentCategory)?.name || "ক্যাটাগরি";

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-slate-900 dark:text-gray-100 pb-16 transition-colors">
      {/* 1. Editorial Category Bar + Minimal Search */}
      <div className="border-b border-slate-200/80 dark:border-gray-800 bg-white dark:bg-gray-950 transition-colors">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6">
          <BlogCategoryNav
            categories={categories}
            activeCategory={currentCategory}
            currentSearch={currentSearch}
            variant="editorial"
          />
          <BlogSearch
            initialSearch={currentSearch}
            currentCategory={currentCategory}
            variant="minimal"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14 sm:space-y-16">
        {/* 2. Clean Editorial Hero Banner */}
        {isDefaultView && (
          <BlogEditorialHero
            featuredSlug={leadFeatured ? getSlug(leadFeatured) : undefined}
          />
        )}

        {/* 3. Featured Magazine Grid (3 Columns) */}
        {isDefaultView && leadFeatured && (
          <section aria-labelledby="featured-heading">
            <SectionHeading id="featured-heading" title="নির্বাচিত পোস্ট" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7">
              {/* Left Column: Large Featured Story */}
              <article className="lg:col-span-4 group flex flex-col h-full">
                <Link
                  href={`/blog/${getSlug(leadFeatured)}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-gray-900 block mb-4"
                >
                  <Image
                    src={getBlogImageUrl(leadFeatured.image)}
                    alt={leadFeatured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    priority
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </Link>

                <Link href={`/blog/${getSlug(leadFeatured)}`}>
                  <h3 className="text-xl sm:text-[1.35rem] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-2.5 line-clamp-3">
                    {leadFeatured.title}
                  </h3>
                </Link>

                <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">
                  {leadFeatured.excerpt}
                </p>

                <div className="mt-auto flex items-end justify-between gap-3 pt-1">
                  <AuthorMeta post={leadFeatured} />
                  <BlogBookmarkButton slug={getSlug(leadFeatured)} />
                </div>
              </article>

              {/* Middle Column: 2 Stacked Horizontal Cards */}
              {middleFeatured.length > 0 && (
                <div className="lg:col-span-4 flex flex-col gap-7">
                  {middleFeatured.map((post) => {
                    const slug = getSlug(post);
                    return (
                      <article
                        key={slug}
                        className="group grid grid-cols-12 gap-4 items-start"
                      >
                        <Link
                          href={`/blog/${slug}`}
                          className="col-span-5 relative aspect-[4/3] sm:aspect-square overflow-hidden rounded-sm bg-slate-100 dark:bg-gray-900 block"
                        >
                          <Image
                            src={getBlogImageUrl(post.image)}
                            alt={post.title}
                            fill
                            sizes="(max-width: 1024px) 40vw, 15vw"
                            className="object-cover group-hover:scale-104 transition-transform duration-400"
                          />
                        </Link>

                        <div className="col-span-7 flex flex-col justify-between min-w-0">
                          <Link href={`/blog/${slug}`}>
                            <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-1.5 line-clamp-3">
                              {post.title}
                            </h3>
                          </Link>

                          <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed mb-2.5 line-clamp-2">
                            {post.excerpt}
                          </p>

                          <AuthorMeta post={post} compact />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Right Column: 3 Compact Mini Cards */}
              {rightFeatured.length > 0 && (
                <div className="lg:col-span-4 flex flex-col gap-5">
                  {rightFeatured.map((post) => {
                    const slug = getSlug(post);
                    return (
                      <article
                        key={slug}
                        className="group flex items-start gap-3.5"
                      >
                        <Link
                          href={`/blog/${slug}`}
                          className="relative w-20 h-20 shrink-0 overflow-hidden rounded-sm bg-slate-100 dark:bg-gray-900 block"
                        >
                          <Image
                            src={getBlogImageUrl(post.image)}
                            alt={post.title}
                            fill
                            sizes="80px"
                            className="object-cover group-hover:scale-105 transition-transform duration-400"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link href={`/blog/${slug}`}>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-1.5 line-clamp-2">
                              {post.title}
                            </h3>
                          </Link>
                          <AuthorMeta post={post} compact showStar={false} />
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Split Section: Latest Posts (2-col grid) + Popular Posts (01-05 numbered list) */}
        <section
          id="latest-posts"
          aria-labelledby="latest-posts-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Left: Latest Posts / Filtered Results */}
          <div className="lg:col-span-8">
            <SectionHeading
              id="latest-posts-heading"
              title={
                currentSearch
                  ? `অনুসন্ধানের ফলাফল (${posts.length})`
                  : currentCategory !== "all"
                  ? `${activeCategoryName} (${posts.length})`
                  : "সর্বশেষ পোস্ট"
              }
            />

            {currentSearch && (
              <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 -mt-3 mb-6">
                &ldquo;{currentSearch}&rdquo; সম্পর্কিত নিবন্ধসমূহ
              </p>
            )}

            {posts.length === 0 ? (
              <BlogEmptyState />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                {latestPosts.map((post) => {
                  const slug = getSlug(post);
                  return (
                    <article
                      key={slug}
                      className="group flex flex-col h-full"
                    >
                      <Link
                        href={`/blog/${slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-gray-900 block mb-4"
                      >
                        <Image
                          src={getBlogImageUrl(post.image)}
                          alt={post.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </Link>

                      <Link href={`/blog/${slug}`}>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="mt-auto flex items-end justify-between gap-3 pt-1">
                        <AuthorMeta post={post} />
                        <BlogBookmarkButton slug={slug} />
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Popular Posts Numbered List (01..05) */}
          <aside aria-labelledby="popular-posts-heading" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionHeading id="popular-posts-heading" title="জনপ্রিয় পোস্ট" />

              {popularPosts.length > 0 ? (
                <ol className="space-y-6">
                  {popularPosts.map((post, idx) => {
                    const slug = getSlug(post);
                    const number = String(idx + 1).padStart(2, "0");
                    return (
                      <li key={slug} className="group flex items-start gap-4">
                        <span
                          aria-hidden="true"
                          className="text-2xl sm:text-[1.75rem] font-extrabold text-slate-200 dark:text-gray-800 group-hover:text-emerald-500/70 dark:group-hover:text-emerald-500/60 transition-colors leading-none tabular-nums select-none shrink-0 w-9"
                        >
                          {number}
                        </span>

                        <div className="min-w-0 flex-1">
                          <Link href={`/blog/${slug}`}>
                            <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-1.5 line-clamp-2">
                              {post.title}
                            </h3>
                          </Link>
                          <AuthorMeta post={post} compact showStar={false} />
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="text-sm text-slate-500 dark:text-gray-400">
                  এখনো কোনো জনপ্রিয় পোস্ট নেই।
                </p>
              )}
            </div>
          </aside>
        </section>

        {/* 5. Quick Krishi Tips */}
        <div className="border-t border-slate-200 dark:border-gray-800 pt-12">
          <BlogKrishiTips tips={krishiTips} />
        </div>

        {/* 6. Marketplace Banner */}
        <BlogMarketplaceBanner />
      </div>
    </main>
  );
}
