import Link from "next/link";

interface BlogEditorialHeroProps {
  featuredSlug?: string;
}

export function BlogEditorialHero({ featuredSlug }: BlogEditorialHeroProps) {
  const exploreHref = featuredSlug ? `/blog/${featuredSlug}` : "#latest-posts";

  return (
    <section
      aria-label="ব্লগ স্বাগতম ব্যানার"
      className="relative overflow-hidden bg-[#e8f4f1] dark:bg-emerald-950/35 border border-emerald-100/80 dark:border-emerald-900/50 rounded-md px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 transition-colors"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Text */}
        <div className="lg:col-span-7 max-w-xl">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] mb-4">
            স্বাগতম অ্যাগ্রোমার্ট
            <br />
            <span className="text-emerald-700 dark:text-emerald-400">
              কৃষি ব্লগ
            </span>
            -এ।
          </h1>

          <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-7 max-w-md">
            বৈজ্ঞানিক পদ্ধতিতে চাষাবাদ, রোগবালাই দমন, সুষম সার প্রয়োগ ও আধুনিক
            খামার ব্যবস্থাপনার নির্ভরযোগ্য নিবন্ধ ও পরামর্শ।
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={exploreHref}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-sm bg-slate-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors duration-200"
            >
              আরও জানুন
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-sm border border-emerald-600/60 dark:border-emerald-400/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-colors duration-200"
            >
              অ্যাকাউন্ট খুলুন
            </Link>
          </div>
        </div>

        {/* Right Editorial Flat Illustration */}
        <div className="lg:col-span-5 hidden sm:flex items-center justify-center lg:justify-end">
          <svg
            viewBox="0 0 420 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[360px] lg:max-w-[400px] h-auto select-none"
            aria-hidden="true"
          >
            {/* Soft background hill shapes */}
            <path
              d="M20 230C60 155 155 140 235 190C290 130 370 135 405 230H20Z"
              className="fill-emerald-200/70 dark:fill-emerald-900/50"
            />
            <path
              d="M110 230C160 165 270 160 365 230H110Z"
              className="fill-teal-200/60 dark:fill-teal-900/40"
            />

            {/* Floating soft sun / circle */}
            <circle
              cx="315"
              cy="68"
              r="34"
              className="fill-amber-300/80 dark:fill-amber-400/70"
            />
            <circle
              cx="315"
              cy="68"
              r="46"
              className="stroke-amber-300/40 dark:stroke-amber-400/30"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            {/* Editorial article card / mailbox motif */}
            <rect
              x="76"
              y="76"
              width="136"
              height="108"
              rx="10"
              className="fill-white dark:fill-gray-900 stroke-slate-200 dark:stroke-gray-700"
              strokeWidth="2"
            />
            <rect
              x="92"
              y="92"
              width="62"
              height="38"
              rx="4"
              className="fill-emerald-500/85 dark:fill-emerald-500/75"
            />
            {/* Leaf inside mini image */}
            <path
              d="M115 119C115 108 124 102 133 102C133 112 126 119 115 119Z"
              className="fill-white/90"
            />
            <rect
              x="166"
              y="94"
              width="32"
              height="6"
              rx="3"
              className="fill-slate-800 dark:fill-gray-200"
            />
            <rect
              x="166"
              y="106"
              width="26"
              height="5"
              rx="2.5"
              className="fill-slate-300 dark:fill-gray-600"
            />
            <rect
              x="166"
              y="117"
              width="30"
              height="5"
              rx="2.5"
              className="fill-slate-300 dark:fill-gray-600"
            />
            <rect
              x="92"
              y="142"
              width="104"
              height="6"
              rx="3"
              className="fill-slate-800/80 dark:fill-gray-300"
            />
            <rect
              x="92"
              y="155"
              width="82"
              height="5"
              rx="2.5"
              className="fill-slate-300 dark:fill-gray-600"
            />
            <rect
              x="92"
              y="166"
              width="58"
              height="5"
              rx="2.5"
              className="fill-emerald-400/70"
            />

            {/* Floating secondary card */}
            <rect
              x="232"
              y="118"
              width="118"
              height="74"
              rx="10"
              className="fill-white dark:fill-gray-900 stroke-slate-200 dark:stroke-gray-700"
              strokeWidth="2"
            />
            <circle
              cx="256"
              cy="144"
              r="11"
              className="fill-emerald-100 dark:fill-emerald-900"
            />
            <path
              d="M251 146C251 140 256 137 261 137C261 143 257 146 251 146Z"
              className="fill-emerald-600 dark:fill-emerald-400"
            />
            <rect
              x="275"
              y="136"
              width="58"
              height="6"
              rx="3"
              className="fill-slate-800 dark:fill-gray-200"
            />
            <rect
              x="275"
              y="148"
              width="42"
              height="5"
              rx="2.5"
              className="fill-slate-300 dark:fill-gray-600"
            />
            <rect
              x="248"
              y="168"
              width="84"
              height="6"
              rx="3"
              className="fill-teal-300/70 dark:fill-teal-600/60"
            />

            {/* Stylized Plant Stem Left */}
            <path
              d="M52 230V172"
              className="stroke-emerald-700 dark:stroke-emerald-400"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M52 198C36 196 28 185 28 175C41 175 50 183 52 198Z"
              className="fill-emerald-500 dark:fill-emerald-500"
            />
            <path
              d="M52 184C68 182 76 171 76 161C63 161 54 169 52 184Z"
              className="fill-teal-500 dark:fill-teal-400"
            />

            {/* Stylized Sprout / Flower Right */}
            <path
              d="M362 230V182"
              className="stroke-emerald-800 dark:stroke-emerald-400"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M362 204C346 202 340 192 340 183C352 183 360 190 362 204Z"
              className="fill-emerald-600 dark:fill-emerald-500"
            />
            <circle
              cx="362"
              cy="176"
              r="9"
              className="fill-rose-400/90 dark:fill-rose-400/80"
            />
            <circle
              cx="362"
              cy="176"
              r="3.5"
              className="fill-amber-200"
            />

            {/* Ground baseline */}
            <line
              x1="20"
              y1="230"
              x2="400"
              y2="230"
              className="stroke-emerald-700/25 dark:stroke-emerald-400/30"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
