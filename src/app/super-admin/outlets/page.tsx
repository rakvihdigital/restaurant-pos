"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, CheckCircle2, XCircle, ExternalLink, Globe } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { BrandOutlet, BrandTheme } from "@/types/pos";
import { BRAND_THEMES } from "@/lib/brandThemes";
import { PageHeader } from "@/components/ui/PageHeader";
import { Modal } from "@/components/ui/Modal";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function SuperAdminOutletsPage() {
  const { brandOutlets, addBrandOutlet, toggleBrandOutletStatus } = usePos();
  const [search, setSearch] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [invoiceOutlet, setInvoiceOutlet] = useState<BrandOutlet | null>(null);
  const [slugEdited, setSlugEdited] = useState(false);
  const [form, setForm] = useState({
    brandName: "",
    outletName: "",
    slug: "",
    customDomain: "",
    city: "",
    outletType: "Fine Dine",
    plan: "Growth Suite" as BrandOutlet["plan"],
    theme: "crimson" as BrandTheme,
  });

  const filtered = brandOutlets.filter(
    (b) =>
      b.brandName.toLowerCase().includes(search.toLowerCase()) ||
      b.outletName.toLowerCase().includes(search.toLowerCase()) ||
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.slug.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.brandName || !form.outletName) return;

    const defaultAddons =
      form.plan === "Enterprise"
        ? ["KDS", "Captain App", "QR Ordering", "Online Storefront", "Self-Order Kiosk", "Swiggy/Zomato Sync", "Inventory Pro"]
        : form.plan === "Growth Suite"
          ? ["KDS", "Captain App", "QR Ordering", "Online Storefront", "Swiggy/Zomato Sync"]
          : ["Token Display"];

    addBrandOutlet({
      brandName: form.brandName,
      outletName: form.outletName,
      slug: slugify(form.slug || form.brandName),
      customDomain: form.customDomain.trim(),
      city: form.city,
      outletType: form.outletType,
      plan: form.plan,
      theme: form.theme,
      status: "active",
      renewalDate: "10 Dec 2027",
      annualFee: form.plan === "Enterprise" ? 28000 : form.plan === "Growth Suite" ? 18000 : 10000,
      paymentStatus: "paid",
      addons: defaultAddons,
    });

    setForm({
      brandName: "",
      outletName: "",
      slug: "",
      customDomain: "",
      city: "",
      outletType: "Fine Dine",
      plan: "Growth Suite",
      theme: "crimson",
    });
    setSlugEdited(false);
    setShowNew(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Brands & Outlets"
        description="Provision new restaurant brands, generate their direct ordering website URL, or manage account status."
        action={
          <button
            onClick={() => setShowNew(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold shadow-brand transition"
          >
            <Plus className="w-4 h-4" /> Create Brand / Outlet
          </button>
        }
      />

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-soft overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search brands, outlets, cities, or slugs..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] font-extrabold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="py-3 px-4">Brand &amp; Outlet</th>
                <th className="py-3 px-4">Ordering Website</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Billing</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filtered.map((o) => {
                const hasStorefront = o.addons.includes("Online Storefront");
                return (
                  <tr key={o.id} className="hover:bg-gray-50/60">
                    <td className="py-3.5 px-4">
                      <p className="font-extrabold text-ink-950">{o.brandName}</p>
                      <p className="text-xs text-gray-500">
                        {o.outletName} · {o.city}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      {hasStorefront ? (
                        <div className="space-y-0.5">
                          <Link
                            href={`/r/${o.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-600 hover:text-brand-700"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>/r/{o.slug}</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                          {o.customDomain && (
                            <p className="text-[11px] text-gray-500 font-mono">{o.customDomain}</p>
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex px-2 py-0.5 rounded-md bg-gray-100 text-[11px] font-bold text-gray-500">
                          Storefront Add-On Off
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-gray-100 text-xs font-bold text-ink-900">
                        {o.plan}
                      </span>
                      <p className="text-[11px] text-gray-500 mt-0.5">Renews {o.renewalDate}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-bold ${
                          o.paymentStatus === "paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : o.paymentStatus === "due"
                              ? "bg-amber-50 text-amber-800"
                              : "bg-orange-50 text-orange-800"
                        }`}
                      >
                        {o.paymentStatus.toUpperCase()} · ₹{o.annualFee.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          o.status === "active"
                            ? "bg-emerald-100 text-emerald-800"
                            : o.status === "trial"
                              ? "bg-sky-100 text-sky-800"
                              : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {o.status === "active" && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {o.status === "suspended" && <XCircle className="w-3.5 h-3.5" />}
                        {o.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setInvoiceOutlet(o)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#EFF8E2] hover:bg-[#E2F3CA] text-xs font-bold text-[#227D34]"
                      >
                        Invoice
                      </button>
                      <button
                        onClick={() => toggleBrandOutletStatus(o.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          o.status === "suspended"
                            ? "bg-brand-600 hover:bg-brand-700 text-white"
                            : "bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {o.status === "suspended" ? "Activate" : "Suspend"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="Create Brand / Outlet">
        <form onSubmit={handleCreate} className="space-y-3">
          <input
            required
            placeholder="Brand Name (e.g. Royal Biryani Co.)"
            value={form.brandName}
            onChange={(e) => {
              const brandName = e.target.value;
              setForm((prev) => ({
                ...prev,
                brandName,
                slug: slugEdited ? prev.slug : slugify(brandName),
              }));
            }}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
          />
          <input
            required
            placeholder="Outlet Name (e.g. Anna Nagar Branch)"
            value={form.outletName}
            onChange={(e) => setForm({ ...form, outletName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
            <select
              value={form.outletType}
              onChange={(e) => setForm({ ...form, outletType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
            >
              <option>Fine Dine</option>
              <option>QSR &amp; Fast Food</option>
              <option>Cafe &amp; Bakery</option>
              <option>Cloud Kitchen</option>
            </select>
          </div>
          <select
            value={form.plan}
            onChange={(e) => setForm({ ...form, plan: e.target.value as BrandOutlet["plan"] })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
          >
            <option value="Core POS">Core POS (₹10,000/yr — No Website)</option>
            <option value="Growth Suite">Growth Suite (₹18,000/yr — Includes Website)</option>
            <option value="Enterprise">Enterprise (₹28,000/yr — Includes Website)</option>
          </select>

          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
              Restaurant Ordering Website
            </p>
            <div className="flex items-center rounded-xl border border-gray-200 bg-white overflow-hidden">
              <span className="px-3 py-2 bg-gray-100 text-xs font-mono text-gray-500 border-r border-gray-200">
                /r/
              </span>
              <input
                required
                placeholder="royal-biryani"
                value={form.slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setForm({ ...form, slug: slugify(e.target.value) });
                }}
                className="flex-1 px-3 py-2 text-xs font-mono focus:outline-none"
              />
            </div>
            <input
              placeholder="Custom Domain (optional, e.g. order.royalbiryani.in)"
              value={form.customDomain}
              onChange={(e) => setForm({ ...form, customDomain: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-mono"
            />
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 mb-1.5">
                Website Brand Theme
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(BRAND_THEMES) as BrandTheme[]).map((themeKey) => {
                  const t = BRAND_THEMES[themeKey];
                  const selected = form.theme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      type="button"
                      onClick={() => setForm({ ...form, theme: themeKey })}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-xs font-bold transition ${
                        selected
                          ? "border-ink-950 bg-white ring-2 ring-ink-950/15 text-ink-950"
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${t.swatch}`} />
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-brand"
          >
            Provision Outlet &amp; Website
          </button>
        </form>
      </Modal>

      <Modal open={!!invoiceOutlet} onClose={() => setInvoiceOutlet(null)} title="SaaS Tax Invoice">
        {invoiceOutlet && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Brand</span><strong>{invoiceOutlet.brandName}</strong></div>
              <div className="flex justify-between"><span className="text-gray-500">Outlet</span><span>{invoiceOutlet.outletName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Plan</span><span>{invoiceOutlet.plan}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Base License</span><span>₹{invoiceOutlet.annualFee.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">IGST (18%)</span><span>₹{Math.round(invoiceOutlet.annualFee * 0.18).toLocaleString("en-IN")}</span></div>
              <div className="pt-2 border-t border-gray-200 flex justify-between font-extrabold text-base">
                <span>Total Invoice</span>
                <span>₹{Math.round(invoiceOutlet.annualFee * 1.18).toLocaleString("en-IN")}</span>
              </div>
            </div>
            <button
              onClick={() => setInvoiceOutlet(null)}
              className="w-full py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
