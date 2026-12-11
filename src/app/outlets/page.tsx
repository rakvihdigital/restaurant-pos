"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Utensils,
  Zap,
  Coffee,
  ChefHat,
  Store,
  Building2,
  Wine,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { MarketingHeader } from "@/components/layout/MarketingHeader";
import { MarketingFooter } from "@/components/layout/MarketingFooter";

const OUTLET_TYPES = [
  {
    id: "fine-dine",
    name: "Fine Dine & Casual Dining",
    badge: "Most Popular",
    icon: Utensils,
    iconBg: "bg-[#D9F8E5]",
    iconColor: "text-[#1E873C]",
    tagline: "Elevated tableside hospitality with live floor maps, captain apps, and split billing.",
    metrics: "38% faster table turns · 0 missed KOTs",
    highlights: [
      "Interactive multi-section floor & table status map",
      "Captain Waiter App with running-bill KOT additions",
      "Course-wise kitchen firing to Tandoor, Bar & Main Kitchen KDS",
      "Table merge, split bill by guest, and instant UPI QR settlement",
    ],
  },
  {
    id: "qsr",
    name: "QSR & Fast Food",
    badge: "3-Sec Billing",
    icon: Zap,
    iconBg: "bg-[#FFDF8E]",
    iconColor: "text-[#B46900]",
    tagline: "Built for peak-hour counter speed with touchscreen combos, self-order kiosks, and lobby token TVs.",
    metrics: "2.8s avg bill time · 40% shorter queues",
    highlights: [
      "1-tap combo & modifier billing on touch POS",
      "Self-Order Kiosk with Veg filter & 15s auto-reset",
      "Lobby Token & Rider TV announcing Preparing & Ready tokens",
      "Offline-first queue so billing never stops during Wi-Fi drops",
    ],
  },
  {
    id: "cafe",
    name: "Cafes & Bakeries",
    badge: "Loyalty Ready",
    icon: Coffee,
    iconBg: "bg-[#E5DCFF]",
    iconColor: "text-[#5B3EE8]",
    tagline: "Serve regulars faster with milk/size modifiers, shelf-life batch tracking, and WhatsApp loyalty.",
    metrics: "2.4× repeat visits · Automated recipe costing",
    highlights: [
      "Custom modifiers (Oat milk, extra shot, sugar level)",
      "Bakery pre-order & cake pickup scheduling",
      "Auto-deducting recipe inventory & wastage alerts",
      "Built-in CRM loyalty points synced across counter & QR",
    ],
  },
  {
    id: "cloud-kitchen",
    name: "Cloud Kitchens",
    badge: "Multi-Brand",
    icon: ChefHat,
    iconBg: "bg-[#DFF1FE]",
    iconColor: "text-[#0B6BA8]",
    tagline: "Run 5+ virtual brands from one kitchen with unified Swiggy, Zomato, and direct D2C ordering.",
    metrics: "1 unified KDS · 0% fee direct web orders",
    highlights: [
      "Single screen for Swiggy, Zomato, ONDC & Direct Storefront",
      "Brand-wise menu pricing & instant 1-click item stock toggle",
      "Rider OTP verification & pickup SLA tracking",
      "Central kitchen raw-material indent & food-cost analytics",
    ],
  },
  {
    id: "food-court",
    name: "Food Courts",
    badge: "Central Counter",
    icon: Store,
    iconBg: "bg-[#D9F8E5]",
    iconColor: "text-[#1E873C]",
    tagline: "Unified multi-counter billing, shared token displays, and automated vendor revenue settlements.",
    metrics: "Multi-brand checkout · Instant vendor splits",
    highlights: [
      "Single guest bill routed to multiple kitchen counters",
      "Centralized token display screen for all stalls",
      "Automated revenue-share & daily vendor payout ledger",
      "QR ordering from shared food-court seating",
    ],
  },
  {
    id: "bar",
    name: "Bars, Pubs & Breweries",
    badge: "Peg & Pour",
    icon: Wine,
    iconBg: "bg-[#FFDF8E]",
    iconColor: "text-[#B46900]",
    tagline: "Track ml-level liquor inventory, open tabs, happy-hour pricing, and separate bar KOT printers.",
    metrics: "100% pour accountability · Auto happy-hour",
    highlights: [
      "Peg (30ml/60ml) & bottle inventory deduction",
      "Scheduled Happy Hour & weekend surge menus",
      "Dedicated Bar KDS & thermal KOT routing",
      "Split bar & kitchen GST/VAT tax calculation",
    ],
  },
  {
    id: "chains",
    name: "Multi-Outlet Chains",
    badge: "Enterprise",
    icon: Building2,
    iconBg: "bg-[#E5DCFF]",
    iconColor: "text-[#5B3EE8]",
    tagline: "Control menus, pricing, staff PINs, and consolidated live sales across 5 to 500+ outlets.",
    metrics: "Real-time HQ dashboard · Role-based access",
    highlights: [
      "Push menu updates & seasonal offers to all branches in 1 click",
      "Live consolidated Owner Mobile PWA with void & discount alerts",
      "Outlet-wise comparison reports & GST filing exports",
      "Dedicated brand ordering website with branch auto-routing",
    ],
  },
];

export default function OutletsPage() {
  const [selectedId, setSelectedId] = useState(OUTLET_TYPES[0].id);
  const activeOutlet = OUTLET_TYPES.find((o) => o.id === selectedId) || OUTLET_TYPES[0];
  const ActiveIcon = activeOutlet.icon;

  return (
    <div className="min-h-screen bg-[#F8FCF5] text-[#16212E] flex flex-col">
      <MarketingHeader />

      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #EDF9DE 0%, #F7FDF1 55%, #E8F6E8 100%)",
        }}
        className="border-b border-[#DFEDD4] py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#D4EBC8] text-xs font-extrabold text-[#1E873C]">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B025]" />
            Tailored for Every Hospitality Format
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16212E]">
            One POS built for{" "}
            <span className="text-[#2E9240]">every restaurant type.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#546B5D] max-w-2xl mx-auto">
            Whether you run a 120-seat fine dining hall, a high-volume QSR counter, or a 10-brand cloud kitchen, DinePulse adapts to your exact floor and kitchen workflow.
          </p>
        </div>
      </section>

      {/* Interactive Format Spotlight */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {OUTLET_TYPES.map((o) => {
            const active = o.id === selectedId;
            return (
              <button
                key={o.id}
                onClick={() => setSelectedId(o.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                  active
                    ? "bg-gradient-to-r from-[#2E9240] to-[#43B856] text-white shadow-brand"
                    : "bg-white border border-[#DCEAD5] text-[#2C4736] hover:bg-[#ECF9E6]"
                }`}
              >
                {o.name}
              </button>
            );
          })}
        </div>

        {/* Highlight Card */}
        <div className="bg-white rounded-3xl border border-[#E6F1E0] shadow-elevated p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl ${activeOutlet.iconBg} ${activeOutlet.iconColor} flex items-center justify-center`}
              >
                <ActiveIcon className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#ECF9E6] text-[#1E873C] text-xs font-extrabold">
                {activeOutlet.badge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#16212E]">{activeOutlet.name}</h2>
            <p className="text-sm sm:text-base text-[#546B5D] leading-relaxed">{activeOutlet.tagline}</p>
            <p className="inline-block px-3.5 py-1.5 rounded-full bg-[#FFF6DE] text-[#92400E] text-xs font-extrabold">
              {activeOutlet.metrics}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2E9240] to-[#43B856] text-white text-sm font-extrabold shadow-brand hover:brightness-105 transition"
              >
                Book Live Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portal"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ECF9E6] hover:bg-[#DCF2D1] text-[#1E873C] text-sm font-extrabold transition"
              >
                Try Interactive Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F7FCF4] rounded-3xl border border-[#DCEFD3] p-6 space-y-3.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1E873C]">
              Included Workflow Modules
            </p>
            {activeOutlet.highlights.map((h) => (
              <div key={h} className="flex items-start gap-2.5 text-sm font-semibold text-[#16212E]">
                <CheckCircle2 className="w-5 h-5 text-[#2E9240] shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All Outlet Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OUTLET_TYPES.map((o) => {
            const Icon = o.icon;
            return (
              <div
                key={o.id}
                onClick={() => setSelectedId(o.id)}
                className={`cursor-pointer bg-white rounded-3xl p-6 border shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition space-y-3 ${
                  o.id === selectedId ? "border-[#2E9240] ring-1 ring-[#8AD27B]" : "border-[#E6F1E0]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-2xl ${o.iconBg} ${o.iconColor} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F2FAE6] text-[#1E873C] text-[10px] font-extrabold uppercase">
                    {o.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#16212E]">{o.name}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{o.tagline}</p>
              </div>
            );
          })}
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
