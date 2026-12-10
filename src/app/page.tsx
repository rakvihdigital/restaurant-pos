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
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <MarketingHeader />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/60 via-white to-white pt-12 pb-16 sm:pt-20 sm:pb-24">
        {/* Ambient Animated Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-brand-500/10 blur-3xl animate-pulse-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 w-[380px] h-[380px] rounded-full bg-amber-400/10 blur-3xl animate-pulse-glow"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-200/80 shadow-soft text-brand-700 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Trusted by 75,000+ Indian Restaurants &amp; Chains</span>
              </div>

              <h1 className="animate-fade-up-1 text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-ink-950 tracking-tight leading-[1.06]">
                Restaurant POS software made{" "}
                <span className="bg-gradient-to-r from-brand-600 via-rose-600 to-amber-600 bg-clip-text text-transparent">
                  effortlessly fast.
                </span>
              </h1>

              <p className="animate-fade-up-2 text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                Run 3-second GST billing, kitchen KDS, captain apps, QR table menus, Swiggy &amp; Zomato sync, recipe inventory, and your own commission-free ordering website — from one unified platform.
              </p>

              <div className="animate-fade-up-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-700 hover:to-rose-700 text-white font-bold text-base shadow-brand hover:-translate-y-0.5 transition duration-200"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-ink-950 hover:bg-ink-800 text-white font-bold text-base hover:-translate-y-0.5 transition duration-200"
                >
                  <span>View Plans &amp; Pricing</span>
                </Link>
              </div>

              <div className="animate-fade-up-3 grid grid-cols-3 gap-4 pt-5 border-t border-gray-200/70 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-ink-950">75K+</p>
                  <p className="text-xs font-medium text-gray-500">Active Outlets</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-ink-950">2.8s</p>
                  <p className="text-xs font-medium text-gray-500">Avg. GST Bill Time</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-ink-950">99.95%</p>
                  <p className="text-xs font-medium text-gray-500">Cloud + Offline SLA</p>
                </div>
              </div>
            </div>

            {/* Hero Visual with Floating Animated Cards */}
            <div className="lg:col-span-6 relative animate-fade-up-2">
              <div className="relative rounded-[28px] overflow-hidden shadow-elevated border border-gray-200/80 bg-ink-950">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                  alt="Modern Indian restaurant powered by DinePulse POS"
                  className="w-full h-[340px] sm:h-[450px] object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-transparent" />

                {/* Floating Top-Left Card */}
                <div className="hidden sm:flex items-center gap-3 absolute top-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-elevated border border-white/70 animate-float-slow">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Direct Orders</p>
                    <p className="text-sm font-extrabold text-ink-950">+34% Zero-Commission</p>
                  </div>
                </div>

                {/* Floating Top-Right Card */}
                <div className="hidden sm:flex items-center gap-2.5 absolute top-5 right-5 bg-ink-950/85 backdrop-blur-md text-white rounded-2xl px-3.5 py-2.5 border border-white/15 animate-float-delayed">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold">Offline-First Ready</span>
                </div>

                {/* Bottom Glass Metric Strip */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-elevated border border-white/60">
                  <div className="grid grid-cols-3 gap-3 text-center sm:text-left">
                    <div className="p-2.5 rounded-xl bg-gray-50">
                      <p className="text-[11px] font-bold text-gray-500 uppercase">Daily Bills</p>
                      <p className="text-lg sm:text-xl font-extrabold text-ink-950">4.2M+</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-50">
                      <p className="text-[11px] font-bold text-gray-500 uppercase">Integrations</p>
                      <p className="text-lg sm:text-xl font-extrabold text-brand-600">200+</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-50">
                      <p className="text-[11px] font-bold text-gray-500 uppercase">Onboarding</p>
                      <p className="text-lg sm:text-xl font-extrabold text-emerald-600">&lt; 24 Hrs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED TRUST MARQUEE */}
      <section className="py-6 border-y border-gray-100 bg-gray-50/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-3 text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">
            Powering India&apos;s Fastest-Growing Hospitality Brands
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="animate-marquee gap-4">
            {[...BRAND_MARQUEE, ...BRAND_MARQUEE].map((brand, idx) => (
              <span
                key={`${brand}-${idx}`}
                className="mx-2 px-5 py-2.5 rounded-full bg-white border border-gray-200/80 text-xs sm:text-sm font-extrabold text-ink-800 shadow-sm whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-2">
                Smart POS Features
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                Everything you need to run a high-margin restaurant.
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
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
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-soft hover:shadow-elevated hover:border-brand-200 hover:-translate-y-1 transition duration-300 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-rose-600 group-hover:text-white transition duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink-950 mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUTLET TYPES INTERACTIVE SHOWCASE */}
      <section id="outlets" className="py-16 sm:py-24 bg-ink-950 text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[420px] h-[420px] rounded-full bg-brand-600/15 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-400 mb-2">
              Built For Every Format
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Tailored workflows for your exact outlet type.
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
            {OUTLET_TYPES.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOutletType(o)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition ${
                  selectedOutletType.id === o.id
                    ? "bg-gradient-to-r from-brand-600 to-rose-600 text-white shadow-brand"
                    : "bg-white/10 text-gray-300 hover:bg-white/15"
                }`}
              >
                {o.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-3xl p-5 sm:p-8">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl">
              <img
                key={selectedOutletType.id}
                src={selectedOutletType.image}
                alt={selectedOutletType.name}
                className="w-full h-[260px] sm:h-[350px] object-cover rounded-2xl animate-fade-up"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex px-3 py-1 rounded-full bg-brand-600/20 text-brand-300 text-xs font-bold">
                {selectedOutletType.name} Solution
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {selectedOutletType.tagline}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {selectedOutletType.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedOutletType.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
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
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-2">
              200+ Ecosystem Integrations
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
              Connects with every aggregator, payment &amp; accounting tool.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Swiggy", tag: "Auto Orders & Menu", color: "bg-orange-50 text-orange-700 border-orange-200" },
              { name: "Zomato", tag: "Live KOT & OTP", color: "bg-red-50 text-red-700 border-red-200" },
              { name: "Razorpay", tag: "UPI & Card Links", color: "bg-blue-50 text-blue-700 border-blue-200" },
              { name: "PhonePe", tag: "Dynamic QR Pay", color: "bg-purple-50 text-purple-700 border-purple-200" },
              { name: "Tally Prime", tag: "GST Accounting Sync", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
              { name: "WhatsApp API", tag: "Digital Bills & CRM", color: "bg-green-50 text-green-700 border-green-200" },
            ].map((intg) => (
              <div
                key={intg.name}
                className="p-5 rounded-2xl border border-gray-200/80 bg-white hover:shadow-elevated hover:-translate-y-1 transition duration-200 text-center flex flex-col items-center justify-center gap-2"
              >
                <span className={`px-3 py-1.5 rounded-xl text-sm font-extrabold border ${intg.color}`}>
                  {intg.name}
                </span>
                <p className="text-xs font-semibold text-gray-500">{intg.tag}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & BLOG */}
      <section id="blog" className="py-16 sm:py-24 bg-gray-50/70 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-2">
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
                  className="p-6 rounded-3xl bg-white border border-gray-200/80 shadow-soft hover:shadow-elevated transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-amber-400 mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-ink-800 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <p className="text-sm font-extrabold text-ink-950">{t.author}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-1">
                  Resources &amp; Playbooks
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-950">
                  Insights for profitable restaurants
                </h2>
              </div>
              <Link href="/features" className="text-sm font-bold text-brand-600 hover:underline hidden sm:inline">
                Explore Platform →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActiveBlog(post)}
                  className="cursor-pointer rounded-3xl border border-gray-200/80 overflow-hidden bg-white hover:shadow-elevated hover:-translate-y-1 transition duration-300 group flex flex-col"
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
                      <div className="flex items-center gap-2 text-xs font-bold text-brand-600 mb-2">
                        <span>{post.category}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500 font-semibold">{post.readTime}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-ink-950 group-hover:text-brand-600 transition">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs text-gray-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-ink-900 group-hover:text-brand-600">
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
      <section id="demo" className="py-16 sm:py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-extrabold">
                <Zap className="w-3.5 h-3.5" /> Free Personalized Demo
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
                See DinePulse live with your own restaurant menu.
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Our restaurant specialists will walk you through POS billing, KDS, Swiggy/Zomato sync, and hardware setup in 20 minutes.
              </p>
              <ul className="space-y-3 text-sm font-semibold text-ink-800">
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-brand-600" />
                  <span>Go live in under 24 hours with free menu digitization</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600" />
                  <span>Works on your existing Windows PC, Android tablet, or iPad</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-brand-600" />
                  <span>Zero lock-in with transparent annual &amp; monthly plans</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-gray-50/70 rounded-3xl p-6 sm:p-8 shadow-elevated border border-gray-200/80">
                {leadSubmitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-ink-950">Demo Request Confirmed!</h3>
                    <p className="text-sm text-gray-600 max-w-md mx-auto">
                      Thank you! A DinePulse restaurant specialist will call you within 15 minutes to schedule your personalized walkthrough.
                    </p>
                    <button
                      onClick={() => setLeadSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-ink-950 text-white text-sm font-bold"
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                      <input
                        required
                        value={leadForm.restaurantName}
                        onChange={(e) => setLeadForm({ ...leadForm, restaurantName: e.target.value })}
                        placeholder="Restaurant / Brand Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                      <input
                        required
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        placeholder="Phone Number *"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                      <input
                        type="email"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="Email Address"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                      <input
                        value={leadForm.city}
                        onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                        placeholder="City"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
                      />
                      <select
                        value={leadForm.outletType}
                        onChange={(e) => setLeadForm({ ...leadForm, outletType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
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
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-700 hover:to-rose-700 text-white font-bold text-sm shadow-brand transition"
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
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-elevated">
            <div className="relative h-56">
              <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-ink-950 flex items-center justify-center shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="inline-flex px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold">
                {activeBlog.category} · {activeBlog.readTime}
              </span>
              <h3 className="text-2xl font-extrabold text-ink-950">{activeBlog.title}</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{activeBlog.body}</p>
              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActiveBlog(null)}
                  className="px-5 py-2.5 rounded-xl bg-ink-950 text-white text-sm font-bold"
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
