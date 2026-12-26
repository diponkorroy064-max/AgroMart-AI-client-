import Link from "next/link";
import { Leaf, Mail, Phone, MapPin, ShieldCheck, Truck } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

export default function Footer() {
  return (
    <footer className="relative w-full bg-gray-950 text-gray-300 border-t border-emerald-900/50 transition-colors">
      {/* Subtle Emerald-to-Amber Top Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-emerald-600 via-teal-500 to-amber-500"
      />

      {/* Top */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo & About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                <Leaf className="h-5 w-5 text-emerald-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                AgroMart <span className="text-emerald-400">AI</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-7 text-xs sm:text-sm max-w-sm">
              অ্যাগ্রোমার্ট একটি স্মার্ট কৃষি মার্কেটপ্লেস যা কৃষক, বিক্রেতা ও ক্রেতাদের সরাসরি সংযুক্ত করে। ন্যায্যমূল্যে খাঁটি বীজ, সার, কীটনাশক ও আধুনিক খামার সরঞ্জাম কিনুন নিরাপদে।
            </p>

            {/* Trust Pills */}
            <div className="flex flex-wrap gap-2 mt-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/70 text-emerald-300 text-[11px] font-semibold">
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                ৬৪ জেলায় ডেলিভারি
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/70 text-emerald-300 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                ক্যাশ অন ডেলিভারি
              </span>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <Link
                href="#"
                aria-label="Facebook"
                className="bg-white/5 border border-white/10 text-gray-300 p-2.5 rounded-full hover:bg-emerald-600 hover:border-emerald-500 hover:text-white transition"
              >
                <FaFacebook size={16} />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="bg-white/5 border border-white/10 text-gray-300 p-2.5 rounded-full hover:bg-pink-600 hover:border-pink-500 hover:text-white transition"
              >
                <BsInstagram size={16} />
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="bg-white/5 border border-white/10 text-gray-300 p-2.5 rounded-full hover:bg-sky-500 hover:border-sky-400 hover:text-white transition"
              >
                <BsTwitter size={16} />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="bg-white/5 border border-white/10 text-gray-300 p-2.5 rounded-full hover:bg-blue-700 hover:border-blue-600 hover:text-white transition"
              >
                <LiaLinkedin size={16} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-white tracking-wide">
              প্রয়োজনীয় লিঙ্ক
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  হোম পেজ
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-emerald-400 transition-colors">
                  সকল কৃষি পণ্য
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald-400 transition-colors">
                  কৃষি ব্লগ ও টিপস
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors">
                  যোগাযোগ ও সহায়তা
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-white tracking-wide">
              মার্কেটপ্লেস
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
              <li>
                <Link href="/products" className="hover:text-emerald-400 transition-colors">
                  পণ্য ব্রাউজ করুন
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-emerald-400 transition-colors">
                  বিক্রেতা হিসেবে যোগ দিন
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-emerald-400 transition-colors">
                  ব্যবহারকারী লগইন
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-emerald-400 transition-colors">
                  শপিং কার্ট
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-white tracking-wide">
              অফিস ও যোগাযোগ
            </h3>

            <div className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <span>সাভার ক্যান্টনমেন্ট, আশুলিয়া, ঢাকা-১৩৪৪, বাংলাদেশ</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="text-emerald-400 shrink-0" size={16} />
                <span>০১৯৮৮৮৮৩১০২ (সকাল ৯টা - রাত ৮টা)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="text-emerald-400 shrink-0" size={16} />
                <span>support@agromart.ai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} AgroMart AI। সর্বস্বত্ব সংরক্ষিত।</p>

          <div className="flex flex-wrap justify-center gap-6 mt-3 md:mt-0">
            <Link href="#" className="hover:text-emerald-400 transition-colors">
              গোপনীয়তা নীতি
            </Link>
            <Link href="#" className="hover:text-emerald-400 transition-colors">
              শর্তাবলী
            </Link>
            <Link href="/contact" className="hover:text-emerald-400 transition-colors">
              সহায়তা কেন্দ্র
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
