"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChefHat,
  Clock,
  CheckCircle2,
  Flame,
  ArrowRightCircle,
  RotateCcw,
  Volume2,
  VolumeX,
  Layers,
  AlertTriangle,
} from "lucide-react";
import { AppTopbar } from "@/components/layout/AppTopbar";
import { Modal } from "@/components/ui/Modal";
import { usePos } from "@/context/PosContext";
import { KitchenStation } from "@/types/pos";

const STATIONS: ("All Stations" | KitchenStation)[] = [
  "All Stations",
  "Main Kitchen",
  "Tandoor",
  "Bar & Beverages",
  "Desserts",
];

function playKitchenChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch {
    // ignore audio autoplay restrictions
  }
}

export default function KdsPage() {
  const { orders, updateKotStatus, recallKot, toggleOrderItemPrepared } = usePos();
  const [station, setStation] = useState<"All Stations" | KitchenStation>("All Stations");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "preparing" | "ready">("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "dine-in" | "delivery" | "takeaway">("all");
  const [showAllDay, setShowAllDay] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [recallModalOpen, setRecallModalOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  const prevCountRef = useRef<number>(0);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(id);
  }, []);

  const allActiveKots = useMemo(
    () => orders.filter((o) => o.status !== "cancelled" && o.kotStatus !== "bumped"),
    [orders]
  );

  // Chime when a new KOT arrives
  useEffect(() => {
    if (prevCountRef.current > 0 && allActiveKots.length > prevCountRef.current && soundEnabled) {
      playKitchenChime();
    }
    prevCountRef.current = allActiveKots.length;
  }, [allActiveKots.length, soundEnabled]);

  const bumpedKots = useMemo(
    () => orders.filter((o) => o.status !== "cancelled" && o.kotStatus === "bumped").slice(0, 10),
    [orders]
  );

  const activeKots = useMemo(() => {
    return allActiveKots.filter((o) => {
      if (station !== "All Stations" && !o.items.some((i) => i.station === station)) return false;
      if (statusFilter !== "all" && o.kotStatus !== statusFilter) return false;
      if (typeFilter !== "all" && o.type !== typeFilter) return false;
      return true;
    });
  }, [allActiveKots, station, statusFilter, typeFilter]);

  // All-Day Item Batch Summary (unprepared items across active tickets)
  const allDayCounts = useMemo(() => {
    const map = new Map<string, { name: string; qty: number; station: string }>();
    for (const order of activeKots) {
      for (const it of order.items) {
        if (it.prepared) continue;
        if (station !== "All Stations" && it.station !== station) continue;
        const existing = map.get(it.name);
        if (existing) {
          existing.qty += it.quantity;
        } else {
          map.set(it.name, { name: it.name, qty: it.quantity, station: it.station });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => b.qty - a.qty);
  }, [activeKots, station]);

  const pendingCount = allActiveKots.filter((o) => o.kotStatus === "pending").length;
  const cookingCount = allActiveKots.filter((o) => o.kotStatus === "preparing").length;
  const readyCount = allActiveKots.filter((o) => o.kotStatus === "ready").length;
  const overdueCount = allActiveKots.filter((o) => Math.floor((now - o.createdAt) / 60000) >= 15).length;

  return (
    <div className="min-h-screen bg-[#090D16] text-white flex flex-col">
      <AppTopbar
        title="Kitchen Display System (KDS)"
        subtitle="Live KOT & Station Expo"
        badge={`${allActiveKots.length} LIVE`}
        dark
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAllDay((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                showAllDay
                  ? "bg-brand-600/20 border-brand-500/60 text-brand-300"
                  : "bg-white/5 border-white/10 text-gray-300"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">All-Day Count</span>
            </button>
            <button
              onClick={() => setRecallModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-gray-200 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Recall ({bumpedKots.length})</span>
            </button>
            <button
              onClick={() => setSoundEnabled((v) => !v)}
              title={soundEnabled ? "Mute KOT chime" : "Enable KOT chime"}
              className={`p-2 rounded-lg border transition ${
                soundEnabled
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-white/5 border-white/10 text-gray-400"
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        }
      />

      {/* Station + Status + Metrics Bar */}
      <div className="border-b border-white/10 bg-ink-950/90 px-4 py-3 space-y-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Station Tabs with live counts */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {STATIONS.map((st) => {
              const count =
                st === "All Stations"
                  ? allActiveKots.length
                  : allActiveKots.filter((o) => o.items.some((i) => i.station === st)).length;
              return (
                <button
                  key={st}
                  onClick={() => setStation(st)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition flex items-center gap-1.5 ${
                    station === st
                      ? "bg-brand-600 text-white shadow-brand"
                      : "bg-white/10 text-gray-300 hover:bg-white/15"
                  }`}
                >
                  <span>{st}</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/25 text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Live Kitchen KPIs */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-gray-200">New: {pendingCount}</span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300">Cooking: {cookingCount}</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300">Ready: {readyCount}</span>
            {overdueCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 text-white animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" /> Overdue: {overdueCount}
              </span>
            )}
          </div>
        </div>

        {/* Secondary Filters: Status + Order Type */}
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "pending", "preparing", "ready"] as const).map((sf) => (
              <button
                key={sf}
                onClick={() => setStatusFilter(sf)}
                className={`px-3 py-1 rounded-lg font-bold capitalize transition ${
                  statusFilter === sf ? "bg-white text-ink-950" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {sf === "all" ? "All Status" : sf}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "dine-in", "delivery", "takeaway"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTypeFilter(tf)}
                className={`px-3 py-1 rounded-lg font-bold capitalize transition ${
                  typeFilter === tf ? "bg-white text-ink-950" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {tf === "all" ? "All Channels" : tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* All-Day Batch Summary Strip */}
      {showAllDay && allDayCounts.length > 0 && (
        <div className="border-b border-white/10 bg-[#0F1624] px-4 py-2.5">
          <div className="max-w-[1600px] mx-auto flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-400 shrink-0">
              All-Day Pending:
            </span>
            {allDayCounts.map((item) => (
              <span
                key={item.name}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 text-xs font-bold text-white whitespace-nowrap shrink-0"
              >
                <span className="text-amber-300 font-extrabold">{item.qty}×</span>
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* KOT Cards Grid */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6">
        {activeKots.length === 0 ? (
          <div className="py-24 text-center space-y-3">
            <ChefHat className="w-14 h-14 text-gray-600 mx-auto" />
            <h2 className="text-xl font-extrabold text-gray-300">All Kitchen Orders Cleared!</h2>
            <p className="text-sm text-gray-500">
              New KOTs from POS, Captain, QR, Storefront, or Kiosk will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {activeKots.map((order) => {
              const elapsedMins = Math.max(1, Math.floor((now - order.createdAt) / 60000));
              const isOverdue = elapsedMins >= 15;
              const timerColor = isOverdue
                ? "bg-red-600 text-white"
                : elapsedMins >= 10
                  ? "bg-amber-500 text-ink-950"
                  : "bg-emerald-600 text-white";

              const visibleItems =
                station === "All Stations"
                  ? order.items
                  : order.items.filter((i) => i.station === station);

              const doneCount = visibleItems.filter((i) => i.prepared).length;
              const pct = Math.round((doneCount / Math.max(1, visibleItems.length)) * 100);

              return (
                <div
                  key={order.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between bg-[#111827] transition ${
                    order.kotStatus === "ready"
                      ? "border-emerald-500/80 ring-1 ring-emerald-500/40"
                      : isOverdue
                        ? "border-red-500/80 ring-1 ring-red-500/30"
                        : "border-white/15"
                  }`}
                >
                  <div>
                    {/* Ticket Header */}
                    <div className="p-4 border-b border-white/10 bg-white/5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-extrabold text-white">#{order.tokenNumber}</span>
                            <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-extrabold uppercase text-amber-300">
                              {order.channel}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 font-semibold mt-0.5">
                            {order.tableNumber ? `Table ${order.tableNumber}` : order.type.toUpperCase()} · {order.orderNumber}
                          </p>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold ${timerColor}`}>
                          <Clock className="w-3.5 h-3.5" /> {elapsedMins}m
                        </span>
                      </div>

                      {/* Prep Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-gray-400">
                          <span>Items Prepared</span>
                          <span>
                            {doneCount}/{visibleItems.length} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-emerald-400 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="p-4 space-y-2.5">
                      {visibleItems.map((it) => (
                        <button
                          key={it.id}
                          onClick={() => toggleOrderItemPrepared(order.id, it.id)}
                          className={`w-full text-left p-2.5 rounded-xl border transition flex items-start justify-between gap-2 ${
                            it.prepared
                              ? "bg-emerald-500/15 border-emerald-500/40 line-through text-emerald-300"
                              : "bg-white/5 border-white/10 hover:bg-white/10 text-white"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-extrabold flex items-center gap-1.5">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  it.vegType === "veg" ? "bg-emerald-400" : "bg-red-400"
                                }`}
                              />
                              <span className="text-brand-400">{it.quantity}×</span>
                              <span>{it.name}</span>
                            </p>
                            {(it.variantName || it.addonNames?.length) && (
                              <p className="text-[11px] text-sky-300 font-semibold mt-0.5">
                                {[it.variantName, ...(it.addonNames || [])].filter(Boolean).join(" · ")}
                              </p>
                            )}
                            {it.notes && (
                              <p className="text-xs text-amber-300 font-bold mt-1 bg-amber-500/15 px-2 py-0.5 rounded inline-block">
                                Note: {it.notes}
                              </p>
                            )}
                            <p className="text-[10px] text-gray-400 mt-1">{it.station}</p>
                          </div>
                          {it.prepared && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="p-3 border-t border-white/10 bg-black/20 grid grid-cols-2 gap-2">
                    {order.kotStatus === "pending" && (
                      <button
                        onClick={() => updateKotStatus(order.id, "preparing")}
                        className="col-span-2 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-ink-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <Flame className="w-4 h-4" /> Start Preparing
                      </button>
                    )}
                    {order.kotStatus === "preparing" && (
                      <button
                        onClick={() => updateKotStatus(order.id, "ready")}
                        className="col-span-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-ink-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Mark Ready (Push to Token TV)
                      </button>
                    )}
                    {order.kotStatus === "ready" && (
                      <button
                        onClick={() => updateKotStatus(order.id, "bumped")}
                        className="col-span-2 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <ArrowRightCircle className="w-4 h-4" /> Bump / Handed Over
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Recall Recently Bumped Tickets Modal */}
      <Modal open={recallModalOpen} onClose={() => setRecallModalOpen(false)} title="Recall Bumped KOTs">
        <div className="space-y-3">
          {bumpedKots.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-6">No bumped KOT tickets to recall.</p>
          ) : (
            bumpedKots.map((o) => (
              <div
                key={o.id}
                className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold text-ink-950">
                    Token #{o.tokenNumber} · {o.tableNumber ? `Table ${o.tableNumber}` : o.channel}
                  </p>
                  <p className="text-xs text-gray-500">
                    {o.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                  </p>
                </div>
                <button
                  onClick={() => {
                    recallKot(o.id);
                    setRecallModalOpen(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-ink-950 hover:bg-ink-800 text-white text-xs font-bold shrink-0"
                >
                  Recall
                </button>
              </div>
            ))
          )}
        </div>
      </Modal>
    </div>
  );
}
