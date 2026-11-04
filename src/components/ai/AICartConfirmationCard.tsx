'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, ArrowRight, Package } from 'lucide-react';
import { AICartAction } from '@/types/ai';
import { useCart } from '@/contexts/CartContext';
import { IProduct } from '@/types/Product';

interface AICartConfirmationCardProps {
  cartAction: AICartAction;
}

export default function AICartConfirmationCard({ cartAction }: AICartConfirmationCardProps) {
  const { addToCart, state } = useCart();
  const [confirmed, setConfirmed] = useState(false);

  if (cartAction.type === 'view') {
    return (
      <div className="my-2.5 p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/90 dark:border-gray-700 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                আপনার শপিং কার্ট
              </h4>
              <p className="text-[11px] text-gray-500">
                বর্তমানে {state.items.length} টি সামগ্রী সংরক্ষিত রয়েছে
              </p>
            </div>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs"
          >
            <span>কার্ট দেখুন</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    );
  }

  const { product, quantity = 1, totalPrice } = cartAction;
  if (!product) return null;

  const handleConfirmAddToCart = () => {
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

    addToCart(cartProduct, quantity);
    setConfirmed(true);
  };

  return (
    <div className="my-3 p-4 rounded-2xl bg-linear-to-br from-emerald-50/70 via-teal-50/50 to-white dark:from-emerald-950/40 dark:to-gray-800 border border-emerald-300/80 dark:border-emerald-700/80 shadow-xs space-y-3">
      <div className="flex items-start gap-3">
        {/* Thumbnail */}
        <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-700 border border-emerald-200 dark:border-gray-600 overflow-hidden shrink-0 flex items-center justify-center">
          {product.image && product.image !== '/placeholder-product.png' ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <Package className="w-6 h-6 text-emerald-600" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            কার্টে যোগ করার জন্য নিশ্চিতকরণ প্রয়োজন
          </span>
          <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">
            {product.name}
          </h4>
          <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-300 mt-1">
            <span>
              পরিমাণ: <strong className="text-gray-900 dark:text-white">{quantity} {product.unit || 'প্যাকেট'}</strong>
            </span>
            <span>•</span>
            <span>
              মোট মূল্য:{' '}
              <strong className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                ৳ {(totalPrice || product.price * quantity).toLocaleString('bn-BD')}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-emerald-200/60 dark:border-gray-700/60">
        <button
          type="button"
          onClick={handleConfirmAddToCart}
          disabled={confirmed}
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer ${
            confirmed
              ? 'bg-emerald-800 text-white cursor-default'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
          }`}
        >
          {confirmed ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-200" />
              <span>কার্টে যুক্ত হয়েছে!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>কনফার্ম করে কার্টে যোগ করুন</span>
            </>
          )}
        </button>

        {confirmed && (
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-gray-700 border border-emerald-300 dark:border-gray-600 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 text-xs font-bold transition"
          >
            <span>কার্ট দেখুন ও চেকআউট করুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
