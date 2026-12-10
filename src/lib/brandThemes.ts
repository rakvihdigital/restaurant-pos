import { BrandTheme } from "@/types/pos";

export interface ThemeTokens {
  label: string;
  heroBg: string;
  badgeBg: string;
  accentBtn: string;
  accentSoft: string;
  accentText: string;
  ringColor: string;
  swatch: string;
}

export const BRAND_THEMES: Record<BrandTheme, ThemeTokens> = {
  crimson: {
    label: "Royal Crimson (Fine Dine)",
    heroBg: "bg-gradient-to-br from-[#1A090D] via-[#2C0B14] to-[#0F172A]",
    badgeBg: "bg-rose-500/20 text-rose-200 border border-rose-400/30",
    accentBtn: "bg-brand-600 hover:bg-brand-700 text-white",
    accentSoft: "bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white",
    accentText: "text-brand-600",
    ringColor: "border-brand-500",
    swatch: "bg-brand-600",
  },
  amber: {
    label: "Warm Espresso & Amber (Cafe)",
    heroBg: "bg-gradient-to-br from-[#1F140B] via-[#3A2210] to-[#18120E]",
    badgeBg: "bg-amber-400/20 text-amber-200 border border-amber-400/30",
    accentBtn: "bg-amber-600 hover:bg-amber-700 text-white",
    accentSoft: "bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white",
    accentText: "text-amber-700",
    ringColor: "border-amber-500",
    swatch: "bg-amber-600",
  },
  emerald: {
    label: "Heritage Emerald & Gold (South Indian)",
    heroBg: "bg-gradient-to-br from-[#06241B] via-[#0B3B2C] to-[#0B1714]",
    badgeBg: "bg-emerald-400/20 text-emerald-200 border border-emerald-400/30",
    accentBtn: "bg-emerald-600 hover:bg-emerald-700 text-white",
    accentSoft: "bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white",
    accentText: "text-emerald-700",
    ringColor: "border-emerald-500",
    swatch: "bg-emerald-600",
  },
  indigo: {
    label: "Royal Indigo & Saffron (Biryani / Cloud)",
    heroBg: "bg-gradient-to-br from-[#12102B] via-[#221A52] to-[#0D1021]",
    badgeBg: "bg-indigo-400/20 text-indigo-200 border border-indigo-400/30",
    accentBtn: "bg-indigo-600 hover:bg-indigo-700 text-white",
    accentSoft: "bg-indigo-50 text-indigo-800 hover:bg-indigo-600 hover:text-white",
    accentText: "text-indigo-700",
    ringColor: "border-indigo-500",
    swatch: "bg-indigo-600",
  },
};
