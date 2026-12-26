"use client";

import React, { useEffect, useState } from "react";
import { Heart, ShoppingCart, Check, Loader2 } from "lucide-react";
import { IProduct } from "@/types/Product";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { toggleFavorite, checkIsFavorite } from "@/lib/api/favorite";

interface ProductCardFavoriteButtonProps {
  productId: string;
}

export function ProductCardFavoriteButton({ productId }: ProductCardFavoriteButtonProps) {
  const { user, token } = useAuth();
  const { showToast } = useToast();
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (token && productId) {
      checkIsFavorite(productId, token)
        .then((fav) => {
          if (mounted) setIsFav(fav);
        })
        .catch(() => {
          if (mounted) setIsFav(false);
        });
    } else {
      setIsFav(false);
    }
    return () => {
      mounted = false;
    };
  }, [token, productId]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!token || !user) {
      showToast("পছন্দের তালিকায় যোগ করতে অনুগ্রহ করে লগইন করুন।", "info");
      return;
    }

    if (loading) return;

    try {
      setLoading(true);
      const res = await toggleFavorite(productId, token);
      setIsFav(res.isFavorite);
      showToast(
        res.message || (res.isFavorite ? "পছন্দের তালিকায় যোগ হয়েছে" : "পছন্দের তালিকা থেকে সরানো হয়েছে"),
        res.isFavorite ? "success" : "info"
      );
    } catch (err: any) {
      showToast(err?.message || "পছন্দ আপডেট করতে সমস্যা হয়েছে", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading}
      aria-label={isFav ? "পছন্দের তালিকা থেকে সরান" : "পছন্দের তালিকায় যোগ করুন"}
      title={isFav ? "পছন্দের তালিকা থেকে সরান" : "পছন্দের তালিকায় যোগ করুন"}
      className={`p-1.5 sm:p-2 rounded-full backdrop-blur-md border shadow-xs transition-all duration-200 cursor-pointer ${
        isFav
          ? "bg-white/95 dark:bg-gray-900/90 text-rose-500 border-rose-200 dark:border-rose-800 scale-105"
          : "bg-white/85 dark:bg-gray-900/80 text-gray-500 dark:text-gray-300 border-gray-200/70 dark:border-gray-700/70 hover:text-rose-500 hover:bg-white dark:hover:bg-gray-900"
      }`}
    >
      {loading ? (
        <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin text-rose-500" />
      ) : (
        <Heart
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform ${
            isFav ? "fill-rose-500 text-rose-500" : ""
          }`}
        />
      )}
    </button>
  );
}

interface ProductCardQuickAddProps {
  product: IProduct;
}

export function ProductCardQuickAdd({ product }: ProductCardQuickAddProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [added, setAdded] = useState(false);

  const isUnavailable = Boolean(product.isExpired) || (product.quantity || 0) <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isUnavailable) return;

    addToCart(product, 1);
    setAdded(true);
    showToast(`"${product.name}" কার্টে যোগ করা হয়েছে`, "success");
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={isUnavailable}
      aria-label={isUnavailable ? "স্টক নেই" : "কার্টে যোগ করুন"}
      title={isUnavailable ? "স্টক শেষ" : "দ্রুত কার্টে যোগ করুন"}
      className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all duration-200 cursor-pointer shrink-0 active:scale-95 ${
        isUnavailable
          ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
          : added
          ? "bg-emerald-700 text-white shadow-xs"
          : "bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white dark:bg-emerald-950/60 dark:hover:bg-emerald-600 dark:text-emerald-300 dark:hover:text-white border border-emerald-200/80 dark:border-emerald-800"
      }`}
    >
      {added ? (
        <>
          <Check className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">যোগ হয়েছে</span>
        </>
      ) : (
        <>
          <ShoppingCart className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">কার্টে নিন</span>
        </>
      )}
    </button>
  );
}
