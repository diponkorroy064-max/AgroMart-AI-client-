import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Tag,
  BookOpen,
  Globe,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  getBlogBySlug,
  getBlogs,
  getBlogImageUrl,
} from "@/lib/api/blog";
import {
  BlogShareButton,
  BlogKeyTakeaways,
  BlogArticleBody,
  BlogMarketplaceBanner,
  BlogBookmarkButton,
} from "@/components/blog";
import { Button } from "@/components/ui/Button";
import { BlogPost } from "@/types/blog";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

interface BlogPostDetailPageProps {
  params: Promise<{ slug: string }>;
}

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";

function getSlug(post: BlogPost): string {
  return post.slug || post.id || post._id || "";
}

export async function generateMetadata({
  params,
}: BlogPostDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post =
    (await getBlogBySlug(slug)) || (await getBlogBySlug(decodeURIComponent(slug)));

  if (!post) {
    return {
      title: "আর্টিকেল পাওয়া যায়নি | AgroMart AI",
      description: "অনুরোধকৃত কৃষি আর্টিকেলটি খুঁজে পাওয়া যায়নি।",
    };
  }

  return {
    title: `${post.title} | AgroMart AI`,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostDetailPage({
  params,
}: BlogPostDetailPageProps) {
  const { slug } = await params;
  const post =
    (await getBlogBySlug(slug)) || (await getBlogBySlug(decodeURIComponent(slug)));

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl border border-slate-200/80 dark:border-gray-800 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            আর্টিকেলটি পাওয়া যায়নি
          </h1>
          <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm mb-6 leading-relaxed">
            আপনি যে ব্লগ পোস্টটি খুঁজছেন তা মুছে ফেলা হয়েছে অথবা স্থানান্তরিত করা হয়েছে।
          </p>
          <Link href="/blog">
            <Button className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2 text-xs sm:text-sm">
              <ArrowLeft className="w-4 h-4" /> ব্লগে ফিরে যান
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const allPosts = await getBlogs();
  const currentSlug = getSlug(post);
  const otherPosts = allPosts.filter((p) => getSlug(p) !== currentSlug);
  const recentPosts = otherPosts.slice(0, 3);
  const relatedPosts = otherPosts.slice(0, 2);

  // Build category count list for the Archive-style sidebar section
  const categoryMap = new Map<string, { name: string; slug: string; count: number }>();
  for (const item of allPosts) {
    const key = item.categorySlug || item.category;
    const existing = categoryMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      categoryMap.set(key, {
        name: item.category,
        slug: item.categorySlug || "all",
        count: 1,
      });
    }
  }
  const categorySummary = Array.from(categoryMap.values());

  const authorName = post.author?.name || "অ্যাগ্রোমার্ট টিম";
  const authorRole = post.author?.role || "কৃষি জ্ঞান ও গবেষণা বিভাগ";
  const authorAvatar = post.author?.avatar || DEFAULT_AVATAR;

  return (
    <article className="min-h-screen bg-white dark:bg-gray-950 text-slate-900 dark:text-gray-100 pb-16 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top subtle back link */}
        <div className="pt-6 pb-2 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            সকল ব্লগে ফিরে যান
          </Link>

          <BlogBookmarkButton slug={currentSlug} />
        </div>

        {/* 1. Three-Column Editorial Body (Fixed Sidebars, Scrollable Center on Desktop) */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start lg:items-stretch lg:h-[calc(100vh-5.5rem)] lg:overflow-hidden">
          {/* Left Sidebar: Author Profile ("About Me" style) */}
          <aside className="lg:col-span-3 lg:pr-8 xl:pr-10 order-2 lg:order-1 lg:h-full lg:overflow-y-auto lg:pb-8 scrollbar-none">
            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-bold tracking-wide text-slate-900 dark:text-white mb-4">
                  লেখক পরিচিতি
                </h2>

                <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-full lg:h-auto lg:aspect-square overflow-hidden bg-slate-100 dark:bg-gray-900 mb-4">
                  <Image
                    src={authorAvatar}
                    alt={authorName}
                    fill
                    sizes="(max-width: 1024px) 176px, 240px"
                    className="object-cover"
                  />
                </div>

                <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {authorName}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
                  {authorRole}। অ্যাগ্রোমার্ট এআই-এর সাথে যুক্ত হয়ে বাংলাদেশের কৃষকদের জন্য বিজ্ঞানসম্মত ও আধুনিক চাষাবাদের নির্দেশিকা তৈরি করেন।
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/80 dark:border-gray-800">
                <h3 className="text-[11px] font-bold tracking-wider text-slate-900 dark:text-white mb-3">
                  সংযুক্ত থাকুন
                </h3>
                <div className="flex items-center gap-3 text-slate-600 dark:text-gray-400">
                  <Link
                    href="/"
                    aria-label="ওয়েবসাইট"
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    aria-label="যোগাযোগ"
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/blog"
                    aria-label="সকল ব্লগ"
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Center Column: Independently Scrollable Article */}
          <div className="lg:col-span-6 lg:px-8 xl:px-10 lg:border-x lg:border-slate-200/80 dark:lg:border-gray-800 order-1 lg:order-2 min-w-0 lg:h-full lg:overflow-y-auto lg:pb-12">
            {/* Article Title & Meta inside Center Column */}
            <header className="text-center pb-6">
              <h1 className="text-xl sm:text-2xl lg:text-[1.85rem] font-bold tracking-tight text-slate-900 dark:text-white leading-snug mb-3">
                {post.title}
              </h1>

              <p className="text-[11px] sm:text-xs font-medium tracking-wider text-slate-500 dark:text-gray-400 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <Link
                  href={`/blog?category=${post.categorySlug}`}
                  className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold"
                >
                  {post.category}
                </Link>
                <span>•</span>
                <span>প্রকাশিত: {post.date}</span>
                <span>•</span>
                <span>
                  লেখক:{" "}
                  <span className="text-slate-700 dark:text-gray-200 font-semibold">
                    {authorName}
                  </span>
                </span>
                <span>•</span>
                <span>{post.readTime}</span>
              </p>
            </header>

            {/* Hero Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-gray-900 mb-7">
              <Image
                src={getBlogImageUrl(post.image)}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Subtitle / Lead Excerpt */}
            {(post.subtitle || post.excerpt) && (
              <p className="text-slate-700 dark:text-gray-300 text-[15px] sm:text-base leading-[1.85] mb-6">
                {post.subtitle || post.excerpt}
              </p>
            )}

            {/* Key Takeaways styled cleanly inside reading column */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="mb-8">
                <BlogKeyTakeaways takeaways={post.keyTakeaways} />
              </div>
            )}

            {/* Main Article Body */}
            <div className="space-y-6">
              {post.sections && post.sections.length > 0 ? (
                <BlogArticleBody sections={post.sections} />
              ) : post.content ? (
                <div className="prose prose-slate prose-emerald dark:prose-invert max-w-none text-slate-700 dark:text-gray-300 leading-[1.85] space-y-4 whitespace-pre-line text-[15px] sm:text-base">
                  {post.content}
                </div>
              ) : null}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-gray-400 inline-flex items-center gap-1 mr-1">
                  <Tag className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ট্যাগ:
                </span>
                {post.tags.map((tag, i) => (
                  <Link
                    key={i}
                    href={`/blog?q=${encodeURIComponent(tag)}`}
                    className="text-xs bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400 px-2.5 py-1 rounded-sm transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Share Bar ("SHARE THIS:" style) */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-gray-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 dark:text-gray-400">
                  শেয়ার করুন:
                </span>
                <BlogShareButton title={post.title} />
              </div>

              <BlogBookmarkButton slug={currentSlug} />
            </div>

            {/* Author Bio Box (Circular Avatar) */}
            <div className="mt-8 pt-8 border-t border-slate-200/80 dark:border-gray-800 flex items-start gap-5">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-gray-700">
                <Image
                  src={authorAvatar}
                  alt={authorName}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {authorName}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-gray-400 leading-relaxed">
                  {authorRole} • অ্যাগ্রোমার্ট এআই। আধুনিক কৃষি প্রযুক্তি, লাভজনক খামার ব্যবস্থাপনা ও বৈজ্ঞানিক ফসল উৎপাদন বিষয়ে নিয়মিত দিকনির্দেশনা প্রদান করেন।
                </p>
              </div>
            </div>

            {/* Related Posts (2-Column Overlapping Label Cards) */}
            {relatedPosts.length > 0 && (
              <section
                aria-labelledby="related-heading"
                className="mt-12 pt-8 border-t border-slate-200/80 dark:border-gray-800"
              >
                <h2
                  id="related-heading"
                  className="text-sm font-bold text-slate-900 dark:text-white mb-5"
                >
                  সম্পর্কিত পোস্ট
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map((related) => {
                    const relSlug = getSlug(related);
                    return (
                      <Link
                        key={relSlug}
                        href={`/blog/${relSlug}`}
                        className="group block"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-gray-900">
                          <Image
                            src={getBlogImageUrl(related.image)}
                            alt={related.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 25vw"
                            className="object-cover group-hover:scale-104 transition-transform duration-500"
                          />
                        </div>
                        <div className="relative -mt-6 mx-4 bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 px-3.5 py-3 text-center shadow-2xs transition-colors">
                          <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                            {related.title}
                          </h3>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar: Recent Posts + Category Archive */}
          <aside className="lg:col-span-3 lg:pl-8 xl:pl-10 order-3 lg:h-full lg:overflow-y-auto lg:pb-8 scrollbar-none">
            <div className="space-y-10">
              {/* Recent Posts */}
              {recentPosts.length > 0 && (
                <section aria-labelledby="recent-posts-heading">
                  <h2
                    id="recent-posts-heading"
                    className="text-xs font-bold tracking-wide text-slate-900 dark:text-white mb-5"
                  >
                    সাম্প্রতিক পোস্ট
                  </h2>

                  <div className="space-y-5">
                    {recentPosts.map((item) => {
                      const itemSlug = getSlug(item);
                      return (
                        <div
                          key={itemSlug}
                          className="pb-5 border-b border-slate-100 dark:border-gray-800/80 last:border-b-0 last:pb-0"
                        >
                          <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 mb-1">
                            {item.category}
                          </p>
                          <Link href={`/blog/${itemSlug}`}>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors leading-snug line-clamp-3">
                              {item.title}
                            </h3>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Categories (Archive-style list) */}
              {categorySummary.length > 0 && (
                <section aria-labelledby="categories-heading">
                  <h2
                    id="categories-heading"
                    className="text-xs font-bold tracking-wide text-slate-900 dark:text-white mb-4"
                  >
                    ক্যাটাগরি
                  </h2>

                  <ul className="space-y-2.5">
                    {categorySummary.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={
                            cat.slug === "all"
                              ? "/blog"
                              : `/blog?category=${cat.slug}`
                          }
                          className="text-xs text-slate-600 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors flex items-center justify-between"
                        >
                          <span>{cat.name}</span>
                          <span className="text-slate-400 dark:text-gray-500">
                            ({cat.count})
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </aside>
        </div>

        {/* Bottom Marketplace Interconnect Banner */}
        <div className="mt-16 pt-12 border-t border-slate-200/80 dark:border-gray-800">
          <BlogMarketplaceBanner />
        </div>
      </div>
    </article>
  );
}
