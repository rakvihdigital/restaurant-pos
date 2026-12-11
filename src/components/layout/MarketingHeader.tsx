"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Outlet Types", href: "/outlets" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export function MarketingHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E6F1DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <BrandLogo variant="light" subtitle="Restaurant POS" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active
                    ? "bg-[#EFF8E2] text-[#2A8B3C] font-bold"
                    : "text-ink-800 hover:text-[#2A8B3C] hover:bg-[#F5FBE9]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 rounded-full text-sm font-bold text-ink-900 hover:bg-[#F2F9E8] transition"
          >
            Login
          </Link>
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#38AA4C] to-[#268B3C] hover:from-[#2F9A42] hover:to-[#1F7732] shadow-brand transition"
          >
            <span>Book Free Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/login"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-ink-900 bg-[#EFF8E2]"
          >
            Login
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-xl text-ink-900 hover:bg-[#F2F9E8]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E6F1DD] px-4 pt-3 pb-6 space-y-3 shadow-elevated">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold ${
                    active ? "bg-[#EFF8E2] text-[#2A8B3C]" : "text-ink-900 hover:bg-[#F5FBE9]"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-[#E6F1DD] flex flex-col gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#38AA4C] to-[#268B3C] text-white text-center text-sm font-bold shadow-brand"
            >
              Book a Free Demo
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-full bg-[#EFF8E2] text-[#1E6B31] text-center text-sm font-bold"
            >
              Partner Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
