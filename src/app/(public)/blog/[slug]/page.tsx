import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Tag,
  BookOpen,
} from "lucide-react";
import {
  getBlogBySlug,
  getBlogs,
  getBlogImageUrl,
} from "@/lib/api/blog";
import {
  BlogCard,
  BlogShareButton,
  BlogKeyTakeaways,
  BlogArticleBody,
  BlogMarketplaceBanner,
} from "@/components/blog";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

interface BlogPostDetailPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate dynamic SEO Metadata for each blog post on the server.
 */
export async function generateMetadata({
  params,
}: BlogPostDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getBlogBySlug(slug)) || (await getBlogBySlug(decodeURIComponent(slug)));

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
  const post = (await getBlogBySlug(slug)) || (await getBlogBySlug(decodeURIComponent(slug)));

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
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-slate-50/40 dark:bg-gray-950 text-slate-900 dark:text-gray-100 py-8 sm:py-12 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. Minimalist Top Breadcrumb & Category */}
        <nav aria-label="ব্রেডক্রাম্ব" className="flex items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            সকল ব্লগে ফিরে যান
          </Link>

          <Link
            href={`/blog?category=${post.categorySlug}`}
            className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors border border-emerald-100 dark:border-emerald-800"
          >
            {post.category}
          </Link>
        </nav>

        {/* 2. Unified Article Header: Left Image + Right Content */}
        <header className="bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Column: Featured Image with Padding & Rounded Frame */}
          <div className="lg:col-span-5 p-3.5 sm:p-4 lg:p-5 flex items-center justify-center">
            <div className="relative w-full h-64 sm:h-80 lg:h-full min-h-60 sm:min-h-72 lg:min-h-80 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 dark:bg-gray-800 shadow-2xs">
              <Image
                src={getBlogImageUrl(post.image)}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              {/* Category badge overlay on image */}
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-700 text-white shadow-xs">
                  {post.category}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Article Details */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-gray-400">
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

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {post.title}
              </h1>

              {post.subtitle && (
                <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm lg:text-base leading-relaxed">
                  {post.subtitle}
                </p>
              )}
            </div>

            {/* Author Byline & Share Button */}
            <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-gray-700 shadow-2xs">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                    {post.author.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400">
                    {post.author.role}
                  </p>
                </div>
              </div>

              <BlogShareButton title={post.title} />
            </div>
          </div>
        </header>

        {/* 4. Key Highlights (Takeaways) */}
        <BlogKeyTakeaways takeaways={post.keyTakeaways} />

        {/* 5. Main Article Body */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-gray-800 shadow-2xs">
          {post.sections && post.sections.length > 0 ? (
            <BlogArticleBody sections={post.sections} />
          ) : post.content ? (
            <div className="prose prose-emerald dark:prose-invert max-w-none text-slate-700 dark:text-gray-200 leading-relaxed space-y-4 whitespace-pre-line text-sm sm:text-base">
              {post.content}
            </div>
          ) : null}

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-gray-400 flex items-center gap-1 mr-1">
                <Tag className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> ট্যাগসমূহ:
              </span>
              {post.tags.map((tag, i) => (
                <Link
                  key={i}
                  href={`/blog?q=${encodeURIComponent(tag)}`}
                  className="text-xs bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-700 dark:hover:text-emerald-400 px-3 py-1 rounded-full font-medium transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* Author Footer Sign-off Card */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 bg-slate-50/60 dark:bg-gray-900/60 rounded-xl p-4 sm:p-5 flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-gray-700 shadow-2xs">
              <Image
                src={post.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                alt={post.author?.name || "লেখক"}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {post.author?.name || "অ্যাগ্রোমার্ট টিম"}
              </h4>
              <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
                {post.author?.role || "কৃষি জ্ঞান ও গবেষণা বিভাগ"} • অ্যাগ্রোমার্ট
              </p>
            </div>
          </div>
        </div>

        {/* 6. Marketplace Interconnect Banner (Shared Reusable Component) */}
        <BlogMarketplaceBanner />

        {/* 7. Related Articles (Using Reusable BlogCard) */}
        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-heading" className="space-y-5 pt-8 border-t border-gray-200 dark:border-gray-800">
            <h2 id="related-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              আরও কৃষি আর্টিকেল পড়ুন
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPosts.map((related) => (
                <BlogCard key={related.id || related._id} post={related} variant="default" />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
