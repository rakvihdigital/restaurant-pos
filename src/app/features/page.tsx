import React from "react";
import Link from "next/link";
import {
  Receipt,
  ChefHat,
  Layers,
  QrCode,
  ShoppingBag,
  BarChart3,
  WifiOff,
  Smartphone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { MarketingHeader } from "@/components/layout/MarketingHeader";
import { MarketingFooter } from "@/components/layout/MarketingFooter";

const FEATURE_BLOCKS = [
  {
    icon: Receipt,
    tag: "Billing & Counter",
    title: "Lightning-Fast GST Billing & KOT Management",
    desc: "Designed for peak-hour rushes. Create dine-in, takeaway, and delivery bills in 3 clicks with automated 5%/18% GST splits, split/merge tables, and ESC/POS thermal receipt printing.",
    points: ["Keyboard & touch shortcuts", "Automatic CGST / SGST breakdown", "Split bill & table merge", "Cash drawer integration"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: ChefHat,
    tag: "Kitchen & Floor",
    title: "Real-Time Kitchen Display (KDS) & Captain App",
    desc: "Eliminate lost paper slips. Waiters punch orders directly at the table on Android phones while station-wise KDS screens show live prep timers and push ready tokens straight to TV displays.",
    points: ["Station routing (Tandoor, Bar, Kitchen)", "Color-coded overdue timers", "Waiter call & bill request alerts", "Rider OTP dispatch verification"],
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Layers,
    tag: "Back Office",
    title: "Recipe-Level Inventory, Vendors & Multi-Outlet Control",
    desc: "Control food cost down to the last gram. Deduct raw materials automatically on every bill, log kitchen wastage, manage supplier purchase orders, and sync menu prices across all branches.",
    points: ["Auto raw-material deduction", "Low-stock owner mobile alerts", "Channel-wise Swiggy/Zomato pricing", "Tally-ready GST CSV exports"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: ShoppingBag,
    tag: "Direct Ordering",
    title: "QR Table Ordering, Direct Storefront & Self-Order Kiosk",
    desc: "Grow direct revenue with zero aggregator commissions. Let diners scan QR menus at the table, order delivery from your branded website, or skip QSR lines at touchscreen kiosks.",
    points: ["Zero-commission direct delivery", "Instant UPI & card checkout", "Live kitchen order tracking", "Built-in promo codes & loyalty"],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <MarketingHeader />

      <section
        className="py-16 sm:py-20 border-b border-[#E2EFD6]"
        style={{
          background:
            "linear-gradient(135deg, #F3FBE7 0%, #FBFEF7 48%, #EEF8ED 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#E8F6D5] text-[#227D34] text-xs font-extrabold uppercase tracking-wider">
            Platform Capabilities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16212E]">
            One complete OS for every corner of your{" "}
            <span className="text-[#2E9240]">restaurant.</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            From 3-second billing and offline sync to recipe inventory, KDS, and direct online ordering — engineered for Indian hospitality.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {FEATURE_BLOCKS.map((block, idx) => {
          const Icon = block.icon;
          const reversed = idx % 2 === 1;
          return (
            <div key={block.title} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className={`lg:col-span-6 space-y-5 ${reversed ? "lg:order-2" : ""}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-extrabold">
                  <Icon className="w-4 h-4" />
                  <span>{block.tag}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-950 tracking-tight">
                  {block.title}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{block.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {block.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-sm font-semibold text-ink-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                <img
                  src={block.image}
                  alt={block.title}
                  className="w-full h-[280px] sm:h-[360px] object-cover rounded-3xl shadow-elevated border border-gray-200/80"
                />
              </div>
            </div>
          );
        })}

        {/* Bottom Capability Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
          {[
            { icon: WifiOff, title: "Works 100% Offline", desc: "Local queue syncs bills & KOTs automatically when Wi-Fi returns." },
            { icon: Smartphone, title: "Owner Mobile PWA", desc: "Live outlet sales, void alerts, and Z-Reports on your phone." },
            { icon: BarChart3, title: "Real-Time GST Reports", desc: "Item-wise sales, tax registers, and Tally-ready CSV exports." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-2">
                <Icon className="w-6 h-6 text-brand-600" />
                <h3 className="font-extrabold text-ink-950">{item.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-brand transition"
          >
            <span>Book a Personalized Walkthrough</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
