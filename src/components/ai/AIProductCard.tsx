'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, ExternalLink, Package, Store } from 'lucide-react';
import { AIShoppingProduct } from '@/types/ai';
import { useCart } from '@/contexts/CartContext';
import { IProduct } from '@/types/Product';
import { getFileUrl } from '@/lib/api/auth';

interface AIProductCardProps {
  product: AIShoppingProduct;
}

export default function AIProductCard({ product }: AIProductCardProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    // Convert to IProduct compatible structure
    const cartProduct: IProduct = {
      _id: product._id,
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: product.quantity,
      category: product.category,
      subcategory: product.subcategory,
      image: product.image,
      unit: product.unit,
      seller: {
        _id: '',
        name: product.sellerName || 'এগ্রো ডিলার',
      },
    };

    addToCart(cartProduct, 1);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2500);
  };

  return (
    <div className="group rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/90 dark:border-gray-700 p-3 shadow-xs hover:border-emerald-500/80 hover:shadow-md transition-all flex flex-col justify-between min-w-[210px] max-w-[260px] shrink-0">
      <div>
        {/* Product Image */}
        <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700/60 mb-2.5">
          {product.image && product.image !== '/placeholder-product.png' ? (
            <img
              src={getFileUrl(product.image)}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={(e) => {
                // Fallback on broken image
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Package className="w-8 h-8 opacity-60" />
            </div>
          )}

          {/* Category Chip */}
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-950/75 text-emerald-100 text-[10px] font-semibold backdrop-blur-xs">
            {product.category}
          </span>

          {/* Stock Chip */}
          <span
            className={`absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-xs ${
              product.inStock
                ? 'bg-emerald-600/90 text-white'
                : 'bg-rose-600/90 text-white'
            }`}
          >
            {product.inStock ? `স্টকে আছে (${product.availableStock})` : 'স্টক শেষ'}
          </span>
        </div>

        {/* Product Meta */}
        <div className="space-y-1">
          <Link
            href={`/products/${product._id}`}
            className="block text-xs sm:text-sm font-bold text-gray-900 dark:text-white line-clamp-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            title={product.name}
          >
            {product.name}
          </Link>

          {product.sellerName && (
            <div className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400">
              <Store className="w-3 h-3 text-emerald-600 shrink-0" />
              <span className="truncate">{product.sellerName}</span>
            </div>
          )}

          <p className="text-[11px] text-gray-400 dark:text-gray-500 line-clamp-2">
            {product.description || 'উন্নত মানের কৃষি সামগ্রী।'}
          </p>
        </div>
      </div>

      {/* Price & Actions */}
      <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-700/60 space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-400">
            ৳ {product.price.toLocaleString('bn-BD')}
          </span>
          <span className="text-[10px] text-gray-400">প্রতি {product.unit || 'প্যাকেট'}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <Link
            href={`/products/${product._id}`}
            className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-emerald-600 hover:text-emerald-700 text-[11px] font-semibold transition"
          >
            <span>বিস্তারিত</span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-bold transition shadow-2xs cursor-pointer ${
              !product.inStock
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3 h-3" />
                <span>যোগ হয়েছে!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3 h-3" />
                <span>কার্টে নিন</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
