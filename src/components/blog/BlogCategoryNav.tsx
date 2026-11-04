import Link from "next/link";

interface CategoryItem {
  name: string;
  slug: string;
}

interface BlogCategoryNavProps {
  categories: CategoryItem[];
  activeCategory?: string;
  currentSearch?: string;
}

export function BlogCategoryNav({
  categories,
  activeCategory = "all",
  currentSearch = "",
}: BlogCategoryNavProps) {
  return (
    <nav aria-label="ব্লগ ক্যাটাগরি" className="w-full">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive =
            activeCategory === cat.slug ||
            (!activeCategory && cat.slug === "all");

          // Construct target URL preserving search query
          const params = new URLSearchParams();
          if (cat.slug !== "all") {
            params.set("category", cat.slug);
          }
          if (currentSearch.trim()) {
            params.set("q", currentSearch.trim());
          }
          const queryString = params.toString();
          const href = queryString ? `/blog?${queryString}` : "/blog";

          return (
            <Link
              key={cat.slug}
              href={href}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 shadow-2xs select-none ${
                isActive
                  ? "bg-emerald-600 dark:bg-emerald-600 text-white shadow-xs border border-emerald-500 dark:border-emerald-500"
                  : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50/80 dark:hover:bg-gray-800 border border-gray-200/80 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700/60"
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
