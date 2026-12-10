"use client";

import React, { useState } from "react";
import {
  Search,
  Wifi,
  WifiOff,
  RefreshCw,
  Printer,
  Trash2,
  Plus,
  Minus,
  Split,
  Merge,
  CreditCard,
  Banknote,
  Smartphone,
  ChefHat,
  CheckCircle2,
  X,
  FileText,
  Sparkles,
} from "lucide-react";
import { AppTopbar } from "@/components/layout/AppTopbar";
import { usePos } from "@/context/PosContext";
import { MenuItem, Order, OrderItem, OrderType, PaymentMode } from "@/types/pos";

export default function PosBillingPage() {
  const {
    categories,
    menuItems,
    tables,
    orders,
    coupons,
    offlineMode,
    toggleOfflineMode,
    syncOfflineOrders,
    createOrder,
    settleOrder,
    mergeTables,
    simulateAggregatorOrder,
  } = usePos();

  const [orderType, setOrderType] = useState<OrderType>("dine-in");
  const [selectedTableId, setSelectedTableId] = useState<string>("t-2");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [couponCode, setCouponCode] = useState("");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("UPI");

  const [toast, setToast] = useState<string | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [splitWays, setSplitWays] = useState(2);
  const [showMergeModal, setShowMergeModal] = useState(false);
  const [mergeSrc, setMergeSrc] = useState("");
  const [mergeTgt, setMergeTgt] = useState("");
  const [showDayClose, setShowDayClose] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const selectedTable = tables.find((t) => t.id === selectedTableId);
  const activeTableOrder =
    orderType === "dine-in" && selectedTable?.activeOrderId
      ? orders.find((o) => o.id === selectedTable.activeOrderId)
      : undefined;

  const filteredMenu = menuItems.filter((m) => {
    if (!m.available) return false;
    if (selectedCategory !== "all" && m.categoryId !== selectedCategory) return false;
    if (vegOnly && m.vegType !== "veg") return false;
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id);
      if (existing) {
        return prev.map((c) => (c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [
        ...prev,
        {
          id: `ci-${Date.now()}-${Math.random()}`,
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          vegType: item.vegType,
          station: item.station,
        },
      ];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const displayItems = cart.length > 0 ? cart : activeTableOrder?.items || [];
  const subtotal = displayItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const taxable = Math.max(0, subtotal - discountAmount);
  const cgst = Number((taxable * 0.025).toFixed(2));
  const sgst = Number((taxable * 0.025).toFixed(2));
  const packaging = orderType === "dine-in" ? 0 : 20;
  const grandTotal = Math.round(taxable + cgst + sgst + packaging);

  const applyCoupon = () => {
    const found = coupons.find((c) => c.active && c.code.toLowerCase() === couponCode.trim().toLowerCase());
    if (!found) {
      showToast("Invalid or inactive coupon code");
      return;
    }
    if (subtotal < found.minOrder) {
      showToast(`Min order ₹${found.minOrder} required for ${found.code}`);
      return;
    }
    if (found.type === "percent") {
      setDiscountPercent(found.value);
    } else {
      setDiscountPercent(Math.min(50, Math.round((found.value / Math.max(1, subtotal)) * 100)));
    }
    showToast(`Applied coupon ${found.code}`);
  };

  const handleGenerateKot = () => {
    if (cart.length === 0) {
      showToast("Add items to generate KOT");
      return;
    }
    const created = createOrder({
      type: orderType,
      channel: "POS",
      tableId: orderType === "dine-in" ? selectedTable?.id : undefined,
      tableNumber: orderType === "dine-in" ? selectedTable?.number : undefined,
      customerName: customerName || undefined,
      items: cart,
      discountAmount,
      discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : undefined,
      packagingCharge: packaging,
      paymentMode: "Unpaid",
      paymentStatus: "pending",
    });
    setCart([]);
    showToast(`KOT #${created.tokenNumber} sent to Kitchen Display (KDS)!`);
  };

  const handleSettleAndPrint = () => {
    if (cart.length > 0) {
      const created = createOrder({
        type: orderType,
        channel: "POS",
        tableId: orderType === "dine-in" ? selectedTable?.id : undefined,
        tableNumber: orderType === "dine-in" ? selectedTable?.number : undefined,
        customerName: customerName || undefined,
        items: cart,
        discountAmount,
        discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : undefined,
        packagingCharge: packaging,
        paymentMode,
        paymentStatus: "paid",
      });
      if (orderType === "dine-in" && created.tableId) {
        settleOrder(created.id, paymentMode, discountAmount);
      }
      setReceiptOrder(created);
      setCart([]);
      setDiscountPercent(0);
      showToast(`Settled via ${paymentMode} & opened 80mm thermal bill!`);
    } else if (activeTableOrder) {
      settleOrder(activeTableOrder.id, paymentMode, discountAmount);
      setReceiptOrder({ ...activeTableOrder, paymentMode, paymentStatus: "paid", total: grandTotal });
      setDiscountPercent(0);
      showToast(`Table ${selectedTable?.number} settled via ${paymentMode}!`);
    } else {
      showToast("No items to settle");
    }
  };

  const offlineCount = orders.filter((o) => o.offlineQueued).length;
  const occupiedTables = tables.filter((t) => t.status !== "free");

  return (
    <div className="min-h-screen bg-gray-100/80 flex flex-col">
      <AppTopbar
        title="POS Billing Terminal"
        badge={offlineMode ? "OFFLINE" : "LIVE"}
        rightSlot={
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => {
                const ord = simulateAggregatorOrder(Math.random() > 0.5 ? "Swiggy" : "Zomato");
                showToast(`Incoming ${ord.channel} Order #${ord.tokenNumber} pushed to KDS!`);
              }}
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold hover:bg-orange-100"
            >
              <Sparkles className="w-3.5 h-3.5" /> + Swiggy/Zomato
            </button>
            <button
              onClick={toggleOfflineMode}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                offlineMode
                  ? "bg-amber-100 text-amber-900 border-amber-300"
                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}
            >
              {offlineMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{offlineMode ? "Offline Mode" : "Online"}</span>
            </button>
            {offlineCount > 0 && (
              <button
                onClick={() => {
                  const n = syncOfflineOrders();
                  showToast(`Synced ${n} offline order(s) to cloud!`);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-bold"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Sync ({offlineCount})
              </button>
            )}
            <button
              onClick={() => setShowDayClose(true)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold text-ink-800 hover:bg-gray-50"
            >
              <FileText className="w-3.5 h-3.5" /> Day Close
            </button>
          </div>
        }
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-ink-950 text-white px-4 py-3 rounded-2xl shadow-elevated text-xs sm:text-sm font-bold flex items-center gap-2 border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Main 3-Section POS Workspace */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT + CENTER: ORDER TYPE, TABLES & MENU */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          {/* Top Bar: Order Type + Search */}
          <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="grid grid-cols-3 gap-1.5 bg-gray-100 p-1 rounded-xl">
              {(["dine-in", "takeaway", "delivery"] as OrderType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setOrderType(t)}
                  className={`px-3 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wide transition ${
                    orderType === t ? "bg-brand-600 text-white shadow-sm" : "text-gray-600 hover:text-ink-950"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-1 sm:max-w-sm">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search dish or code..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
              <button
                onClick={() => setVegOnly((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border whitespace-nowrap ${
                  vegOnly ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "border-gray-200 text-gray-600"
                }`}
              >
                ● Veg
              </button>
            </div>
          </div>

          {/* Table Selector Strip for Dine-In */}
          {orderType === "dine-in" && (
            <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                  Select Table (Click occupied table to settle bill)
                </span>
                <button
                  onClick={() => setShowMergeModal(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
                >
                  <Merge className="w-3.5 h-3.5" /> Merge Tables
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {tables.map((t) => {
                  const selected = t.id === selectedTableId;
                  const statusColor =
                    t.status === "free"
                      ? "bg-gray-50 border-gray-200 text-ink-800"
                      : t.status === "bill_requested"
                        ? "bg-amber-50 border-amber-400 text-amber-900"
                        : "bg-brand-50 border-brand-400 text-brand-800";
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSelectedTableId(t.id);
                        setCart([]);
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-left shrink-0 transition ${statusColor} ${
                        selected ? "ring-2 ring-ink-950" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold">{t.number}</span>
                        {t.waiterCallPending && <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />}
                      </div>
                      <p className="text-[10px] font-semibold opacity-75 capitalize">{t.status.replace("_", " ")}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === "all"
                  ? "bg-ink-950 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              All Items
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? "bg-ink-950 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredMenu.map((item) => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="text-left bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft hover:border-brand-500 hover:shadow-elevated transition active:scale-[0.98] flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-24 rounded-xl overflow-hidden mb-2.5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <span
                      className={`absolute top-1.5 left-1.5 w-4 h-4 rounded bg-white flex items-center justify-center border ${
                        item.vegType === "veg" ? "border-emerald-600" : "border-red-600"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.vegType === "veg" ? "bg-emerald-600" : "bg-red-600"
                        }`}
                      />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-ink-950 leading-snug line-clamp-2">
                    {item.name}
                  </p>
                  <p className="text-[10px] font-semibold text-gray-400 mt-0.5">{item.station}</p>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-ink-950">₹{item.price}</span>
                  <span className="px-2 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-extrabold">
                    + Add
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: LIVE BILLING PANEL */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200/80 shadow-elevated flex flex-col justify-between lg:sticky lg:top-16 lg:max-h-[calc(100vh-5rem)] overflow-hidden">
          {/* Bill Header */}
          <div className="p-4 border-b border-gray-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-ink-950">
                  {orderType === "dine-in"
                    ? `Table ${selectedTable?.number || "Select"}`
                    : `${orderType.toUpperCase()} Bill`}
                </h2>
                <p className="text-[11px] text-gray-500">
                  {activeTableOrder && cart.length === 0
                    ? `Running Order ${activeTableOrder.orderNumber}`
                    : "New KOT / Invoice"}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowSplitModal(true)}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-ink-800"
                  title="Split Bill"
                >
                  <Split className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCart([])}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-500"
                  title="Clear Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Guest Name / Phone (optional)"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5 min-h-[180px]">
            {displayItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 text-gray-400">
                <ChefHat className="w-10 h-10 mb-2 opacity-40" />
                <p className="text-sm font-bold text-gray-500">Tap menu items to start billing</p>
                <p className="text-xs">Or select an occupied table to settle</p>
              </div>
            ) : (
              displayItems.map((it) => (
                <div key={it.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gray-50">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-ink-950 truncate">{it.name}</p>
                    <p className="text-[11px] text-gray-500">₹{it.price} × {it.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {cart.length > 0 && (
                      <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-0.5">
                        <button onClick={() => updateQty(it.id, -1)} className="p-1 hover:bg-gray-100 rounded">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-extrabold w-5 text-center">{it.quantity}</span>
                        <button onClick={() => updateQty(it.id, 1)} className="p-1 hover:bg-gray-100 rounded">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    <span className="text-xs font-extrabold text-ink-950 min-w-[46px] text-right">
                      ₹{it.price * it.quantity}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totals & Payment Controls */}
          <div className="p-4 border-t border-gray-100 bg-gray-50/70 space-y-3">
            {/* Coupon & Discount */}
            <div className="flex gap-1.5">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon (WELCOME10)"
                className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs uppercase"
              />
              <button
                onClick={applyCoupon}
                className="px-3 py-1.5 rounded-lg bg-ink-950 text-white text-xs font-bold"
              >
                Apply
              </button>
              <button
                onClick={() => setDiscountPercent(discountPercent === 10 ? 0 : 10)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border ${
                  discountPercent === 10 ? "bg-brand-50 border-brand-500 text-brand-700" : "bg-white border-gray-200"
                }`}
              >
                10%
              </button>
            </div>

            {/* GST Breakdown */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>CGST (2.5%) + SGST (2.5%)</span>
                <span>₹{(cgst + sgst).toFixed(2)}</span>
              </div>
              {packaging > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Packaging Charge</span>
                  <span>₹{packaging}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-ink-950 pt-1.5 border-t border-gray-200">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* Payment Mode */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { mode: "UPI" as PaymentMode, icon: Smartphone },
                { mode: "Cash" as PaymentMode, icon: Banknote },
                { mode: "Card" as PaymentMode, icon: CreditCard },
                { mode: "Split" as PaymentMode, icon: Split },
              ].map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.mode}
                    onClick={() => setPaymentMode(p.mode)}
                    className={`py-2 rounded-xl text-[11px] font-bold flex flex-col items-center gap-0.5 border transition ${
                      paymentMode === p.mode
                        ? "bg-ink-950 text-white border-ink-950"
                        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{p.mode}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleGenerateKot}
                className="py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold transition"
              >
                KOT &amp; Send KDS
              </button>
              <button
                onClick={handleSettleAndPrint}
                className="py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-extrabold shadow-brand inline-flex items-center justify-center gap-1.5 transition"
              >
                <Printer className="w-4 h-4" /> Settle &amp; Print
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 80mm Thermal Receipt Preview Modal */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-emerald-600">✓ Cash Drawer Opened</span>
              <button onClick={() => setReceiptOrder(null)} className="p-1 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-4 font-mono text-xs text-ink-900 space-y-2">
              <div className="text-center border-b border-dashed border-gray-300 pb-2">
                <p className="font-extrabold text-sm">SPICE ROUTE KITCHEN</p>
                <p className="text-[10px]">Koramangala 4th Block, Bengaluru</p>
                <p className="text-[10px]">GSTIN: 29AABCS1429B1Z5 | FSSAI: 11223344556677</p>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>Bill: {receiptOrder.orderNumber}</span>
                <span>Token: #{receiptOrder.tokenNumber}</span>
              </div>
              <div className="border-y border-dashed border-gray-300 py-2 space-y-1">
                {receiptOrder.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>{it.quantity}× {it.name}</span>
                    <span>₹{it.price * it.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-0.5 text-[11px]">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{receiptOrder.subtotal}</span></div>
                <div className="flex justify-between"><span>CGST 2.5% + SGST 2.5%</span><span>₹{(receiptOrder.cgst + receiptOrder.sgst).toFixed(2)}</span></div>
                <div className="flex justify-between font-extrabold text-sm pt-1">
                  <span>TOTAL ({receiptOrder.paymentMode})</span>
                  <span>₹{receiptOrder.total}</span>
                </div>
              </div>
              <p className="text-center text-[10px] pt-2 text-gray-500">Thank you for dining with us! Powered by DinePulse</p>
            </div>

            <button
              onClick={() => {
                window.print();
                setReceiptOrder(null);
              }}
              className="w-full py-2.5 rounded-xl bg-ink-950 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print Thermal Receipt
            </button>
          </div>
        </div>
      )}

      {/* Split Bill Modal */}
      {showSplitModal && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Split Bill Calculator</h3>
              <button onClick={() => setShowSplitModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-gray-500">Total Bill: <strong>₹{grandTotal}</strong></p>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl">
              <span className="text-xs font-bold">Split equally between:</span>
              <div className="flex items-center gap-2">
                <button onClick={() => setSplitWays(Math.max(2, splitWays - 1))} className="w-7 h-7 rounded bg-white border font-bold">-</button>
                <span className="font-extrabold">{splitWays}</span>
                <button onClick={() => setSplitWays(splitWays + 1)} className="w-7 h-7 rounded bg-white border font-bold">+</button>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-brand-50 text-center">
              <p className="text-xs font-bold text-brand-700">Per Guest Share</p>
              <p className="text-3xl font-extrabold text-brand-600">₹{Math.ceil(grandTotal / splitWays)}</p>
            </div>
            <button onClick={() => setShowSplitModal(false)} className="w-full py-2.5 rounded-xl bg-ink-950 text-white text-sm font-bold">
              Done
            </button>
          </div>
        </div>
      )}

      {/* Merge Tables Modal */}
      {showMergeModal && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Merge Running Tables</h3>
              <button onClick={() => setShowMergeModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <select
                value={mergeSrc}
                onChange={(e) => setMergeSrc(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
              >
                <option value="">Select Source Table</option>
                {occupiedTables.map((t) => (
                  <option key={t.id} value={t.id}>{t.number} ({t.section})</option>
                ))}
              </select>
              <select
                value={mergeTgt}
                onChange={(e) => setMergeTgt(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
              >
                <option value="">Merge Into Target Table</option>
                {occupiedTables.map((t) => (
                  <option key={t.id} value={t.id}>{t.number} ({t.section})</option>
                ))}
              </select>
              <button
                onClick={() => {
                  const ok = mergeTables(mergeSrc, mergeTgt);
                  showToast(ok ? "Tables merged into one combined bill!" : "Select two distinct running tables");
                  setShowMergeModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-sm font-bold"
              >
                Merge Bills
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Day Close Modal */}
      {showDayClose && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Day Close (Z-Report)</h3>
              <button onClick={() => setShowDayClose(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2 text-sm bg-gray-50 p-4 rounded-2xl">
              <div className="flex justify-between"><span>Total Orders Today</span><strong>{orders.length}</strong></div>
              <div className="flex justify-between"><span>Total Gross Revenue</span><strong>₹{orders.reduce((s, o) => s + o.total, 0).toLocaleString("en-IN")}</strong></div>
              <div className="flex justify-between"><span>Offline Queue Pending</span><strong>{offlineCount}</strong></div>
              <div className="flex justify-between"><span>Open Tables</span><strong>{occupiedTables.length}</strong></div>
            </div>
            <button
              onClick={() => {
                setShowDayClose(false);
                showToast("Day-End Z-Report emailed to Owner & synced!");
              }}
              className="w-full py-3 rounded-xl bg-ink-950 text-white text-sm font-bold"
            >
              Confirm Day Close &amp; Send Z-Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
