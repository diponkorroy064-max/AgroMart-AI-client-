import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 dark:bg-gray-950 text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800 transition-colors">
      {/* Top */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo & About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                AgroMart <span className="text-emerald-600 dark:text-emerald-400">AI</span>
              </h2>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-7 text-xs sm:text-sm max-w-sm">
              অ্যাগ্রোমার্ট একটি স্মার্ট কৃষি মার্কেটপ্লেস যা কৃষক, বিক্রেতা ও ক্রেতাদের সরাসরি সংযুক্ত করে। ন্যায্যমূল্যে খাঁটি বীজ, সার, কীটনাশক ও আধুনিক খামার সরঞ্জাম কিনুন নিরাপদে।
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <Link
                href="#"
                aria-label="Facebook"
                className="bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-gray-200 p-2.5 rounded-full hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 transition shadow-2xs"
              >
                <FaFacebook size={18} />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-gray-200 p-2.5 rounded-full hover:bg-pink-600 hover:text-white dark:hover:bg-pink-600 transition shadow-2xs"
              >
                <BsInstagram size={18} />
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-gray-200 p-2.5 rounded-full hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 transition shadow-2xs"
              >
                <BsTwitter size={18} />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-gray-200 p-2.5 rounded-full hover:bg-blue-700 hover:text-white dark:hover:bg-blue-700 transition shadow-2xs"
              >
                <LiaLinkedin size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-gray-900 dark:text-white tracking-wide">
              প্রয়োজনীয় লিঙ্ক
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  হোম পেজ
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  সকল কৃষি পণ্য
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  কৃষি ব্লগ ও টিপস
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  যোগাযোগ ও সহায়তা
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-gray-900 dark:text-white tracking-wide">
              মার্কেটপ্লেস
            </h3>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/products" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  পণ্য ব্রাউজ করুন
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  বিক্রেতা হিসেবে যোগ দিন
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  ব্যবহারকারী লগইন
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  শপিং কার্ট
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-4 sm:mb-5 text-gray-900 dark:text-white tracking-wide">
              অফিস ও যোগাযোগ
            </h3>

            <div className="space-y-3.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" size={16} />
                <span>সাভার ক্যান্টনমেন্ট, আশুলিয়া, ঢাকা-১৩৪৪, বাংলাদেশ</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="text-emerald-600 dark:text-emerald-400 shrink-0" size={16} />
                <span>০১৯৮৮৮৮৩১০২ (সকাল ৯টা - রাত ৮টা)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="text-emerald-600 dark:text-emerald-400 shrink-0" size={16} />
                <span>support@agromart.ai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} AgroMart AI। সর্বস্বত্ব সংরক্ষিত।</p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <Link href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              গোপনীয়তা নীতি (Privacy Policy)
            </Link>
            <Link href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              শর্তাবলী (Terms & Conditions)
            </Link>
            <Link href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              সহায়তা কেন্দ্র
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
