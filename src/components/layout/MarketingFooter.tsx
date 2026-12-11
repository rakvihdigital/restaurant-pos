"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Globe,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function MarketingFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, #F3FBE8 0%, #EEF7E6 60%, #E7F4DF 100%)",
      }}
      className="text-slate-700 border-t border-[#DCECC9]"
    >
      {/* Top CTA Strip */}
      <div className="border-b border-[#DCECC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2E9240] mb-1">
              Ready to grow your restaurant?
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-950 tracking-tight">
              Run billing, kitchen, inventory &amp; online orders from one POS.
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] text-white font-bold text-sm shadow-brand transition"
            >
              <span>Schedule Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F7FCF0] text-[#1F6F31] font-bold text-sm border border-[#CFE4BE] shadow-soft transition"
            >
              View Plans
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="inline-block">
            <BrandLogo variant="light" size="lg" subtitle="Restaurant POS Platform" />
          </Link>
          <p className="text-sm text-slate-600 leading-relaxed">
            India&apos;s cloud &amp; offline-first restaurant operating system. Powering fine-dine restaurants, QSRs, cafes, cloud kitchens, and multi-city chains with fast GST billing and real-time kitchen control.
          </p>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center gap-2.5 text-ink-900 font-medium">
              <Phone className="w-4 h-4 text-[#2E9240] shrink-0" />
              <span>+91 1800-212-8900 (24×7 Sales &amp; Onboarding)</span>
            </div>
            <div className="flex items-center gap-2.5 text-ink-900 font-medium">
              <Mail className="w-4 h-4 text-[#2E9240] shrink-0" />
              <span>hello@dinepulse.in · sales@dinepulse.in</span>
            </div>
            <div className="flex items-start gap-2.5 text-slate-600">
              <MapPin className="w-4 h-4 text-[#2E9240] shrink-0 mt-0.5" />
              <span>
                HQ: 100 Feet Road, Indiranagar, Bengaluru 560038
                <br />
                Offices: Chennai · Mumbai · Delhi NCR · Hyderabad
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D7E8C7] text-[11px] font-bold text-[#1E6B31]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E9240]" /> GST Ready
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D7E8C7] text-[11px] font-bold text-amber-700">
              <Award className="w-3.5 h-3.5 text-amber-500" /> ISO 27001
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D7E8C7] text-[11px] font-bold text-teal-700">
              <Globe className="w-3.5 h-3.5 text-teal-600" /> 99.95% Uptime
            </span>
          </div>
        </div>

        {/* Product */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink-950 mb-4">Product</h4>
          <ul className="space-y-2.5 text-sm font-medium text-slate-600">
            <li><Link href="/features" className="hover:text-[#2E9240] transition">POS Billing</Link></li>
            <li><Link href="/features" className="hover:text-[#2E9240] transition">Inventory &amp; Recipes</Link></li>
            <li><Link href="/features" className="hover:text-[#2E9240] transition">Online Order Sync</Link></li>
            <li><Link href="/features" className="hover:text-[#2E9240] transition">Kitchen Display (KDS)</Link></li>
            <li><Link href="/features" className="hover:text-[#2E9240] transition">Captain &amp; QR Ordering</Link></li>
            <li><Link href="/pricing" className="hover:text-[#2E9240] transition">Plans &amp; Pricing</Link></li>
          </ul>
        </div>

        {/* Outlet Types */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink-950 mb-4">Outlet Types</h4>
          <ul className="space-y-2.5 text-sm font-medium text-slate-600">
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">Fine Dine</Link></li>
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">QSR &amp; Fast Food</Link></li>
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">Cafes &amp; Bakeries</Link></li>
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">Cloud Kitchens</Link></li>
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">Food Courts</Link></li>
            <li><Link href="/outlets" className="hover:text-[#2E9240] transition">Multi-Outlet Chains</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink-950 mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm font-medium text-slate-600">
            <li><Link href="/" className="hover:text-[#2E9240] transition">Home</Link></li>
            <li><Link href="/contact" className="hover:text-[#2E9240] transition">Book a Demo</Link></li>
            <li><Link href="/#blog" className="hover:text-[#2E9240] transition">Blog &amp; Playbooks</Link></li>
            <li><Link href="/integrations" className="hover:text-[#2E9240] transition">Integrations</Link></li>
            <li><Link href="/login" className="hover:text-[#2E9240] transition">Partner Login</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink-950 mb-4">Restaurateur Digest</h4>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            Weekly playbooks on food-cost control, Swiggy/Zomato margins, and GST updates.
          </p>
          {subscribed ? (
            <div className="p-3 rounded-xl bg-white border border-[#C8EA9E] text-[#1F6F31] text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2E9240]" />
              <span>Subscribed! Welcome aboard.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@restaurant.in"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CFE4BE] text-sm text-ink-950 placeholder:text-slate-400 focus:outline-none focus:border-[#2E9240]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] text-white text-xs font-bold transition shadow-brand"
              >
                Subscribe Free
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#DCECC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DinePulse Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/contact" className="hover:text-[#2E9240] transition">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-[#2E9240] transition">Terms of Service</Link>
            <Link href="/contact" className="hover:text-[#2E9240] transition">Refund Policy</Link>
            <Link href="/contact" className="hover:text-[#2E9240] transition">Security &amp; SLA</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
