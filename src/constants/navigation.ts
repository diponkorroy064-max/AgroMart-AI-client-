import { Home, Package, BookOpen, Info, PhoneCall, Bot } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  isAi?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { title: "হোম", href: "/", icon: Home },
  { title: "পণ্যসমূহ", href: "/products", icon: Package },
  { title: "কৃষি ব্লগ ও টিপস", href: "/blog", icon: BookOpen },
  { title: "আমাদের সম্পর্কে", href: "/about", icon: Info },
  { title: "যোগাযোগ", href: "/contact", icon: PhoneCall },
];

export const ROLE_NAMES_BN: Record<string, string> = {
  farmer: "কৃষক",
  seller: "বিক্রেতা",
  admin: "অ্যাডমিন",
};

export const getRoleNameInBangla = (role?: string): string => {
  if (!role) return "ব্যবহারকারী";
  return ROLE_NAMES_BN[role] || "ব্যবহারকারী";
};

export const SITE_HOTLINE = "০১৯৮৮৮৮৩১০২";
export const SITE_HOTLINE_HOURS = "সকাল ৯টা – রাত ৮টা";

/**
 * Formats a full name into abbreviated short form for compact UI
 * e.g. "Diponkor Roy" -> "D. Roy"
 */
export const formatShortName = (fullName?: string | null): string => {
  if (!fullName) return "";
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) {
    return fullName;
  }
  const lastPart = parts[parts.length - 1];
  const initials = parts
    .slice(0, parts.length - 1)
    .map((p) => {
      const clean = p.replace(/\./g, "");
      return clean ? `${clean.charAt(0).toUpperCase()}.` : "";
    })
    .filter(Boolean);

  return initials.length > 0 ? `${initials.join(" ")} ${lastPart}` : fullName;
};
