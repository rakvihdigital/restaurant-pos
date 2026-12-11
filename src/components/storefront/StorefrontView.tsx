"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  Truck,
  Store,
  Tag,
  ChefHat,
  Clock,
  X,
  Globe,
  ShieldAlert,
} from "lucide-react";
import { AppTopbar } from "@/components/layout/AppTopbar";
import { usePos } from "@/context/PosContext";
import { BRAND_APPEARANCE_BY_SLUG } from "@/data/tenantMenus";
import { BRAND_THEMES } from "@/lib/brandThemes";
import { BrandOutlet, BrandTheme, OrderItem, PaymentMode } from "@/types/pos";

interface StorefrontViewProps {
  outlet?: BrandOutlet;
  requestedSlug?: string;
}

export function StorefrontView({ outlet, requestedSlug }: StorefrontViewProps) {
  const { categories, getMenuItemsForOutlet, orders, coupons, createOrder } = usePos();

  const [mode, setMode] = useState<"delivery" | "takeaway">("delivery");
  const [selectedCat, setSelectedCat] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("DIRECT20");
  const [discountPct, setDiscountPct] = useState(0);
  const [customerName, setCustomerName] = useState("Divya Krishnan");
  const [customerPhone, setCustomerPhone] = useState("+91 98450 77889");
  const [address, setAddress] = useState("42, 80 Feet Road, Koramangala 4th Block, Bengaluru");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("UPI");
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);

  if (requestedSlug && !outlet) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AppTopbar title="Online Ordering Storefront" badge="NOT FOUND" />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-soft text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold text-ink-950">Restaurant Website Not Found</h1>
            <p className="text-sm text-gray-600">
              No active restaurant storefront matches{" "}
              <code className="px-1.5 py-0.5 rounded bg-gray-100 text-xs">/r/{requestedSlug}</code>.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
            >
              Back to Home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  if (outlet && outlet.status === "suspended") {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AppTopbar title={outlet.brandName} badge="PAUSED" />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-soft text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold text-ink-950">{outlet.brandName} is Temporarily Offline</h1>
            <p className="text-sm text-gray-600">
              Online ordering for <strong>{outlet.outletName}</strong> is currently paused. Please check back later.
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (outlet && !outlet.addons.includes("Online Storefront")) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AppTopbar title={outlet.brandName} badge="ADD-ON INACTIVE" />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-200 shadow-soft text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 text-ink-800 flex items-center justify-center mx-auto">
              <Globe className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold text-ink-950">Online Ordering Website Not Enabled</h1>
            <p className="text-sm text-gray-600">
              <strong>{outlet.brandName}</strong> ({outlet.plan}) does not have the <strong>Online Storefront</strong> module enabled yet. Activate it in Super Admin Subscriptions to publish this website.
            </p>
          </div>
        </main>
      </div>
    );
  }

  const appearance = outlet?.slug ? BRAND_APPEARANCE_BY_SLUG[outlet.slug] : undefined;
  const themeKey: BrandTheme = outlet?.theme || appearance?.theme || "crimson";
  const theme = BRAND_THEMES[themeKey];

  const brandTitle = outlet ? outlet.brandName : "Spice Route Kitchen";
  const branchLocation = outlet ? `${outlet.outletName}, ${outlet.city}` : "Koramangala 4th Block, Bengaluru";
  const tagline = outlet?.tagline || appearance?.tagline || "Freshly prepared dishes delivered direct to your door";
  const heroImage =
    outlet?.heroImage ||
    appearance?.heroImage ||
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80";
  const customDomain = outlet?.customDomain;

  const outletMenu = getMenuItemsForOutlet(outlet?.id || "bo-1");
  const availableCategories = categories.filter((c) => outletMenu.some((m) => m.categoryId === c.id && m.available));

  const trackedOrder = trackingOrderId ? orders.find((o) => o.id === trackingOrderId) : undefined;

  const filtered = outletMenu.filter((m) => {
    if (!m.available) return false;
    if (selectedCat !== "all" && m.categoryId !== selectedCat) return false;
    if (vegOnly && m.vegType !== "veg") return false;
    return true;
  });

  const addToCart = (m: (typeof outletMenu)[0]) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.menuItemId === m.id);
      if (ex) return prev.map((i) => (i.menuItemId === m.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [
        ...prev,
        {
          id: `web-${Date.now()}-${Math.random()}`,
          menuItemId: m.id,
          name: m.name,
          price: m.channelPrices.takeaway,
          quantity: 1,
          vegType: m.vegType,
          station: m.station,
        },
      ];
    });
  };

  const updateQty = (menuItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discountAmt = Math.round((subtotal * discountPct) / 100);
  const taxable = Math.max(0, subtotal - discountAmt);
  const gst = Math.round(taxable * 0.05);
  const packaging = 20;
  const total = taxable + gst + packaging;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const ord = createOrder({
      type: mode,
      channel: "Storefront",
      customerName,
      customerPhone,
      deliveryAddress: mode === "delivery" ? address : undefined,
      items: cart,
      discountAmount: discountAmt,
      discountLabel: discountPct > 0 ? `${promoCode} (${discountPct}%)` : undefined,
      packagingCharge: packaging,
      paymentMode,
      paymentStatus: "paid",
    });
    setTrackingOrderId(ord.id);
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AppTopbar
        title={brandTitle}
        subtitle={outlet?.outletType || "Direct Ordering"}
        badge={customDomain ? customDomain : "DIRECT D2C"}
        rightSlot={
          <button
            onClick={() => setCartOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${theme.accentBtn}`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
          </button>
        }
      />

      {/* Branded Theme Hero */}
      <section
        style={{ background: theme.heroGradient }}
        className={`${theme.heroBg} text-white relative overflow-hidden`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${theme.badgeBg}`}>
              <Tag className="w-3.5 h-3.5" /> Order Direct &amp; Save 20% — Code DIRECT20
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{brandTitle}</h1>
            <p className="text-sm sm:text-base text-gray-200 max-w-xl">{tagline}</p>
            <p className="text-xs sm:text-sm text-gray-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-white/80 shrink-0" />
              <span>{branchLocation} · Open till 11:30 PM · 28 mins avg delivery</span>
            </p>

            {/* Delivery / Pickup Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-white/10 border border-white/15">
              <button
                onClick={() => setMode("delivery")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition ${
                  mode === "delivery" ? theme.accentBtn : "text-gray-300"
                }`}
              >
                <Truck className="w-3.5 h-3.5" /> Home Delivery
              </button>
              <button
                onClick={() => setMode("takeaway")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition ${
                  mode === "takeaway" ? theme.accentBtn : "text-gray-300"
                }`}
              >
                <Store className="w-3.5 h-3.5" /> Self Pickup
              </button>
            </div>
          </div>
          <div className="md:col-span-5">
            <img
              src={heroImage}
              alt={`${brandTitle} Signature Dish`}
              className="w-full h-56 object-cover rounded-2xl border border-white/15 shadow-elevated"
            />
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Live Order Tracking Card */}
        {trackedOrder && (
          <div className="bg-white rounded-3xl p-6 border-2 border-emerald-500/40 shadow-elevated space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase text-emerald-600">Live Order Tracking</span>
                <h2 className="text-xl font-extrabold text-ink-950">
                  Order {trackedOrder.orderNumber} (Token #{trackedOrder.tokenNumber})
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase">
                {trackedOrder.status.replace("_", " ")}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {[
                { label: "Confirmed", done: true, icon: CheckCircle2 },
                { label: "Preparing", done: trackedOrder.kotStatus !== "pending", icon: ChefHat },
                { label: "Ready", done: trackedOrder.kotStatus === "ready" || trackedOrder.kotStatus === "bumped", icon: Clock },
                { label: "Dispatched", done: trackedOrder.kotStatus === "bumped", icon: Truck },
              ].map((st) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.label}
                    className={`p-3 rounded-xl border ${
                      st.done ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1" />
                    <p className="font-bold">{st.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSelectedCat("all")}
              className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                selectedCat === "all" ? "bg-[#2E9240] text-white shadow-brand" : "bg-white border border-[#DCEAD5] text-[#2C4736]"
              }`}
            >
              All Dishes ({outletMenu.filter((m) => m.available).length})
            </button>
            {availableCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                  selectedCat === c.id ? "bg-[#2E9240] text-white shadow-brand" : "bg-white border border-[#DCEAD5] text-[#2C4736]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => setVegOnly((v) => !v)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
              vegOnly ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-white border-gray-200 text-gray-600"
            }`}
          >
            ● Pure Veg Filter
          </button>
        </div>

        {/* Storefront Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const inCart = cart.find((c) => c.menuItemId === item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200/80 shadow-soft overflow-hidden flex flex-col justify-between hover:shadow-elevated transition"
              >
                <div>
                  <div className="relative h-44">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.bestseller && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#1A3A2A]/90 text-[#FDE047] text-[10px] font-extrabold uppercase">
                        ★ Bestseller
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <span
                      className={`text-[10px] font-extrabold uppercase ${
                        item.vegType === "veg" ? "text-emerald-600" : "text-amber-700"
                      }`}
                    >
                      ● {item.vegType}
                    </span>
                    <h3 className="text-base font-extrabold text-ink-950 mt-0.5">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-ink-950">₹{item.channelPrices.takeaway}</span>
                  {inCart ? (
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${theme.accentBtn}`}>
                      <button onClick={() => updateQty(item.id, -1)}><Minus className="w-3.5 h-3.5" /></button>
                      <span className="text-xs font-extrabold">{inCart.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)}><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item)}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${theme.accentSoft}`}
                    >
                      + Add to Bag
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Checkout Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto p-6 flex flex-col justify-between shadow-elevated">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h3 className="text-lg font-extrabold text-ink-950">Direct Checkout ({mode})</h3>
                <button onClick={() => setCartOpen(false)}><X className="w-5 h-5" /></button>
              </div>

              {cart.length === 0 ? (
                <p className="text-sm text-gray-500 py-10 text-center">Your bag is empty.</p>
              ) : (
                <form id="storefront-checkout" onSubmit={handleCheckout} className="space-y-4">
                  <div className="space-y-2">
                    {cart.map((c) => (
                      <div key={c.id} className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded-xl">
                        <span className="font-bold">{c.quantity}× {c.name}</span>
                        <span className="font-extrabold">₹{c.price * c.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <div className="flex gap-2">
                    <input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code (DIRECT20)"
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-xs uppercase font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const found = coupons.find((c) => c.code.toLowerCase() === promoCode.trim().toLowerCase());
                        if (found) setDiscountPct(found.type === "percent" ? found.value : 15);
                      }}
                      className="px-4 py-2 rounded-full bg-[#2E9240] hover:bg-[#237432] text-white text-xs font-extrabold"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                    <input
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Mobile Number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                    />
                    {mode === "delivery" && (
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Delivery Address"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {(["UPI", "Card", "Cash"] as PaymentMode[]).map((pm) => (
                      <button
                        type="button"
                        key={pm}
                        onClick={() => setPaymentMode(pm)}
                        className={`py-2 rounded-xl text-xs font-bold border ${
                          paymentMode === pm ? `${theme.ringColor} bg-gray-50 ${theme.accentText}` : "border-gray-200"
                        }`}
                      >
                        {pm === "Cash" ? "COD" : pm}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-gray-50 text-xs space-y-1.5">
                    <div className="flex justify-between"><span>Item Total</span><span>₹{subtotal}</span></div>
                    {discountAmt > 0 && (
                      <div className="flex justify-between text-emerald-600 font-bold">
                        <span>Direct Promo ({discountPct}%)</span>
                        <span>-₹{discountAmt}</span>
                      </div>
                    )}
                    <div className="flex justify-between"><span>GST (5%) + Packaging</span><span>₹{gst + packaging}</span></div>
                    <div className="flex justify-between text-base font-extrabold text-ink-950 pt-2 border-t border-gray-200">
                      <span>To Pay</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {cart.length > 0 && (
              <button
                type="submit"
                form="storefront-checkout"
                className={`mt-4 w-full py-3.5 rounded-xl font-extrabold text-sm transition ${theme.accentBtn}`}
              >
                Pay ₹{total} &amp; Place Direct Order →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
