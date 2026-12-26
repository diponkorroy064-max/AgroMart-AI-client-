import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsView } from "@/components/products/ProductsView";
import { CardGridSkeleton } from "@/components/ui/Skeleton";
import { getAllProducts } from "@/lib/api/product";
import { getCategories } from "@/lib/api/category";
import { IProduct } from "@/types/Product";
import { ICategory } from "@/types/Category";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "সকল কৃষি পণ্য ও উপকরণ | AgroMart AI",
  description:
    "স্থানীয় বিশ্বস্ত কৃষক ও খামারিদের থেকে তাজা ফসল, উন্নত জাতের বীজ, সুষম সার ও আধুনিক কৃষি যন্ত্রপাতি সরাসরি সংগ্রহ করুন।",
  openGraph: {
    title: "সকল কৃষি পণ্য ও উপকরণ | AgroMart AI",
    description: "আধুনিক ডিজিটাল কৃষি মার্কেটপ্লেস AgroMart AI থেকে তাজা পণ্য কিনুন।",
    type: "website",
  },
};

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    subcategory?: string;
    search?: string;
    q?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || params.q || "";
  const category = params.category || "";
  const subcategory = params.subcategory || "";
  const sort = params.sort || "";
  const page = Math.max(1, Number(params.page) || 1);

  let initialProducts: IProduct[] = [];
  let initialTotal = 0;
  let initialTotalPages = 1;
  let initialCategories: ICategory[] = [];

  try {
    const [productsRes, categoriesRes] = await Promise.all([
      getAllProducts({
        search,
        category: category === "All" ? "" : category,
        subcategory: subcategory === "All" ? "" : subcategory,
        sort,
        page,
        limit: 15,
      }).catch(() => null),
      getCategories({ status: "active" }).catch(() => null),
    ]);

    if (productsRes?.products) {
      initialProducts = productsRes.products;
      initialTotal = productsRes.total || productsRes.products.length;
      initialTotalPages = productsRes.totalPages || 1;
    }

    if (categoriesRes?.categories && Array.isArray(categoriesRes.categories)) {
      initialCategories = categoriesRes.categories;
    }
  } catch (err) {
    console.warn("SSR fetch error on /products:", err);
  }

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Minimalist Header */}
        <header className="mb-8 sm:mb-10 border-b border-gray-200 dark:border-gray-800 pb-8 sm:pb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-3 border border-emerald-100 dark:border-emerald-900">
            মার্কেটপ্লেস
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            সকল কৃষি পণ্য ও উপকরণ
          </h1>
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-3xl">
            স্থানীয় বিশ্বস্ত কৃষক ও খামারিদের থেকে উন্নত জাতের বীজ, সুষম সার, বালাইনাশক ও আধুনিক কৃষি যন্ত্রপাতি সরাসরি সংগ্রহ করুন।
          </p>
        </header>

        {/* SSR-Hydrated Products Catalog View */}
        <Suspense fallback={<CardGridSkeleton count={10} />}>
          <ProductsView
            initialProducts={initialProducts}
            initialTotal={initialTotal}
            initialTotalPages={initialTotalPages}
            initialCategories={initialCategories}
          />
        </Suspense>
      </main>
    </div>
  );
}
