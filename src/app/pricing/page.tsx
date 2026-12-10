"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { MarketingHeader } from "@/components/layout/MarketingHeader";
import { MarketingFooter } from "@/components/layout/MarketingFooter";

const PLANS = [
  {
    name: "Core POS",
    tagline: "Essential billing & kitchen operations for single outlets",
    annualPrice: 10000,
    monthlyPrice: 1099,
    popular: false,
    features: [
      "Fast GST POS Billing (Offline + Cloud)",
      "Dine-in, Takeaway & Delivery Orders",
      "Thermal ESC/POS Bill & KOT Printing",
      "Owner Admin Portal & Day-End Reports",
      "Role-Based Staff Permissions",
      "24×7 Chat & Phone Support",
    ],
  },
  {
    name: "Growth Suite",
    tagline: "Complete Petpooja-level suite for high-volume restaurants",
    annualPrice: 18000,
    monthlyPrice: 1899,
    popular: true,
    features: [
      "Everything in Core POS",
      "Kitchen Display System (KDS) + Token TV",
      "Captain Waiter App & QR Scan-and-Order",
      "Recipe Inventory, Vendors & Wastage Logs",
      "Direct Online Storefront + Loyalty CRM",
      "Swiggy & Zomato Order Integration",
    ],
  },
  {
    name: "Enterprise Chain",
    tagline: "Multi-outlet command center for growing restaurant brands",
    annualPrice: 28000,
    monthlyPrice: 2999,
    popular: false,
    features: [
      "Everything in Growth Suite",
      "Multi-Outlet Central Menu & Pricing",
      "Self-Order Kiosk Mode Included",
      "Owner Mobile PWA with Real-Time Alerts",
      "Dedicated Account Manager & Onboarding",
      "Public API, Webhooks & Tally Sync",
    ],
  },
];

const ADDONS = [
  { name: "Kitchen Display System (KDS)", price: "₹3,000 / yr", desc: "Station-wise digital KOT screen with prep timers" },
  { name: "Captain Waiter App", price: "₹2,500 / yr", desc: "Unlimited waiter devices for tableside ordering" },
  { name: "QR Scan-and-Order Menu", price: "₹3,500 / yr", desc: "Contactless dine-in ordering, waiter call & UPI pay" },
  { name: "Direct Online Storefront", price: "₹4,500 / yr", desc: "Branded zero-commission delivery & pickup website" },
  { name: "Self-Order Kiosk License", price: "₹5,000 / yr", desc: "Touchscreen QSR ordering & automatic token issue" },
  { name: "Swiggy & Zomato Integration", price: "₹4,000 / yr", desc: "Auto order sync, menu push & rider OTP verification" },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/70">
      <MarketingHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600 mb-2">
            Transparent Indian Pricing
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink-950 tracking-tight">
            Simple per-outlet plans. Zero hidden fees.
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3">
            Start with Core POS and activate KDS, Captain App, QR Ordering, or Direct Storefront anytime.
          </p>

          <div className="mt-6 inline-flex items-center p-1 rounded-xl bg-gray-200/80">
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold transition ${
                billingCycle === "annual" ? "bg-white text-ink-950 shadow-sm" : "text-gray-600"
              }`}
            >
              Annual Billing <span className="text-emerald-600 ml-1">Save 22%</span>
            </button>
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold transition ${
                billingCycle === "monthly" ? "bg-white text-ink-950 shadow-sm" : "text-gray-600"
              }`}
            >
              Monthly Billing
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-7 flex flex-col justify-between transition ${
                plan.popular
                  ? "bg-ink-950 text-white shadow-elevated ring-2 ring-brand-600 relative"
                  : "bg-white text-ink-950 border border-gray-200 shadow-soft"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-brand">
                  Most Popular
                </span>
              )}
              <div>
                <h2 className="text-xl font-extrabold">{plan.name}</h2>
                <p className={`text-xs mt-1 ${plan.popular ? "text-gray-400" : "text-gray-500"}`}>
                  {plan.tagline}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">
                    ₹{(billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice).toLocaleString("en-IN")}
                  </span>
                  <span className={`text-xs font-semibold ${plan.popular ? "text-gray-400" : "text-gray-500"}`}>
                    /{billingCycle === "annual" ? "outlet / year" : "outlet / month"} + GST
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.popular ? "text-brand-400" : "text-brand-600"
                        }`}
                      />
                      <span className={plan.popular ? "text-gray-200" : "text-gray-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`mt-8 w-full py-3.5 rounded-xl text-center text-sm font-bold transition block ${
                  plan.popular
                    ? "bg-brand-600 hover:bg-brand-700 text-white shadow-brand"
                    : "bg-gray-100 hover:bg-gray-200 text-ink-950"
                }`}
              >
                Book Free Trial
              </Link>
            </div>
          ))}
        </div>

        {/* Optional Add-ons */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-soft space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink-950">Optional Add-On Modules</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Add specialized modules to Core POS per outlet as your restaurant scales.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ADDONS.map((a) => (
              <div key={a.name} className="p-4 rounded-2xl bg-gray-50 border border-gray-200/70 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-ink-950">{a.name}</h3>
                  <span className="text-xs font-extrabold text-brand-600 whitespace-nowrap">{a.price}</span>
                </div>
                <p className="text-xs text-gray-600">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
