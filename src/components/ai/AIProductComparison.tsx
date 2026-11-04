'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, ExternalLink, Scale, CheckCircle2, XCircle } from 'lucide-react';
import { ProductComparisonItem } from '@/types/ai';
import { useCart } from '@/contexts/CartContext';
import { IProduct } from '@/types/Product';

interface AIProductComparisonProps {
  comparison: {
    title: string;
    items: ProductComparisonItem[];
  };
}

export default function AIProductComparison({ comparison }: AIProductComparisonProps) {
  const { addToCart } = useCart();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAddToCart = (item: ProductComparisonItem) => {
    const product: IProduct = {
      _id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      quantity: item.stock,
      category: item.category,
      image: item.image,
      unit: item.unit,
      seller: {
        _id: '',
        name: item.seller,
      },
    };

    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 2500);
  };

  const { title, items } = comparison;

  if (!items || items.length === 0) return null;

  return (
    <div className="my-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/90 dark:border-gray-700/80 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-linear-to-r from-emerald-50 via-teal-50 to-green-50 dark:from-emerald-950/60 dark:to-teal-950/40 border-b border-gray-200/80 dark:border-gray-700/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
            <Scale className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
            {title || 'পণ্যসমূহের তুলনামূলক বিশ্লেষণ'}
          </h4>
        </div>
        <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-white/80 dark:bg-gray-800 px-2 py-0.5 rounded-full border border-emerald-200/60">
          {items.length} টি পণ্য
        </span>
      </div>

      {/* Comparison Grid / Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[500px] p-3 grid grid-cols-1 divide-y divide-gray-100 dark:divide-gray-800">
          {/* Attributes Matrix */}
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-gray-200/80 dark:border-gray-700">
                <th className="py-2.5 px-3 text-gray-500 dark:text-gray-400 font-semibold w-1/4">
                  তুলনামূলক বিবরণ
                </th>
                {items.map((item) => (
                  <th key={item.id} className="py-2.5 px-3 font-bold text-gray-900 dark:text-white">
                    <div className="space-y-1">
                      <p className="line-clamp-2">{item.name}</p>
                      <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800">
                        {item.category}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {/* Price & Unit */}
              <tr>
                <td className="py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400">
                  মূল্য ও একক
                </td>
                {items.map((item) => (
                  <td key={item.id} className="py-2.5 px-3">
                    <span className="text-sm font-black text-emerald-700 dark:text-emerald-400">
                      ৳ {item.price.toLocaleString('bn-BD')}
                    </span>
                    <span className="text-[11px] text-gray-400 block">
                      প্রতি {item.unit || 'প্যাকেট'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Stock Status */}
              <tr>
                <td className="py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400">
                  মজুদ ও প্রাপ্যতা
                </td>
                {items.map((item) => {
                  const inStock = item.stock > 0;
                  return (
                    <td key={item.id} className="py-2.5 px-3">
                      <div className="flex items-center gap-1.5">
                        {inStock ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-500" />
                        )}
                        <span className="font-semibold text-gray-800 dark:text-gray-200">
                          {item.stockStatus}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Seller / Supplier */}
              <tr>
                <td className="py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400">
                  বিক্রেতা / সরবরাহকারী
                </td>
                {items.map((item) => (
                  <td key={item.id} className="py-2.5 px-3 text-gray-700 dark:text-gray-300 font-medium">
                    {item.seller || 'তথ্য উপলব্ধ নয়'}
                  </td>
                ))}
              </tr>

              {/* Description / Features */}
              <tr>
                <td className="py-2.5 px-3 font-semibold text-gray-500 dark:text-gray-400">
                  বিবরণ ও বৈশিষ্ট্য
                </td>
                {items.map((item) => (
                  <td key={item.id} className="py-2.5 px-3 text-gray-600 dark:text-gray-400 leading-relaxed text-[11px]">
                    {item.description || 'তথ্য উপলব্ধ নয়'}
                  </td>
                ))}
              </tr>

              {/* Actions */}
              <tr>
                <td className="py-3 px-3 font-semibold text-gray-500 dark:text-gray-400">
                  পদক্ষেপ
                </td>
                {items.map((item) => {
                  const isAdded = !!addedIds[item.id];
                  const inStock = item.stock > 0;

                  return (
                    <td key={item.id} className="py-3 px-3">
                      <div className="flex flex-col sm:flex-row gap-1.5">
                        <Link
                          href={`/products/${item.id}`}
                          className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-emerald-600 hover:text-emerald-700 text-[11px] font-semibold transition"
                        >
                          <span>বিস্তারিত</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>

                        <button
                          type="button"
                          disabled={!inStock}
                          onClick={() => handleAddToCart(item)}
                          className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer shadow-2xs ${!inStock
                              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                              : isAdded
                                ? 'bg-emerald-700 text-white'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>যোগ হয়েছে</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-3 h-3" />
                              <span>কার্টে নিন</span>
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
