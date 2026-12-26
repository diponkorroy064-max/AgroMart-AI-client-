import Image from "next/image";
import Link from "next/link";
import { IProduct } from "@/types/Product";
import { getFileUrl } from "@/lib/api/auth";
import {
  ProductCardFavoriteButton,
  ProductCardQuickAdd,
} from "@/components/products/ProductCardActions";

interface ProductCardProps {
  product: IProduct;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const productId = String(product._id);
  const imageSrc = getFileUrl(product.image) || product.image || "/placeholder.png";
  const isLocalImage = imageSrc.includes("localhost") || imageSrc.includes("127.0.0.1");

  return (
    <div
      className={`group relative flex flex-col bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl border border-gray-200/80 dark:border-gray-800 overflow-hidden hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${className}`}
    >
      {/* Image area (link wrapped separately from favorite button for valid HTML) */}
      <div className="relative aspect-square w-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <Link
          href={`/products/${productId}`}
          aria-label={product.name}
          className="block relative w-full h-full"
        >
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            unoptimized={isLocalImage}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Stock Availability Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 pointer-events-none">
          {product.isExpired ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-600/90 text-white backdrop-blur-xs shadow-xs">
              মেয়াদ শেষ
            </span>
          ) : (product.quantity || 0) <= 0 ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-600/90 text-white backdrop-blur-xs shadow-xs">
              স্টক শেষ
            </span>
          ) : (product.quantity || 0) <= (product.lowStockThreshold || 5) ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/95 text-white backdrop-blur-xs shadow-xs">
              স্বল্প স্টক: {product.quantity}
            </span>
          ) : null}
        </div>

        {/* Floating Favorite Toggle (sibling outside Link) */}
        <div className="absolute top-2 right-2 z-10">
          <ProductCardFavoriteButton productId={productId} />
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-3.5 flex flex-col justify-between grow gap-2">
        <div className="space-y-1 min-w-0">
          {product.category && (
            <span className="inline-block text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 truncate max-w-full">
              {product.category}
            </span>
          )}

          <Link href={`/products/${productId}`} className="block">
            <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-gray-100 dark:border-gray-800/80">
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-400 leading-tight">
              ৳ {Number(product.price || 0).toLocaleString("bn-BD")}
              <span className="text-[10px] font-normal text-gray-400 ml-0.5">
                /{product.unit || "কেজি"}
              </span>
            </p>
            {(product.quantity || 0) > 0 && !product.isExpired && (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                স্টকে আছে
              </span>
            )}
          </div>

          <ProductCardQuickAdd product={product} />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
