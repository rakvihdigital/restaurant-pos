import { BrandTheme } from "@/types/pos";

export interface ThemeTokens {
  label: string;
  heroBg: string;
  heroGradient: string;
  badgeBg: string;
  accentBtn: string;
  accentSoft: string;
  accentText: string;
  ringColor: string;
  swatch: string;
}

export const BRAND_THEMES: Record<BrandTheme, ThemeTokens> = {
  crimson: {
    label: "Royal Sapphire & Gold (Fine Dine)",
    heroBg: "bg-slate-900",
    heroGradient: "linear-gradient(135deg, #0B1D3A 0%, #173F73 52%, #0E294B 100%)",
    badgeBg: "bg-sky-400/20 text-sky-100 border border-sky-300/35",
    accentBtn: "bg-blue-700 hover:bg-blue-800 text-white",
    accentSoft: "bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white",
    accentText: "text-blue-700",
    ringColor: "border-blue-600",
    swatch: "bg-blue-700",
  },
  amber: {
    label: "Warm Copper & Espresso (Cafe)",
    heroBg: "bg-stone-900",
    heroGradient: "linear-gradient(135deg, #2A160C 0%, #6E3614 52%, #3D1F0E 100%)",
    badgeBg: "bg-amber-300/20 text-amber-100 border border-amber-300/35",
    accentBtn: "bg-amber-600 hover:bg-amber-700 text-white",
    accentSoft: "bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white",
    accentText: "text-amber-700",
    ringColor: "border-amber-500",
    swatch: "bg-amber-600",
  },
  emerald: {
    label: "Botanical Jade & Gold (South Indian)",
    heroBg: "bg-teal-950",
    heroGradient: "linear-gradient(135deg, #062C24 0%, #0D6150 52%, #0A3E33 100%)",
    badgeBg: "bg-teal-300/20 text-teal-100 border border-teal-300/35",
    accentBtn: "bg-teal-600 hover:bg-teal-700 text-white",
    accentSoft: "bg-teal-50 text-teal-800 hover:bg-teal-600 hover:text-white",
    accentText: "text-teal-700",
    ringColor: "border-teal-500",
    swatch: "bg-teal-600",
  },
  indigo: {
    label: "Velvet Plum & Amethyst (Biryani / Cloud)",
    heroBg: "bg-violet-950",
    heroGradient: "linear-gradient(135deg, #1E1038 0%, #4C2380 52%, #2B154E 100%)",
    badgeBg: "bg-violet-300/20 text-violet-100 border border-violet-300/35",
    accentBtn: "bg-violet-600 hover:bg-violet-700 text-white",
    accentSoft: "bg-violet-50 text-violet-800 hover:bg-violet-600 hover:text-white",
    accentText: "text-violet-700",
    ringColor: "border-violet-500",
    swatch: "bg-violet-600",
  },
};
