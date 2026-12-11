"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Printer,
  QrCode,
  TrendingUp,
  Wifi,
  CheckCircle2,
} from "lucide-react";
import { AnimatedCounter } from "./ScrollMotion";

interface HeroSlide {
  id: string;
  num: string;
  label: string;
  shortSub: string;
  badge: string;
  image: string;
  imageAlt: string;
  fit: "contain" | "cover";
  titlePrefix: string;
  titleHighlight: string;
  titleGold: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  footerLeftTitle: string;
  footerLeftSub: string;
  footerRightMetric: string;
  footerRightTag: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "dashboard",
    num: "01",
    label: "POS Dashboard & Mobile",
    shortSub: "Live cloud billing & analytics",
    badge: "Trusted by 75,000+ Indian Restaurants & Chains",
    image: "/images/hero-slide-1-pos.png",
    imageAlt: "DinePulse Restaurant POS dashboard on laptop and mobile ordering app",
    fit: "contain",
    titlePrefix: "Restaurant POS made ",
    titleHighlight: "effortlessly",
    titleGold: "fast.",
    subtitle:
      "Run 3-second GST billing, kitchen KDS, captain apps, QR menus, Swiggy & Zomato sync, and recipe inventory from one unified platform.",
    primaryCta: { label: "Book a Free Demo", href: "/contact" },
    secondaryCta: { label: "View Plans & Pricing", href: "/pricing" },
    footerLeftTitle: "Desktop Billing + Mobile Guest Sync",
    footerLeftSub: "Real-time cloud orders, table status & GST analytics",
    footerRightMetric: "₹1,48,920",
    footerRightTag: "Live Today",
  },
  {
    id: "ordering",
    num: "02",
    label: "Counter Billing & Thermal Print",
    shortSub: "Dine-in, takeaway & delivery",
    badge: "3-Second Billing · Dine-In, Takeaway & Delivery",
    image: "/images/hero-slide-2-ordering.png",
    imageAlt:
      "DinePulse food ordering POS terminal with Dine-In, Takeaway, Delivery modes and thermal receipt printer",
    fit: "contain",
    titlePrefix: "Smart ordering & ",
    titleHighlight: "instant GST",
    titleGold: "billing.",
    subtitle:
      "Switch cleanly between Dine-In tables, Takeaway tokens, and Delivery orders with 1-tap ESC/POS thermal receipts and automated 5% GST.",
    primaryCta: { label: "Try Live POS Terminal", href: "/pos" },
    secondaryCta: { label: "Explore All Features", href: "/features" },
    footerLeftTitle: "80mm ESC/POS Thermal & Channel Switching",
    footerLeftSub: "Dine-In, Takeaway, Table & Delivery in one terminal",
    footerRightMetric: "2.8 sec",
    footerRightTag: "Avg. Bill",
  },
  {
    id: "qr-dining",
    num: "03",
    label: "QR Dining & Table Service",
    shortSub: "0% commission direct storefront",
    badge: "0% Aggregator Commission · Contactless Table QR",
    image: "/images/hero-slide-3-dining.jpg",
    imageAlt:
      "Oak restaurant dining table with green QR table-tent card, paneer tikka, naan, cappuccino, and tablet POS stand",
    fit: "cover",
    titlePrefix: "Turn walk-ins into ",
    titleHighlight: "commission-free",
    titleGold: "regulars.",
    subtitle:
      "Let diners scan table QRs to order and settle via UPI in seconds, while every order updates your guest CRM and kitchen KDS live.",
    primaryCta: { label: "Launch Interactive Portal", href: "/portal" },
    secondaryCta: { label: "See Outlet Formats", href: "/outlets" },
    footerLeftTitle: "Table QR Tent + Direct UPI Storefront",
    footerLeftSub: "Instant kitchen KOT routing with zero third-party commission",
    footerRightMetric: "0% Fee",
    footerRightTag: "Direct Pay",
  },
];

export function HeroBannerSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [progressKey, setProgressKey] = useState(0);
  const activeRef = useRef(0);

  const transitionTo = (nextIdx: number) => {
    if (nextIdx === activeRef.current) return;
    setPrevSlide(activeRef.current);
    activeRef.current = nextIdx;
    setActiveSlide(nextIdx);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (activeRef.current + 1) % HERO_SLIDES.length;
      setPrevSlide(activeRef.current);
      activeRef.current = next;
      setActiveSlide(next);
      setProgressKey((k) => k + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [progressKey]);

  const slide = HERO_SLIDES[activeSlide];
  const SlideIcon =
    activeSlide === 0 ? TrendingUp : activeSlide === 1 ? Printer : QrCode;

  return (
    <section
      style={{
        background:
          "radial-gradient(circle at 80% 18%, rgba(57,169,75,0.28) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(245,176,37,0.12) 0%, transparent 40%), linear-gradient(135deg, #071D12 0%, #0E3320 52%, #13442A 100%)",
      }}
      className="relative overflow-hidden text-white py-12 sm:py-16 lg:py-20 border-b border-emerald-400/20"
    >
      {/* Architectural Emerald Aurora & Subtle Precision Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#39A94B]/20 blur-3xl animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[-6%] w-[420px] h-[420px] rounded-full bg-[#63C24B]/15 blur-3xl animate-aurora-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(155,217,102,0.55) 0.85px, transparent 0.85px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-6 space-y-5">
            <div className="animate-enter-left">
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-emerald-300/25 text-[#A7F3B5] text-[11px] sm:text-xs font-extrabold shadow-soft">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6CE082] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6CE082]" />
                </span>
                <span className="truncate">{slide.badge}</span>
              </div>
            </div>

            {/* Fixed-height headline + subtitle block */}
            <div className="animate-enter-left-1 space-y-3">
              <div className="min-h-[88px] sm:min-h-[116px] lg:min-h-[120px] flex items-center">
                <h1
                  key={`title-${slide.id}`}
                  className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-[-0.03em] leading-[1.06] animate-fade-up"
                >
                  {slide.titlePrefix}
                  <span className="bg-gradient-to-r from-[#8CF29E] via-[#5CD975] to-[#C8F59E] bg-clip-text text-transparent">
                    {slide.titleHighlight}
                  </span>{" "}
                  <span className="text-[#F8C146]">{slide.titleGold}</span>
                </h1>
              </div>

              <div className="min-h-[68px] sm:min-h-[78px] flex items-start">
                <p
                  key={`sub-${slide.id}`}
                  className="text-sm sm:text-[16px] text-emerald-100/80 leading-relaxed max-w-xl animate-fade-up"
                >
                  {slide.subtitle}
                </p>
              </div>
            </div>

            <div className="animate-enter-left-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href={slide.primaryCta.href}
                className="btn-shimmer group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7CE88F] via-[#5CD975] to-[#43C45B] hover:brightness-105 text-[#072013] font-extrabold text-sm sm:text-base shadow-[0_14px_34px_-8px_rgba(92,217,117,0.55)] ring-1 ring-white/40 hover:-translate-y-0.5 transition duration-200"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-emerald-200/25 text-white font-extrabold text-sm sm:text-base backdrop-blur-sm hover:-translate-y-0.5 transition duration-200"
              >
                <span>{slide.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Tabular Live Metrics */}
            <div className="animate-enter-left-2 grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-emerald-300/15 max-w-lg tabular-nums">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-white">
                  <AnimatedCounter end={75} suffix="K+" />
                </p>
                <p className="text-[11px] sm:text-xs font-semibold text-emerald-200/75">
                  Active Outlets
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#F8C146]">
                  <AnimatedCounter end={2.8} decimals={1} suffix="s" />
                </p>
                <p className="text-[11px] sm:text-xs font-semibold text-emerald-200/75">
                  Avg. GST Bill
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#7CE88F]">
                  <AnimatedCounter end={99.95} decimals={2} suffix="%" />
                </p>
                <p className="text-[11px] sm:text-xs font-semibold text-emerald-200/75">
                  Cloud + Offline
                </p>
              </div>
            </div>

            {/* Frosted Emerald 3-Slide Vertical Stack Controls */}
            <div className="animate-enter-left-3 flex items-stretch gap-2.5 pt-1">
              <div className="flex-1 grid grid-cols-1 gap-1.5">
                {HERO_SLIDES.map((s, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => transitionTo(idx)}
                      className={`relative overflow-hidden w-full px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all duration-200 ${
                        isActive
                          ? "bg-white/[0.14] text-white border-[#6CE082]/50 shadow-[0_8px_24px_-8px_rgba(46,146,64,0.45)] backdrop-blur-md"
                          : "bg-white/[0.04] text-emerald-100/80 border-emerald-300/15 hover:bg-white/[0.09]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 relative z-10">
                        <span
                          className={`text-[11px] font-extrabold tabular-nums ${
                            isActive ? "text-[#F8C146]" : "text-[#6CE082]"
                          }`}
                        >
                          {s.num}
                        </span>
                        <span className="text-xs font-extrabold truncate">{s.label}</span>
                      </div>
                      <span
                        className={`hidden sm:inline text-[11px] font-semibold truncate relative z-10 ${
                          isActive ? "text-emerald-100/90" : "text-emerald-200/55"
                        }`}
                      >
                        {s.shortSub}
                      </span>
                      {isActive && (
                        <span
                          key={`prog-${progressKey}`}
                          className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7CE88F] to-[#F8C146] animate-slide-progress"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Up / Down Controls */}
              <div className="flex flex-col justify-between gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    transitionTo(
                      (activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="flex-1 w-9 rounded-2xl bg-white/[0.07] border border-emerald-300/20 text-emerald-100 flex items-center justify-center hover:bg-white/[0.15] transition"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => transitionTo((activeSlide + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="flex-1 w-9 rounded-2xl bg-white/[0.07] border border-emerald-300/20 text-emerald-100 flex items-center justify-center hover:bg-white/[0.15] transition"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT HERO BANNER STAGE */}
          <div className="lg:col-span-6 animate-enter-right">
            <div className="rounded-[28px] sm:rounded-[34px] bg-white/[0.08] backdrop-blur-xl border border-emerald-300/25 p-2.5 sm:p-3.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
              <div className="relative w-full aspect-[16/10] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#F7FCF2] via-white to-[#EDF8E4] border border-white/20">
                {HERO_SLIDES.map((s, idx) => {
                  const isCurrent = idx === activeSlide;
                  const isLeaving = idx === prevSlide && idx !== activeSlide;
                  if (!isCurrent && !isLeaving) return null;

                  return (
                    <div
                      key={`${s.id}-${isCurrent ? `in-${progressKey}` : `out-${progressKey}`}`}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 ${
                        isCurrent
                          ? prevSlide === null
                            ? "z-20"
                            : "z-20 animate-hero-slide-in"
                          : "z-10 animate-hero-slide-out pointer-events-none"
                      }`}
                    >
                      <img
                        src={s.image}
                        alt={s.imageAlt}
                        className={`w-full h-full ${
                          s.fit === "cover"
                            ? "object-cover object-center"
                            : "object-contain object-center"
                        }`}
                      />
                    </div>
                  );
                })}

                {/* Top-Left Live Status Pill */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#092416]/90 backdrop-blur-md border border-emerald-300/30 text-[10px] sm:text-xs font-extrabold text-[#8CF29E] shadow-soft">
                  <Wifi className="w-3 h-3 text-[#6CE082]" />
                  <span>Offline-First · GST Ready</span>
                </div>

                {/* Top-Right Slide Counter Pill */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 px-2.5 py-1 rounded-full bg-[#092416]/90 backdrop-blur-md border border-white/15 text-white text-[10px] sm:text-xs font-extrabold tabular-nums">
                  {slide.num} / 03
                </div>
              </div>

              {/* Clean Fixed-Height Docked Dark-Glass Telemetry Bar */}
              <div
                key={`footer-${slide.id}`}
                className="mt-2.5 sm:mt-3 rounded-2xl bg-[#071D12]/80 border border-emerald-300/20 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 animate-fade-up"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-emerald-400/15 border border-emerald-300/25 text-[#7CE88F] flex items-center justify-center shrink-0">
                    <SlideIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-white truncate">
                      {slide.footerLeftTitle}
                    </p>
                    <p className="text-[10.5px] sm:text-xs font-medium text-emerald-200/75 truncate">
                      {slide.footerLeftSub}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 tabular-nums">
                  <p className="text-sm sm:text-base font-extrabold text-[#F8C146]">
                    {slide.footerRightMetric}
                  </p>
                  <p className="text-[10px] font-extrabold text-[#7CE88F] inline-flex items-center gap-1 justify-end">
                    <CheckCircle2 className="w-3 h-3" />
                    {slide.footerRightTag}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
