'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  X,
  Upload,
  Loader2,
  Package,
  AlertCircle,
  Save,
  Image as ImageIcon,
} from 'lucide-react';
import { IProduct, ProductFormData } from '@/types/Product';
import { ICategory } from '@/types/Category';
import { updateProduct, uploadProductImage } from '@/lib/api/product';
import { getCategories } from '@/lib/api/category';
import { getFileUrl } from '@/lib/api/auth';
import { Button } from '@/components/ui/Button';

interface AdminProductEditModalProps {
  isOpen: boolean;
  product: IProduct | null;
  onClose: () => void;
  onSaved: (updatedProduct?: IProduct) => void;
}

const resolvePreviewUrl = (url?: string) => {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('blob:') ||
    url.startsWith('data:')
  ) {
    return url;
  }
  return getFileUrl(url);
};

export default function AdminProductEditModal({
  isOpen,
  product,
  onClose,
  onSaved,
}: AdminProductEditModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [categories, setCategories] = useState<ICategory[]>([]);
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: 0,
    quantity: 0,
    category: '',
    subcategory: '',
    categoryId: undefined,
    subcategoryId: undefined,
    image: '',
    unit: 'কেজি',
  });
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load categories once when modal opens
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    getCategories()
      .then((res) => {
        if (active && Array.isArray(res.categories)) {
          setCategories(res.categories);
        }
      })
      .catch(() => {
        // Fallback categories will be used
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Populate form when product changes
  useEffect(() => {
    if (!isOpen || !product) return;
    setError(null);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: Number(product.price) || 0,
      quantity: Number(product.quantity) || 0,
      category: product.category || '',
      subcategory: product.subcategory || '',
      categoryId: product.categoryId ? String(product.categoryId) : undefined,
      subcategoryId: product.subcategoryId ? String(product.subcategoryId) : undefined,
      image: product.image || '',
      unit: product.unit || 'কেজি',
    });
    setPreviewUrl(resolvePreviewUrl(product.image));
  }, [isOpen, product]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen || !product) return null;

  const selectedCategoryObj = categories.find(
    (c) => c.name === formData.category || c._id === formData.categoryId
  );
  const subcategories = selectedCategoryObj?.subcategories || [];

  const handleCategoryChange = (value: string) => {
    const matched = categories.find((c) => c.name === value);
    setFormData((prev) => ({
      ...prev,
      category: value,
      categoryId: matched?._id,
      subcategory: '',
      subcategoryId: undefined,
    }));
  };

  const handleSubcategoryChange = (value: string) => {
    const matched = subcategories.find((s) => s.name === value);
    setFormData((prev) => ({
      ...prev,
      subcategory: value,
      subcategoryId: matched?._id,
    }));
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('অনুগ্রহ করে একটি সঠিক ছবি ফাইল (JPG, PNG, WEBP) নির্বাচন করুন।');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('ছবির সাইজ ৫ এমবি-এর কম হতে হবে।');
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setError(null);

    try {
      setUploadingImage(true);
      const fd = new FormData();
      fd.append('image', file);
      const res = await uploadProductImage(fd);
      const uploadedPath = res.image || res.url;
      setFormData((prev) => ({ ...prev, image: uploadedPath }));
      setPreviewUrl(resolvePreviewUrl(uploadedPath));
    } catch (err: any) {
      setError(err?.message || 'ছবি আপলোড করতে ব্যর্থ হয়েছে');
      setPreviewUrl(resolvePreviewUrl(formData.image));
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData((prev) => ({ ...prev, image: url }));
    setPreviewUrl(resolvePreviewUrl(url.trim()));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('পণ্যের নাম প্রদান করা আবশ্যক।');
      return;
    }
    if (!formData.description.trim()) {
      setError('পণ্যের বিবরণ প্রদান করা আবশ্যক।');
      return;
    }
    if (isNaN(Number(formData.price)) || Number(formData.price) < 0) {
      setError('সঠিক মূল্য প্রদান করুন।');
      return;
    }
    if (isNaN(Number(formData.quantity)) || Number(formData.quantity) < 0) {
      setError('সঠিক মজুতের পরিমাণ প্রদান করুন।');
      return;
    }

    try {
      setSubmitting(true);
      const payload: Partial<ProductFormData> = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        category: formData.category,
        subcategory: formData.subcategory || '',
        ...(formData.categoryId ? { categoryId: formData.categoryId } : {}),
        ...(formData.subcategoryId ? { subcategoryId: formData.subcategoryId } : {}),
        image: (formData.image || '').trim(),
        unit: formData.unit?.trim() || 'কেজি',
      };

      const res = await updateProduct(String(product._id), payload);
      onSaved(res?.product);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'পণ্য আপডেট করতে ব্যর্থ হয়েছে');
    } finally {
      setSubmitting(false);
    }
  };

  const categoryOptions = Array.from(
    new Set([
      ...categories.map((c) => c.name),
      ...(formData.category ? [formData.category] : []),
    ])
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-product-modal-title"
        className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="edit-product-modal-title"
                className="text-base font-bold text-gray-900 dark:text-white"
              >
                পণ্য আপডেট করুন
              </h2>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                আইডি: {String(product._id).slice(-6)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="মোডাল বন্ধ করুন"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Product Image Upload + URL */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200">
              পণ্যের ছবি
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="relative w-28 h-28 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shrink-0 flex items-center justify-center">
                {previewUrl ? (
                  <Image
                    width={112}
                    height={112}
                    src={previewUrl}
                    alt={formData.name || 'Product preview'}
                    className="w-full h-full object-cover"
                    onError={() => setPreviewUrl('')}
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                )}
                {uploadingImage && (
                  <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  </div>
                )}
              </div>

              <div className="flex-1 w-full space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingImage || submitting}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
                  >
                    {uploadingImage ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploadingImage ? 'আপলোড হচ্ছে...' : 'নতুন ছবি আপলোড করুন'}</span>
                  </button>

                  {formData.image && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, image: '' }));
                        setPreviewUrl('');
                      }}
                      className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      ছবি সরান
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  placeholder="অথবা ছবির URL দিন (https://... বা /uploads/...)"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
              পণ্যের নাম (টাইটেল) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="পণ্যের নাম লিখুন"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
              পণ্যের বিবরণ (ডেসক্রিপশন) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={4}
              required
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="পণ্যের বিস্তারিত বিবরণ লিখুন"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 resize-y"
            />
          </div>

          {/* Price, Quantity, Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                মূল্য (৳) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min={0}
                step="any"
                required
                value={formData.price}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))
                }
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                মজুত পরিমাণ <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min={0}
                required
                value={formData.quantity}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, quantity: Number(e.target.value) }))
                }
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                একক (Unit)
              </label>
              <select
                value={formData.unit || 'কেজি'}
                onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 cursor-pointer"
              >
                <option value="কেজি">কেজি</option>
                <option value="টি">টি</option>
                <option value="প্যাকেট">প্যাকেট</option>
              </select>
            </div>
          </div>

          {/* Category & Subcategory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                ক্যাটাগরি <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              >
                {categoryOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-200 mb-1.5">
                সাব-ক্যাটাগরি
              </label>
              {subcategories.length > 0 ? (
                <select
                  value={formData.subcategory || ''}
                  onChange={(e) => handleSubcategoryChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                >
                  <option value="">নির্বাচন করুন (ঐচ্ছিক)</option>
                  {subcategories.map((sub) => (
                    <option key={sub._id} value={sub.name}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={formData.subcategory || ''}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, subcategory: e.target.value }))
                  }
                  placeholder="ঐচ্ছিক"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              )}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
              className="px-4 py-2 text-xs sm:text-sm rounded-xl cursor-pointer"
            >
              বাতিল
            </Button>
            <Button
              type="submit"
              disabled={submitting || uploadingImage}
              className="px-5 py-2 text-xs sm:text-sm rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>আপডেট হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>পরিবর্তন সংরক্ষণ করুন</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
