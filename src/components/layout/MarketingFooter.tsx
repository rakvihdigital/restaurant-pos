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
    <footer className="bg-ink-950 text-gray-300 border-t border-white/10">
      {/* Top CTA Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-400 mb-1">
              Ready to grow your restaurant?
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Run billing, kitchen, inventory &amp; online orders from one POS.
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-rose-600 hover:from-brand-700 hover:to-rose-700 text-white font-bold text-sm shadow-brand transition"
            >
              <span>Schedule Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 transition"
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
            <BrandLogo variant="dark" size="lg" subtitle="Restaurant POS Platform" />
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            India&apos;s cloud &amp; offline-first restaurant operating system. Powering fine-dine restaurants, QSRs, cafes, cloud kitchens, and multi-city chains with fast GST billing and real-time kitchen control.
          </p>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center gap-2.5 text-gray-300">
              <Phone className="w-4 h-4 text-brand-500 shrink-0" />
              <span>+91 1800-212-8900 (24×7 Sales &amp; Onboarding)</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300">
              <Mail className="w-4 h-4 text-brand-500 shrink-0" />
              <span>hello@dinepulse.in · sales@dinepulse.in</span>
            </div>
            <div className="flex items-start gap-2.5 text-gray-400">
              <MapPin className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
              <span>
                HQ: 100 Feet Road, Indiranagar, Bengaluru 560038
                <br />
                Offices: Chennai · Mumbai · Delhi NCR · Hyderabad
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-semibold text-gray-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> GST Ready
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-semibold text-gray-300">
              <Award className="w-3.5 h-3.5 text-amber-400" /> ISO 27001
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-semibold text-gray-300">
              <Globe className="w-3.5 h-3.5 text-sky-400" /> 99.95% Uptime
            </span>
          </div>
        </div>

        {/* Product */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">Product</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/features" className="hover:text-white transition">POS Billing</Link></li>
            <li><Link href="/features" className="hover:text-white transition">Inventory &amp; Recipes</Link></li>
            <li><Link href="/features" className="hover:text-white transition">Online Order Sync</Link></li>
            <li><Link href="/features" className="hover:text-white transition">Kitchen Display (KDS)</Link></li>
            <li><Link href="/features" className="hover:text-white transition">Captain &amp; QR Ordering</Link></li>
            <li><Link href="/pricing" className="hover:text-white transition">Plans &amp; Pricing</Link></li>
          </ul>
        </div>

        {/* Outlet Types */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">Outlet Types</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/#outlets" className="hover:text-white transition">Fine Dine</Link></li>
            <li><Link href="/#outlets" className="hover:text-white transition">QSR &amp; Fast Food</Link></li>
            <li><Link href="/#outlets" className="hover:text-white transition">Cafes &amp; Bakeries</Link></li>
            <li><Link href="/#outlets" className="hover:text-white transition">Cloud Kitchens</Link></li>
            <li><Link href="/#outlets" className="hover:text-white transition">Food Courts</Link></li>
            <li><Link href="/#outlets" className="hover:text-white transition">Multi-Outlet Chains</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Book a Demo</Link></li>
            <li><Link href="/#blog" className="hover:text-white transition">Blog &amp; Playbooks</Link></li>
            <li><Link href="/#integrations" className="hover:text-white transition">Integrations</Link></li>
            <li><Link href="/login" className="hover:text-white transition">Partner Login</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">Restaurateur Digest</h4>
          <p className="text-xs text-gray-400 leading-relaxed mb-3">
            Weekly playbooks on food-cost control, Swiggy/Zomato margins, and GST updates.
          </p>
          {subscribed ? (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition"
              >
                Subscribe Free
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} DinePulse Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/contact" className="hover:text-gray-300 transition">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gray-300 transition">Terms of Service</Link>
            <Link href="/contact" className="hover:text-gray-300 transition">Refund Policy</Link>
            <Link href="/contact" className="hover:text-gray-300 transition">Security &amp; SLA</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
