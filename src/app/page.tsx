"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  WifiOff,
  Receipt,
  ChefHat,
  QrCode,
  Layers,
  BarChart3,
  ShieldCheck,
  Clock,
  Zap,
  Star,
  BookOpen,
  X,
  TrendingUp,
  Activity,
  BellRing,
} from "lucide-react";
import { MarketingHeader } from "@/components/layout/MarketingHeader";
import { MarketingFooter } from "@/components/layout/MarketingFooter";
import { usePos } from "@/context/PosContext";

const BRAND_MARQUEE = [
  "Spice Route Hospitality",
  "Madras Filter House",
  "Chai & Toast Co.",
  "Biryani Syndicate",
  "Deccan Darbar",
  "Crust & Crumb Artisanal",
  "Kovai Tiffin Express",
  "Royal Tandoor Guild",
  "Malabar Coast Kitchen",
  "Urban Wok Collective",
];

const OUTLET_TYPES = [
  {
    id: "fine-dine",
    name: "Fine Dine",
    tagline: "Table management, Captain app & course-wise KOTs",
    desc: "Deliver elevated tableside hospitality with live floor maps, split & merge bills, instant captain KOT routing, and CRM guest preferences.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    highlights: ["Visual Floor & Table Map", "Captain Android/iOS App", "Split & Merge Billing", "VIP Guest Loyalty"],
  },
  {
    id: "qsr",
    name: "QSR & Fast Food",
    tagline: "3-second billing, Self-Order Kiosks & Token TV displays",
    desc: "Keep peak-hour queues moving effortlessly with combo modifiers, touchscreen self-order kiosks, ESC/POS thermal printing, and live token displays.",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
    highlights: ["3-Click Rapid Billing", "Self-Order Kiosk Mode", "TV Token Status Board", "Combo & Upsell Engine"],
  },
  {
    id: "cafe",
    name: "Cafes & Bakeries",
    tagline: "Batch shelf-life tracking, QR ordering & loyalty rewards",
    desc: "Track raw beans, milk & bakery batches down to the gram while letting regulars scan-and-order from their tables and earn loyalty points.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
    highlights: ["Recipe & Bean Inventory", "QR Scan-and-Order", "Custom Modifiers", "WhatsApp Digital Bills"],
  },
  {
    id: "cloud",
    name: "Cloud Kitchens",
    tagline: "Unified Swiggy & Zomato orders + multi-brand KDS",
    desc: "Manage 5+ virtual brands from one kitchen screen with automatic Swiggy/Zomato order acceptance, rider OTP check-in, and commission reconciliation.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    highlights: ["Swiggy & Zomato Sync", "Rider OTP Dispatch", "Zero-Commission Storefront", "Multi-Brand Analytics"],
  },
  {
    id: "chains",
    name: "Multi-Outlet Chains",
    tagline: "Centralized menu control, base-kitchen indent & live P&L",
    desc: "Push price updates across 50+ outlets in one click, monitor outlet-wise live sales from the Owner Mobile App, and enforce strict role permissions.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    highlights: ["Central Menu Push", "Outlet-Wise Live KPIs", "Role-Based Access Control", "Tally & ERP Export"],
  },
];

const BLOG_POSTS = [
  {
    id: "b1",
    category: "Operations",
    readTime: "4 min read",
    title: "How Cloud Kitchens Cut Food Cost by 6.4% Using Recipe-Level Inventory",
    excerpt: "Mapping every menu SKU to raw material grams uncovers hidden pilferage and portion drift before month-end.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80",
    body: "Most restaurants only discover food-cost overruns when the monthly P&L closes. By linking every menu item and variant to exact raw material recipes inside DinePulse, every KOT automatically deducts paneer, chicken, cream, and packaging boxes in real time. Owners receive instant mobile alerts when stock hits minimum threshold or wastage spikes.",
  },
  {
    id: "b2",
    category: "Growth",
    readTime: "5 min read",
    title: "Direct Online Ordering vs. Aggregators: Building a Zero-Commission Channel",
    excerpt: "Turn first-time Swiggy and Zomato diners into repeat direct-storefront customers using QR inserts and loyalty points.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    body: "Aggregators are unmatched for customer discovery, but paying 22–28% commission on repeat loyal diners erodes net margins. With DinePulse Online Storefront, every outlet gets a branded ordering site with instant UPI checkout, promo codes, and live kitchen order tracking.",
  },
  {
    id: "b3",
    category: "Technology",
    readTime: "3 min read",
    title: "Why Offline-First POS Architecture Matters During Peak Friday Dinner Rush",
    excerpt: "Internet flickers shouldn't stop thermal bills or kitchen KOTs. Here's how local sync engines keep counters running.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80",
    body: "During a packed 8:30 PM dinner rush, even 90 seconds of Wi-Fi downtime can back up tables and frustrate guests. DinePulse POS caches your full menu, GST rules, and active tables locally, letting cashiers print bills and KOTs offline and automatically syncing every invoice to the cloud when connectivity returns.",
  },
];

const HERO_BARS = [42, 68, 56, 86, 74, 96, 84];

export default function MarketingHomePage() {
  const { addDemoLead } = usePos();
  const [selectedOutletType, setSelectedOutletType] = useState(OUTLET_TYPES[0]);
  const [activeBlog, setActiveBlog] = useState<(typeof BLOG_POSTS)[0] | null>(null);

  const [leadForm, setLeadForm] = useState({
    name: "",
    restaurantName: "",
    phone: "",
    email: "",
    city: "",
    outletCount: "1 Outlet",
    outletType: "Fine Dine",
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone || !leadForm.restaurantName) return;
    addDemoLead(leadForm);
    setLeadSubmitted(true);
    setLeadForm({
      name: "",
      restaurantName: "",
      phone: "",
      email: "",
      city: "",
      outletCount: "1 Outlet",
      outletType: "Fine Dine",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFEF7] overflow-x-clip">
      <MarketingHeader />

      {/* PASTEL MINT-LIME & WARM GOLD HERO (MATCHING REFERENCE IMAGE 1) */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #F3FBE7 0%, #FBFEF7 48%, #EEF8ED 100%)",
        }}
        className="relative overflow-hidden text-ink-950 pt-14 pb-20 sm:pt-20 sm:pb-24"
      >
        {/* Soft Organic Pastel Lime Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-[480px] h-[480px] rounded-full bg-[#DCF1BC]/65 blur-3xl animate-aurora"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 w-[340px] h-[340px] rounded-full bg-[#D7F0C2]/55 blur-3xl animate-aurora-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-32 -left-24 w-[360px] h-[360px] rounded-full bg-[#E8F7CF]/60 blur-3xl animate-aurora-slow"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF5DF] border border-[#D8EBC3] text-[#2F7D38] text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>Trusted by 75,000+ Indian Restaurants &amp; Chains</span>
              </div>

              <h1 className="animate-fade-up-1 text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-ink-950 tracking-tight leading-[1.06]">
                Restaurant POS software made{" "}
                <span className="bg-gradient-to-r from-[#187A6D] via-[#3A9D44] to-[#4DAE46] bg-clip-text text-transparent">
                  effortlessly
                </span>{" "}
                <span className="text-[#F5B025]">fast.</span>
              </h1>

              <p className="animate-fade-up-2 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Run 3-second GST billing, kitchen KDS, captain apps, QR table menus, Swiggy &amp; Zomato sync, recipe inventory, and your own commission-free ordering website — from one unified platform.
              </p>

              <div className="animate-fade-up-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/contact"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] text-white font-extrabold text-base shadow-brand hover:-translate-y-0.5 transition duration-200"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#F5FBE9] border border-[#CFE4BE] text-[#1F6F31] font-extrabold text-base shadow-soft hover:-translate-y-0.5 transition duration-200"
                >
                  <span>View Plans &amp; Pricing</span>
                </Link>
              </div>

              <div className="animate-fade-up-3 grid grid-cols-3 gap-4 pt-6 border-t border-[#DFEDD1] max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-ink-950">75K+</p>
                  <p className="text-xs font-semibold text-slate-500">Active Outlets</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#F5A623]">2.8s</p>
                  <p className="text-xs font-semibold text-slate-500">Avg. GST Bill Time</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#2B9545]">99.95%</p>
                  <p className="text-xs font-semibold text-slate-500">Cloud + Offline SLA</p>
                </div>
              </div>
            </div>

            {/* Right: Soft Frosted White Pastel Dashboard Card */}
            <div className="lg:col-span-6 relative animate-fade-up-2">
              <div className="relative rounded-[30px] bg-white/90 backdrop-blur-xl border border-[#DFEDD3] p-5 sm:p-6 shadow-elevated space-y-5">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#ECF4E3]">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#38AA4C]" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#38AA4C]" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-ink-950">
                      DinePulse Live Kitchen &amp; POS Sync
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#EBF9D3] border border-[#CFE9A5] text-[#2F7D32] text-[10px] font-extrabold uppercase">
                    Offline-First Active
                  </span>
                </div>

                {/* Live Animated Revenue Graph + KOT Cards */}
                <div className="grid grid-cols-12 gap-4 items-stretch">
                  <div className="col-span-7 rounded-2xl bg-[#FAFDFA] border border-[#E6F1DD] p-4 flex flex-col justify-between space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Today&apos;s Live Gross Sales
                        </p>
                        <p className="text-2xl font-extrabold text-ink-950 mt-0.5">₹1,48,920</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F9ED] text-[#238842] text-[11px] font-extrabold">
                        <TrendingUp className="w-3 h-3" /> +24%
                      </span>
                    </div>

                    {/* Soft Pastel Green & Gold Spark Bars */}
                    <div className="h-24 flex items-end justify-between gap-2 pt-2">
                      {HERO_BARS.map((height, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div
                            style={{
                              height: `${height}%`,
                              animationDelay: `${idx * 0.22}s`,
                            }}
                            className={`w-full rounded-t-lg animate-bar-pulse ${
                              idx === 5
                                ? "bg-gradient-to-t from-[#F59E0B] to-[#FDE047]"
                                : "bg-gradient-to-t from-[#4ADE80] to-[#A7F3B5]"
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Live Floating Cards */}
                  <div className="col-span-5 space-y-3 flex flex-col justify-between">
                    <div className="rounded-2xl bg-[#FBFEF7] border border-[#E4F0D7] p-3.5 shadow-soft animate-float-slow">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-[#D97706]">
                        <span className="inline-flex items-center gap-1">
                          <ChefHat className="w-3.5 h-3.5" /> KOT #109
                        </span>
                        <span>2m</span>
                      </div>
                      <p className="text-xs font-extrabold text-ink-950 mt-1">Table T4 · Tandoor</p>
                      <p className="text-[10px] text-slate-500">Pushed to KDS &amp; Token TV</p>
                    </div>

                    <div className="rounded-2xl bg-[#FBFEF7] border border-[#E4F0D7] p-3.5 shadow-soft animate-float-delayed">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-[#2E9240]">
                        <span className="inline-flex items-center gap-1">
                          <BellRing className="w-3.5 h-3.5" /> Direct Web
                        </span>
                        <span>0% Fee</span>
                      </div>
                      <p className="text-xs font-extrabold text-ink-950 mt-1">₹1,240 Paid via UPI</p>
                      <p className="text-[10px] text-slate-500">Auto-accepted · GST Ready</p>
                    </div>
                  </div>
                </div>

                {/* Bottom 3 Pastel Metric Pills */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {[
                    { label: "Daily Bills", value: "4.2M+", accent: "text-ink-950" },
                    { label: "Integrations", value: "200+", accent: "text-[#F5A623]" },
                    { label: "Go-Live", value: "< 24 Hrs", accent: "text-[#2B9545]" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[#F6FBF0] border border-[#E4F0D7] p-3 text-center"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {stat.label}
                      </p>
                      <p className={`text-lg font-extrabold mt-0.5 ${stat.accent}`}>{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED TRUST MARQUEE */}
      <section className="py-7 border-y border-[#E6F1DD] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-3.5 flex items-center justify-center gap-4">
          <span className="h-px w-14 bg-[#CBE2BC]" />
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#1B5E3A]">
            Powering India&apos;s Fastest-Growing Hospitality Brands
          </p>
          <span className="h-px w-14 bg-[#CBE2BC]" />
        </div>
        <div className="relative overflow-hidden">
          <div className="animate-marquee gap-4">
            {[...BRAND_MARQUEE, ...BRAND_MARQUEE].map((brand, idx) => (
              <span
                key={`${brand}-${idx}`}
                className="mx-2 px-5 py-2.5 rounded-full bg-[#F5FBE9] border border-[#DFEDD3] text-xs sm:text-sm font-extrabold text-ink-900 shadow-sm whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-16 sm:py-24 bg-[#FBFEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-2">
                Smart POS Features
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                Everything you need to run a high-margin restaurant.
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E9240] hover:text-[#247634]"
            >
              <span>Explore all features</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Receipt,
                title: "3-Click GST Billing & KOT",
                desc: "Punch dine-in, takeaway, and delivery bills with automatic CGST/SGST, split/merge tables, and instant ESC/POS thermal slips.",
              },
              {
                icon: WifiOff,
                title: "Offline-First Sync Engine",
                desc: "Zero downtime when restaurant Wi-Fi drops. Continue printing bills and KOTs locally and auto-sync to the cloud when back online.",
              },
              {
                icon: ChefHat,
                title: "Station-Wise Kitchen KDS",
                desc: "Route orders automatically to Tandoor, Main Kitchen, and Bar screens with color-coded prep timers and 1-tap bump to Token TV.",
              },
              {
                icon: Layers,
                title: "Recipe Inventory & Wastage",
                desc: "Auto-deduct raw materials on every dish sold, get low-stock alerts on your phone, manage vendors, and log kitchen wastage.",
              },
              {
                icon: QrCode,
                title: "QR Ordering & Self Kiosk",
                desc: "Let guests scan table QRs to browse, order, call waiters, and pay via UPI — or deploy touchscreen kiosks for fast QSR counters.",
              },
              {
                icon: BarChart3,
                title: "Multi-Outlet Owner App",
                desc: "Track live sales across all branches, receive instant alerts for cancelled bills or high discounts, and view day-end Z-Reports.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E2EFD8] shadow-soft hover:shadow-elevated hover:border-[#B8DF98] hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#EFF8E2] text-[#2E9240] flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-[#38AA4C] group-hover:to-[#268B3C] group-hover:text-white group-hover:scale-105 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink-950 mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUTLET TYPES INTERACTIVE SHOWCASE (PASTEL MINT-SAGE — ZERO BLACK) */}
      <section
        id="outlets"
        style={{
          background:
            "linear-gradient(135deg, #EDF8DE 0%, #F7FCF1 52%, #E8F5ED 100%)",
        }}
        className="py-16 sm:py-24 text-ink-950 relative overflow-hidden border-y border-[#DCECC9]"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-2">
              Built For Every Format
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-950">
              Tailored workflows for your exact outlet type.
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
            {OUTLET_TYPES.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOutletType(o)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition ${
                  selectedOutletType.id === o.id
                    ? "bg-gradient-to-r from-[#38AA4C] to-[#268B3C] text-white shadow-brand"
                    : "bg-white border border-[#D7E8C7] text-ink-800 hover:bg-[#F3FAE8]"
                }`}
              >
                {o.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/95 backdrop-blur-md border border-[#DFEDD3] rounded-3xl p-5 sm:p-8 shadow-elevated">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl">
              <img
                key={selectedOutletType.id}
                src={selectedOutletType.image}
                alt={selectedOutletType.name}
                className="w-full h-[260px] sm:h-[350px] object-cover rounded-2xl animate-fade-up"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex px-3.5 py-1 rounded-full bg-[#EFF8E2] border border-[#D5EBC0] text-[#2A8B3C] text-xs font-extrabold">
                {selectedOutletType.name} Solution
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-ink-950">
                {selectedOutletType.tagline}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {selectedOutletType.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedOutletType.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm font-bold text-ink-900">
                    <CheckCircle2 className="w-4 h-4 text-[#2E9240] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] text-white text-sm font-extrabold shadow-brand transition"
                >
                  Book {selectedOutletType.name} Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS ECOSYSTEM */}
      <section id="integrations" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-2">
              200+ Ecosystem Integrations
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
              Connects with every aggregator, payment &amp; accounting tool.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Swiggy", tag: "Auto Orders & Menu", color: "bg-orange-50 text-orange-700 border-orange-200" },
              { name: "Zomato", tag: "Live KOT & OTP", color: "bg-amber-50 text-amber-800 border-amber-200" },
              { name: "Razorpay", tag: "UPI & Card Links", color: "bg-sky-50 text-sky-700 border-sky-200" },
              { name: "PhonePe", tag: "Dynamic QR Pay", color: "bg-lavender-50 text-lavender-600 border-lavender-200" },
              { name: "Tally Prime", tag: "GST Accounting Sync", color: "bg-[#EFF8E2] text-[#2A8B3C] border-[#D5EBC0]" },
              { name: "WhatsApp API", tag: "Digital Bills & CRM", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
            ].map((intg) => (
              <div
                key={intg.name}
                className="p-5 rounded-2xl border border-[#E6F1DD] bg-[#FAFDFA] hover:bg-white hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-200 text-center flex flex-col items-center justify-center gap-2"
              >
                <span className={`px-3 py-1.5 rounded-xl text-sm font-extrabold border ${intg.color}`}>
                  {intg.name}
                </span>
                <p className="text-xs font-semibold text-slate-500">{intg.tag}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & BLOG */}
      <section id="blog" className="py-16 sm:py-24 bg-[#F5FBE9] border-t border-[#E2EFD8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-2">
                Loved By Restaurateurs
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                Trusted across India&apos;s busiest kitchens.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "Switching to DinePulse cut our Saturday night billing queue in half. The Captain App and Tandoor KDS work like clockwork even when Wi-Fi blips.",
                  author: "Siddharth Verma",
                  role: "Founder, Spice Route Hospitality (3 Outlets, Bengaluru)",
                },
                {
                  quote:
                    "Our direct Online Storefront now drives 34% of repeat delivery orders with zero aggregator commissions. The ROI paid for the annual plan in 12 days.",
                  author: "Meenakshi Sundaram",
                  role: "Co-Founder, Madras Filter House (Chennai)",
                },
                {
                  quote:
                    "As a chain owner, checking live outlet sales and low-stock alerts from the Owner Mobile App while travelling is a total game-changer.",
                  author: "Kabir Malhotra",
                  role: "Director, Chai & Toast Co. (Mumbai)",
                },
              ].map((t) => (
                <div
                  key={t.author}
                  className="p-6 rounded-3xl bg-white border border-[#E2EFD8] shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-amber-400 mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-ink-800 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EFF6E8]">
                    <p className="text-sm font-extrabold text-ink-950">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-1">
                  Resources &amp; Playbooks
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-950">
                  Insights for profitable restaurants
                </h2>
              </div>
              <Link href="/features" className="text-sm font-bold text-[#2E9240] hover:underline hidden sm:inline">
                Explore Platform →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActiveBlog(post)}
                  className="cursor-pointer rounded-3xl border border-[#E2EFD8] overflow-hidden bg-white hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300 group flex flex-col"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#2E9240] mb-2">
                        <span>{post.category}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500 font-semibold">{post.readTime}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-ink-950 group-hover:text-[#2E9240] transition">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-ink-900 group-hover:text-[#2E9240]">
                      <BookOpen className="w-3.5 h-3.5" /> Read Article
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEMO BOOKING SECTION */}
      <section id="demo" className="py-16 sm:py-24 bg-white border-t border-[#E6F1DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFF8E2] text-[#2A8B3C] text-xs font-extrabold">
                <Zap className="w-3.5 h-3.5 text-[#F5A623]" /> Free Personalized Demo
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                See DinePulse live with your own restaurant menu.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our restaurant specialists will walk you through POS billing, KDS, Swiggy/Zomato sync, and hardware setup in 20 minutes.
              </p>
              <ul className="space-y-3 text-sm font-semibold text-ink-800">
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#2E9240]" />
                  <span>Go live in under 24 hours with free menu digitization</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-[#2E9240]" />
                  <span>Works on your existing Windows PC, Android tablet, or iPad</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E9240]" />
                  <span>Zero lock-in with transparent annual &amp; monthly plans</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F6FBF0] rounded-3xl p-6 sm:p-8 shadow-elevated border border-[#DFEDD3]">
                {leadSubmitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#E6F9ED] text-[#2E9240] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-ink-950">Demo Request Confirmed!</h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you! A DinePulse restaurant specialist will call you within 15 minutes to schedule your personalized walkthrough.
                    </p>
                    <button
                      onClick={() => setLeadSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] text-white text-sm font-bold"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <h3 className="text-xl font-extrabold text-ink-950">Book Your Free Demo</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        placeholder="Your Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      />
                      <input
                        required
                        value={leadForm.restaurantName}
                        onChange={(e) => setLeadForm({ ...leadForm, restaurantName: e.target.value })}
                        placeholder="Restaurant / Brand Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      />
                      <input
                        required
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        placeholder="Phone Number *"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      />
                      <input
                        type="email"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="Email Address"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      />
                      <input
                        value={leadForm.city}
                        onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                        placeholder="City"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      />
                      <select
                        value={leadForm.outletType}
                        onChange={(e) => setLeadForm({ ...leadForm, outletType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7E8C7] bg-white text-sm"
                      >
                        <option>Fine Dine</option>
                        <option>QSR &amp; Fast Food</option>
                        <option>Cafe &amp; Bakery</option>
                        <option>Cloud Kitchen</option>
                        <option>Food Court</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="btn-shimmer w-full py-3.5 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] text-white font-extrabold text-sm shadow-brand transition"
                    >
                      Schedule My Free Demo →
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />

      {activeBlog && (
        <div className="fixed inset-0 z-50 bg-ink-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-elevated">
            <div className="relative h-56">
              <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-ink-950 flex items-center justify-center shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="inline-flex px-3 py-1 rounded-full bg-[#EFF8E2] text-[#2A8B3C] text-xs font-bold">
                {activeBlog.category} · {activeBlog.readTime}
              </span>
              <h3 className="text-2xl font-extrabold text-ink-950">{activeBlog.title}</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{activeBlog.body}</p>
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setActiveBlog(null)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] text-white text-sm font-bold"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
