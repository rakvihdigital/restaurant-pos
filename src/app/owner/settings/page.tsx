"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Store, ShieldCheck, Globe, ExternalLink, Copy, Palette } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { BRAND_APPEARANCE_BY_SLUG } from "@/data/tenantMenus";
import { BRAND_THEMES } from "@/lib/brandThemes";
import { BrandTheme } from "@/types/pos";
import { PageHeader } from "@/components/ui/PageHeader";

export default function OwnerSettingsPage() {
  const { currentBrandOutlet, updateBrandOutletWebsite, updateBrandOutletTheme } = usePos();
  const activeOutlet = currentBrandOutlet;

  const [gstin, setGstin] = useState("29AABCS1429B1Z5");
  const [fssai, setFssai] = useState("11223344556677");
  const [autoAcceptSwiggy, setAutoAcceptSwiggy] = useState(true);
  const [autoAcceptZomato, setAutoAcceptZomato] = useState(true);
  const [saved, setSaved] = useState(false);

  const [slug, setSlug] = useState(activeOutlet?.slug || "spice-route");
  const [customDomain, setCustomDomain] = useState(activeOutlet?.customDomain || "");
  const [websiteSaved, setWebsiteSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeOutlet) {
      setSlug(activeOutlet.slug);
      setCustomDomain(activeOutlet.customDomain || "");
    }
  }, [activeOutlet]);

  const hasStorefront = activeOutlet?.addons.includes("Online Storefront") ?? true;
  const currentTheme: BrandTheme =
    activeOutlet?.theme ||
    (activeOutlet?.slug ? BRAND_APPEARANCE_BY_SLUG[activeOutlet.slug]?.theme : undefined) ||
    "crimson";

  const handleSaveWebsite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOutlet) return;
    updateBrandOutletWebsite(activeOutlet.id, slug, customDomain);
    setWebsiteSaved(true);
    setTimeout(() => setWebsiteSaved(false), 2500);
  };

  const handleCopyUrl = () => {
    const url = `${window.location.origin}/r/${activeOutlet?.slug || slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Outlet Settings & Website Theme"
        description={`Manage ${activeOutlet?.brandName}'s direct ordering website, theme palette, custom domain, and tax profile.`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          {/* Direct Ordering Website & Theme */}
          <form
            onSubmit={handleSaveWebsite}
            className="bg-white rounded-2xl border border-gray-200/80 shadow-soft p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-ink-950 flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-600" /> Direct Ordering Website &amp; Domain
              </h2>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                  hasStorefront ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                }`}
              >
                {hasStorefront ? "Storefront Active" : "Add-On Not Active"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Live Storefront Link</p>
                <p className="text-sm font-mono font-bold text-ink-950 mt-0.5">/r/{activeOutlet?.slug || slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold text-ink-800"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? "Copied!" : "Copy Link"}</span>
                </button>
                <Link
                  href={`/r/${activeOutlet?.slug || slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
                >
                  <span>Open Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Storefront Theme Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-brand-600" /> Brand Website Theme
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(BRAND_THEMES) as BrandTheme[]).map((key) => {
                  const t = BRAND_THEMES[key];
                  const selected = currentTheme === key;
                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => activeOutlet && updateBrandOutletTheme(activeOutlet.id, key)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition ${
                        selected
                          ? "border-ink-950 bg-gray-50 ring-1 ring-ink-950"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full shrink-0 ${t.swatch}`} />
                      <span className="text-xs font-extrabold text-ink-950">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Storefront URL Slug</label>
                <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden">
                  <span className="px-3 py-2.5 bg-gray-100 text-xs font-mono text-gray-500 border-r border-gray-200">
                    /r/
                  </span>
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="flex-1 px-3 py-2.5 font-mono text-xs focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Custom Domain</label>
                <input
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="order.yourrestaurant.in"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 font-mono text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-brand"
            >
              {websiteSaved && <CheckCircle2 className="w-4 h-4 text-emerald-200" />}
              <span>{websiteSaved ? "Website Settings Saved" : "Update Website & Domain"}</span>
            </button>
          </form>

          {/* Tax & Aggregator Settings */}
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-soft p-6 space-y-5">
            <h2 className="text-base font-extrabold text-ink-950 flex items-center gap-2">
              <Store className="w-4 h-4 text-brand-600" /> Tax &amp; Aggregator Settings
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Outlet GSTIN</label>
                <input
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">FSSAI License No.</label>
                <input
                  value={fssai}
                  onChange={(e) => setFssai(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer">
                <div>
                  <p className="text-xs font-extrabold text-ink-950">Auto-Accept Swiggy Orders</p>
                  <p className="text-[11px] text-gray-500">Automatically print KOT &amp; push to KDS</p>
                </div>
                <input
                  type="checkbox"
                  checked={autoAcceptSwiggy}
                  onChange={(e) => setAutoAcceptSwiggy(e.target.checked)}
                  className="rounded text-brand-600"
                />
              </label>
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer">
                <div>
                  <p className="text-xs font-extrabold text-ink-950">Auto-Accept Zomato Orders</p>
                  <p className="text-[11px] text-gray-500">Automatically print KOT &amp; push to KDS</p>
                </div>
                <input
                  type="checkbox"
                  checked={autoAcceptZomato}
                  onChange={(e) => setAutoAcceptZomato(e.target.checked)}
                  className="rounded text-brand-600"
                />
              </label>
            </div>

            <button
              onClick={() => {
                setSaved(true);
                setTimeout(() => setSaved(false), 2500);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-xs font-bold hover:bg-brand-700 shadow-brand"
            >
              {saved && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              <span>{saved ? "Saved Outlet Settings" : "Save Settings"}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-soft p-6 space-y-4 h-fit">
          <h2 className="text-base font-extrabold text-ink-950 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Active Subscription
          </h2>
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Brand</span><strong>{activeOutlet?.brandName}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Current Plan</span><strong>{activeOutlet?.plan}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><strong className="text-emerald-600 uppercase">{activeOutlet?.status}</strong></div>
            <div className="flex justify-between"><span className="text-gray-500">Next Renewal</span><span>{activeOutlet?.renewalDate}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
