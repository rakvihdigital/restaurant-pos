"use client";

import React, { useState } from "react";
import {
  Bell,
  ChefHat,
  Receipt,
  CheckCircle2,
  Plus,
  Minus,
  ArrowLeft,
  CreditCard,
  Search,
  UtensilsCrossed,
  Clock,
  Banknote,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { AppTopbar } from "@/components/layout/AppTopbar";
import { Modal } from "@/components/ui/Modal";
import { usePos } from "@/context/PosContext";
import { DiningTable, MenuItem, OrderItem, PaymentMode } from "@/types/pos";

const SECTIONS = ["All Sections", "Main Hall", "AC Lounge", "Rooftop Patio"] as const;
const QUICK_NOTES = ["Less Spicy", "No Onion/Garlic", "Jain", "Extra Crispy", "Serve First"];

export default function CaptainAppPage() {
  const {
    categories,
    tables,
    menuItems,
    orders,
    createOrder,
    appendItemsToOrder,
    requestTableBill,
    settleOrder,
    updateKotStatus,
    clearWaiterCall,
  } = usePos();

  const [sectionFilter, setSectionFilter] = useState<(typeof SECTIONS)[number]>("All Sections");
  const [activeTable, setActiveTable] = useState<DiningTable | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [itemNote, setItemNote] = useState("");

  const [settleModalOpen, setSettleModalOpen] = useState(false);
  const [settleMode, setSettleMode] = useState<PaymentMode>("UPI");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const currentTable = activeTable ? tables.find((t) => t.id === activeTable.id) || activeTable : null;
  const activeOrder = currentTable?.activeOrderId
    ? orders.find((o) => o.id === currentTable.activeOrderId)
    : undefined;

  const waiterCalls = tables.filter((t) => t.waiterCallPending);

  const visibleTables = tables.filter((t) =>
    sectionFilter === "All Sections" ? true : t.section === sectionFilter
  );

  const readyTablesCount = tables.filter((t) => {
    const ord = t.activeOrderId ? orders.find((o) => o.id === t.activeOrderId) : undefined;
    return ord?.kotStatus === "ready";
  }).length;

  const filteredMenu = menuItems.filter((m) => {
    if (!m.available) return false;
    if (selectedCategory !== "all" && m.categoryId !== selectedCategory) return false;
    if (vegOnly && m.vegType !== "veg") return false;
    if (search.trim() && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openCustomizeOrAdd = (m: MenuItem) => {
    if (m.variants.length > 1 || m.addons.length > 0) {
      setCustomizingItem(m);
      setSelectedVariantId(m.variants[0]?.id || "");
      setSelectedAddonIds([]);
      setItemNote("");
      return;
    }
    pushItemToCart(m, m.variants[0]?.name, 0, [], "");
  };

  const pushItemToCart = (
    m: MenuItem,
    variantName?: string,
    variantDelta = 0,
    addonList: { name: string; price: number }[] = [],
    notes = ""
  ) => {
    const unitPrice = m.price + variantDelta + addonList.reduce((s, a) => s + a.price, 0);
    const addonNames = addonList.map((a) => a.name);
    const key = `${m.id}|${variantName || ""}|${addonNames.join(",")}|${notes.trim()}`;

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          `${i.menuItemId}|${i.variantName || ""}|${(i.addonNames || []).join(",")}|${(i.notes || "").trim()}` ===
          key
      );
      if (idx >= 0) {
        return prev.map((it, i) => (i === idx ? { ...it, quantity: it.quantity + 1 } : it));
      }
      return [
        ...prev,
        {
          id: `cap-${Date.now()}-${Math.random()}`,
          menuItemId: m.id,
          name: m.name,
          price: unitPrice,
          quantity: 1,
          vegType: m.vegType,
          station: m.station,
          variantName,
          addonNames: addonNames.length ? addonNames : undefined,
          notes: notes.trim() || undefined,
        },
      ];
    });
  };

  const handleConfirmCustomize = () => {
    if (!customizingItem) return;
    const variant = customizingItem.variants.find((v) => v.id === selectedVariantId);
    const addons = customizingItem.addons.filter((a) => selectedAddonIds.includes(a.id));
    pushItemToCart(customizingItem, variant?.name, variant?.priceDelta || 0, addons, itemNote);
    setCustomizingItem(null);
  };

  const handleSendKot = () => {
    if (!currentTable || cart.length === 0) return;

    if (activeOrder) {
      appendItemsToOrder(activeOrder.id, cart);
      notify(`Additional KOT (${cart.reduce((s, c) => s + c.quantity, 0)} items) appended to ${currentTable.number} → KDS!`);
    } else {
      const ord = createOrder({
        type: "dine-in",
        channel: "Captain",
        tableId: currentTable.id,
        tableNumber: currentTable.number,
        items: cart,
      });
      notify(`KOT #${ord.tokenNumber} fired for ${currentTable.number} → KDS!`);
    }
    setCart([]);
  };

  const handleCollectPayment = () => {
    if (!activeOrder || !currentTable) return;
    settleOrder(activeOrder.id, settleMode);
    notify(`Settled ₹${activeOrder.total} via ${settleMode} for ${currentTable.number}!`);
    setSettleModalOpen(false);
    setActiveTable(null);
    setCart([]);
  };

  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AppTopbar
        title="Captain Waiter App"
        subtitle="Spice Route — Koramangala"
        badge={readyTablesCount > 0 ? `${readyTablesCount} FOOD READY` : "TABLESIDE"}
      />

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-ink-950 text-white px-4 py-3 rounded-2xl shadow-elevated text-xs font-bold flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5">
        {/* Waiter Call Alert Banner */}
        {waiterCalls.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-red-800 text-sm font-bold">
              <Bell className="w-5 h-5 text-red-600 animate-bounce" />
              <span>Guest called waiter at: {waiterCalls.map((t) => t.number).join(", ")}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {waiterCalls.map((t) => (
                <button
                  key={t.id}
                  onClick={() => clearWaiterCall(t.id)}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                >
                  Acknowledge {t.number}
                </button>
              ))}
            </div>
          </div>
        )}

        {!currentTable ? (
          /* FLOOR MAP VIEW */
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-ink-950">Floor &amp; Table View</h1>
                <p className="text-xs sm:text-sm text-gray-500">
                  Tap any table to take orders, add running KOTs, check kitchen status, or settle bills.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gray-300" /> Free</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-600" /> Occupied</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Food Ready</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Bill Req</span>
              </div>
            </div>

            {/* Section Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {SECTIONS.map((sec) => {
                const count =
                  sec === "All Sections"
                    ? tables.length
                    : tables.filter((t) => t.section === sec).length;
                return (
                  <button
                    key={sec}
                    onClick={() => setSectionFilter(sec)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                      sectionFilter === sec
                        ? "bg-ink-950 text-white"
                        : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {sec} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {visibleTables.map((t) => {
                const tableOrder = t.activeOrderId
                  ? orders.find((o) => o.id === t.activeOrderId)
                  : undefined;
                const isFoodReady = tableOrder?.kotStatus === "ready";

                const cardStyle =
                  t.status === "free"
                    ? "bg-white border-gray-200"
                    : isFoodReady
                      ? "bg-emerald-50 border-emerald-400 ring-1 ring-emerald-300"
                      : t.status === "bill_requested"
                        ? "bg-amber-50 border-amber-400"
                        : "bg-brand-50/70 border-brand-300";

                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTable(t)}
                    className={`p-4 rounded-2xl border text-left shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition relative flex flex-col justify-between min-h-[132px] ${cardStyle}`}
                  >
                    {t.waiterCallPending && (
                      <span className="absolute top-3 right-3 w-3 h-3 rounded-full bg-red-600 animate-ping" />
                    )}
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-lg font-extrabold text-ink-950">{t.number}</p>
                        {tableOrder && (
                          <span className="text-xs font-extrabold text-ink-900">
                            ₹{tableOrder.total}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-semibold text-gray-500 mt-0.5">
                        {t.section} · {t.seats} Seats
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {isFoodReady ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase">
                          <Sparkles className="w-3 h-3" /> Food Ready
                        </span>
                      ) : (
                        <span className="inline-block px-2 py-0.5 rounded-md bg-white/85 text-[10px] font-extrabold uppercase text-ink-800">
                          {t.status.replace("_", " ")}
                        </span>
                      )}
                      {tableOrder && (
                        <span className="text-[10px] font-bold text-gray-500">
                          {tableOrder.items.reduce((s, i) => s + i.quantity, 0)} items
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* TABLE ORDERING VIEW */
          <div className="space-y-4">
            {/* Table Action Bar */}
            <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-soft flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setActiveTable(null);
                    setCart([]);
                  }}
                  className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-lg font-extrabold text-ink-950">
                    Table {currentTable.number} · {currentTable.section}
                  </h2>
                  <p className="text-xs text-gray-500 capitalize">
                    {currentTable.status.replace("_", " ")}
                    {activeOrder ? ` · Token #${activeOrder.tokenNumber} · Running ₹${activeOrder.total}` : " · New Guest"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeOrder && activeOrder.kotStatus === "ready" && (
                  <button
                    onClick={() => {
                      updateKotStatus(activeOrder.id, "bumped");
                      notify(`Marked ${currentTable.number} order as Served!`);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-extrabold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Served
                  </button>
                )}
                {activeOrder && (
                  <>
                    <button
                      onClick={() => {
                        requestTableBill(currentTable.id);
                        notify(`Bill requested for ${currentTable.number} at Cashier POS!`);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold"
                    >
                      <Receipt className="w-3.5 h-3.5" /> Request Bill
                    </button>
                    <button
                      onClick={() => setSettleModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
                    >
                      <CreditCard className="w-3.5 h-3.5" /> Collect ₹{activeOrder.total}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Searchable Menu */}
              <div className="lg:col-span-7 space-y-3">
                <div className="bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-soft space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[180px]">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search dishes..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-brand-500"
                      />
                    </div>
                    <button
                      onClick={() => setVegOnly((v) => !v)}
                      className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
                        vegOnly
                          ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                          : "bg-white border-gray-200 text-gray-600"
                      }`}
                    >
                      ● Veg Only
                    </button>
                  </div>

                  <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                        selectedCategory === "all" ? "bg-ink-950 text-white" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      All
                    </button>
                    {categories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCategory(c.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                          selectedCategory === c.id ? "bg-ink-950 text-white" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredMenu.map((m) => (
                    <div
                      key={m.id}
                      className="bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-soft flex items-center justify-between gap-3 hover:border-brand-300 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              m.vegType === "veg" ? "bg-emerald-600" : "bg-red-600"
                            }`}
                          />
                          <p className="text-sm font-extrabold text-ink-950 truncate">{m.name}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          ₹{m.price} · {m.station}
                          {(m.variants.length > 1 || m.addons.length > 0) && " · Customizable"}
                        </p>
                      </div>
                      <button
                        onClick={() => openCustomizeOrAdd(m)}
                        className="px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-600 hover:text-white text-brand-700 text-xs font-extrabold transition shrink-0"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Running KOT + New KOT Cart */}
              <div className="lg:col-span-5 space-y-4">
                {/* New KOT Cart */}
                <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-elevated space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-ink-950">
                      {activeOrder ? "Add Items to Running Bill" : "New Table KOT"} ({cart.reduce((s, i) => s + i.quantity, 0)})
                    </h3>
                    {cart.length > 0 && (
                      <span className="text-xs font-extrabold text-brand-600">₹{cartSubtotal}</span>
                    )}
                  </div>

                  {cart.length === 0 ? (
                    <p className="text-xs text-gray-400 py-5 text-center">
                      Tap dishes on the left to punch a new KOT
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {cart.map((c) => (
                        <div key={c.id} className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="min-w-0">
                              <p className="font-extrabold text-ink-950 truncate">{c.name}</p>
                              {(c.variantName || c.addonNames?.length) && (
                                <p className="text-[11px] text-gray-500">
                                  {[c.variantName, ...(c.addonNames || [])].filter(Boolean).join(" · ")}
                                </p>
                              )}
                              {c.notes && (
                                <p className="text-[11px] font-bold text-amber-700">Note: {c.notes}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() =>
                                  setCart((prev) =>
                                    prev
                                      .map((x) => (x.id === c.id ? { ...x, quantity: x.quantity - 1 } : x))
                                      .filter((x) => x.quantity > 0)
                                  )
                                }
                                className="p-1 rounded bg-white border border-gray-200"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-extrabold w-4 text-center">{c.quantity}</span>
                              <button
                                onClick={() =>
                                  setCart((prev) =>
                                    prev.map((x) => (x.id === c.id ? { ...x, quantity: x.quantity + 1 } : x))
                                  )
                                }
                                className="p-1 rounded bg-white border border-gray-200"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    disabled={cart.length === 0}
                    onClick={handleSendKot}
                    className="w-full py-3 rounded-xl bg-brand-600 disabled:opacity-40 hover:bg-brand-700 text-white text-sm font-extrabold shadow-brand inline-flex items-center justify-center gap-2 transition"
                  >
                    <ChefHat className="w-4 h-4" />
                    <span>{activeOrder ? "Fire Additional KOT to Kitchen" : "Send KOT to Kitchen"}</span>
                  </button>
                </div>

                {/* Running Order Panel */}
                {activeOrder && (
                  <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-soft space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-extrabold text-ink-950 flex items-center gap-1.5">
                        <UtensilsCrossed className="w-4 h-4 text-brand-600" />
                        <span>Running Order (#{activeOrder.tokenNumber})</span>
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          activeOrder.kotStatus === "ready"
                            ? "bg-emerald-100 text-emerald-800"
                            : activeOrder.kotStatus === "preparing"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        KDS: {activeOrder.kotStatus}
                      </span>
                    </div>

                    <div className="divide-y divide-gray-100">
                      {activeOrder.items.map((it) => (
                        <div key={it.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                          <div>
                            <p className="font-bold text-ink-900">
                              {it.quantity}× {it.name}
                            </p>
                            {it.notes && <p className="text-[11px] text-amber-700">Note: {it.notes}</p>}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                                it.prepared
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {it.prepared ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              {it.prepared ? "Ready" : "Cooking"}
                            </span>
                            <span className="font-extrabold text-ink-950">₹{it.price * it.quantity}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-extrabold text-ink-950">
                      <span>Running Total (Incl. GST)</span>
                      <span className="text-sm">₹{activeOrder.total}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Variant & Add-on Picker Modal */}
      <Modal
        open={!!customizingItem}
        onClose={() => setCustomizingItem(null)}
        title={customizingItem ? `Customize — ${customizingItem.name}` : "Customize"}
      >
        {customizingItem && (
          <div className="space-y-4">
            {customizingItem.variants.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">Portion / Variant</p>
                <div className="grid grid-cols-2 gap-2">
                  {customizingItem.variants.map((v) => (
                    <button
                      type="button"
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-bold transition ${
                        selectedVariantId === v.id
                          ? "bg-brand-50 border-brand-500 text-brand-700"
                          : "border-gray-200 text-ink-800"
                      }`}
                    >
                      <p>{v.name}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {v.priceDelta > 0 ? `+₹${v.priceDelta}` : "Base price"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {customizingItem.addons.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">Optional Add-Ons</p>
                <div className="space-y-1.5">
                  {customizingItem.addons.map((a) => {
                    const checked = selectedAddonIds.includes(a.id);
                    return (
                      <label
                        key={a.id}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-gray-200 text-xs font-bold cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setSelectedAddonIds((prev) =>
                                checked ? prev.filter((id) => id !== a.id) : [...prev, a.id]
                              )
                            }
                            className="rounded text-brand-600"
                          />
                          {a.name}
                        </span>
                        <span className="text-brand-600">+₹{a.price}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500">Kitchen Note</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_NOTES.map((qn) => (
                  <button
                    type="button"
                    key={qn}
                    onClick={() => setItemNote(qn)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      itemNote === qn ? "bg-ink-950 text-white border-ink-950" : "border-gray-200 text-gray-600"
                    }`}
                  >
                    {qn}
                  </button>
                ))}
              </div>
              <input
                value={itemNote}
                onChange={(e) => setItemNote(e.target.value)}
                placeholder="Custom chef instruction..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs"
              />
            </div>

            <button
              onClick={handleConfirmCustomize}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-extrabold shadow-brand"
            >
              Add to KOT
            </button>
          </div>
        )}
      </Modal>

      {/* Collect Payment Modal */}
      <Modal
        open={settleModalOpen}
        onClose={() => setSettleModalOpen(false)}
        title={currentTable ? `Collect Payment — ${currentTable.number}` : "Collect Payment"}
      >
        {activeOrder && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500">Total Payable (Incl. GST)</span>
              <span className="text-2xl font-extrabold text-ink-950">₹{activeOrder.total}</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { mode: "UPI" as PaymentMode, icon: Smartphone, label: "UPI / QR" },
                { mode: "Cash" as PaymentMode, icon: Banknote, label: "Cash" },
                { mode: "Card" as PaymentMode, icon: CreditCard, label: "Card" },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.mode}
                    type="button"
                    onClick={() => setSettleMode(opt.mode)}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-extrabold transition ${
                      settleMode === opt.mode
                        ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                        : "border-gray-200 text-gray-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleCollectPayment}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold"
            >
              Confirm ₹{activeOrder.total} Paid ({settleMode})
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
