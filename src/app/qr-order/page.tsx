"use client";

import React, { useState } from "react";
import {
  QrCode,
  Bell,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  CreditCard,
  Search,
  ChefHat,
  X,
} from "lucide-react";
import { AppTopbar } from "@/components/layout/AppTopbar";
import { usePos } from "@/context/PosContext";
import { OrderItem } from "@/types/pos";

export default function QrOrderPage() {
  const { categories, menuItems, tables, orders, createOrder, callWaiter, settleOrder } = usePos();

  const [tableId, setTableId] = useState("t-4");
  const [selectedCat, setSelectedCat] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [waiterCalled, setWaiterCalled] = useState(false);

  const selectedTable = tables.find((t) => t.id === tableId) || tables[0];
  const liveOrder = placedOrderId ? orders.find((o) => o.id === placedOrderId) : undefined;

  const filtered = menuItems.filter((m) => {
    if (!m.available) return false;
    if (selectedCat !== "all" && m.categoryId !== selectedCat) return false;
    if (vegOnly && m.vegType !== "veg") return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const addToCart = (m: (typeof menuItems)[0]) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.menuItemId === m.id);
      if (ex) return prev.map((i) => (i.menuItemId === m.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [
        ...prev,
        {
          id: `qr-${Date.now()}-${Math.random()}`,
          menuItemId: m.id,
          name: m.name,
          price: m.price,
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
  const totalCount = cart.reduce((s, i) => s + i.quantity, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    const ord = createOrder({
      type: "dine-in",
      channel: "QR",
      tableId: selectedTable.id,
      tableNumber: selectedTable.number,
      customerName: `Table ${selectedTable.number} Guest`,
      items: cart,
    });
    setPlacedOrderId(ord.id);
    setCart([]);
    setShowCart(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <AppTopbar
        title="QR Scan & Order App"
        badge="DINE-IN QR"
        rightSlot={
          <button
            onClick={() => setShowQrModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 text-xs font-bold"
          >
            <QrCode className="w-3.5 h-3.5" /> Table QR
          </button>
        }
      />

      {/* Mobile-First Centered App Container */}
      <main className="flex-1 w-full max-w-lg mx-auto bg-white shadow-elevated min-h-[calc(100vh-3.5rem)] flex flex-col relative pb-24">
        {/* Restaurant Header */}
        <div className="bg-ink-950 text-white p-5 rounded-b-3xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-400">
                Spice Route Kitchen · Koramangala
              </p>
              <h1 className="text-xl font-extrabold">Scan &amp; Order Menu</h1>
            </div>
            <select
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white/15 text-white text-xs font-extrabold border border-white/20"
            >
              {tables.map((t) => (
                <option key={t.id} value={t.id} className="text-ink-950">
                  Table {t.number}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                callWaiter(selectedTable.id);
                setWaiterCalled(true);
                setTimeout(() => setWaiterCalled(false), 3500);
              }}
              className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold inline-flex items-center justify-center gap-1.5 border border-white/10"
            >
              <Bell className="w-4 h-4 text-amber-400" />
              <span>{waiterCalled ? "Waiter Notified!" : "Call Waiter"}</span>
            </button>
            <button
              onClick={() => setVegOnly((v) => !v)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition ${
                vegOnly ? "bg-emerald-500 text-ink-950 border-emerald-400" : "bg-white/10 border-white/10 text-white"
              }`}
            >
              ● Veg Only
            </button>
          </div>
        </div>

        {/* Live Order Tracker Banner */}
        {liveOrder && (
          <div className="mx-4 mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-800">
                <ChefHat className="w-4 h-4" />
                <span className="text-xs font-extrabold">
                  Order #{liveOrder.tokenNumber} · {liveOrder.kotStatus.toUpperCase()}
                </span>
              </div>
              <span className="text-xs font-extrabold text-ink-950">₹{liveOrder.total}</span>
            </div>
            <p className="text-xs text-emerald-700">
              {liveOrder.kotStatus === "ready"
                ? "Your food is ready and being served to your table!"
                : "Sent straight to Kitchen Display (KDS). Chefs are preparing your dishes."}
            </p>
            {liveOrder.paymentStatus === "pending" ? (
              <button
                onClick={() => settleOrder(liveOrder.id, "UPI")}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" /> Pay Bill Now via UPI (₹{liveOrder.total})
              </button>
            ) : (
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" /> Bill Paid via UPI — Thank you!
              </div>
            )}
          </div>
        )}

        {/* Search & Categories */}
        <div className="p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search biryani, paneer, cold brew..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSelectedCat("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                selectedCat === "all" ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                  selectedCat === c.id ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu List */}
        <div className="px-4 space-y-3">
          {filtered.map((item) => {
            const inCart = cart.find((c) => c.menuItemId === item.id);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-gray-100 bg-white shadow-soft"
              >
                <div className="flex-1 min-w-0">
                  <span
                    className={`inline-block text-[10px] font-extrabold uppercase ${
                      item.vegType === "veg" ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    ● {item.vegType} {item.bestseller ? "· ★ Bestseller" : ""}
                  </span>
                  <h3 className="text-sm font-extrabold text-ink-950 truncate">{item.name}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{item.description}</p>
                  <p className="text-sm font-extrabold text-ink-950 mt-1.5">₹{item.price}</p>
                </div>

                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                  {inCart ? (
                    <div className="flex items-center gap-2 bg-brand-600 text-white px-2 py-1 rounded-lg -mt-4 shadow">
                      <button onClick={() => updateQty(item.id, -1)}><Minus className="w-3.5 h-3.5" /></button>
                      <span className="text-xs font-extrabold">{inCart.quantity}</span>
                      <button onClick={() => updateQty(item.id, 1)}><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-1 rounded-lg bg-white border border-brand-500 text-brand-600 text-xs font-extrabold -mt-4 shadow-sm hover:bg-brand-50"
                    >
                      ADD
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Bottom Cart Bar */}
        {totalCount > 0 && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[480px] z-30">
            <button
              onClick={() => setShowCart(true)}
              className="w-full py-3.5 px-5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white shadow-elevated flex items-center justify-between font-extrabold text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                {totalCount} Item{totalCount > 1 ? "s" : ""} · ₹{subtotal}
              </span>
              <span>View Cart &amp; Order →</span>
            </button>
          </div>
        )}
      </main>

      {/* Cart Drawer Modal */}
      {showCart && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-ink-950">Order for Table {selectedTable.number}</h3>
              <button onClick={() => setShowCart(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2.5 max-h-60 overflow-y-auto">
              {cart.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded-xl">
                  <span className="font-bold">{c.quantity}× {c.name}</span>
                  <span className="font-extrabold">₹{c.price * c.quantity}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-gray-100 flex justify-between font-extrabold text-base">
              <span>Estimated Total (+5% GST)</span>
              <span>₹{Math.round(subtotal * 1.05)}</span>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full py-3.5 rounded-xl bg-brand-600 text-white font-extrabold text-sm shadow-brand"
            >
              Confirm &amp; Send to Kitchen →
            </button>
          </div>
        </div>
      )}

      {/* Table QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xs w-full p-6 text-center shadow-elevated space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-extrabold uppercase text-brand-600">Table Tent QR</span>
              <button onClick={() => setShowQrModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-300 flex flex-col items-center gap-2">
              <QrCode className="w-28 h-28 text-ink-950" />
              <p className="text-base font-extrabold">Table {selectedTable.number}</p>
              <p className="text-xs text-gray-500">Scan to browse menu, order &amp; pay</p>
            </div>
            <button onClick={() => setShowQrModal(false)} className="w-full py-2.5 rounded-xl bg-ink-950 text-white text-xs font-bold">
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
