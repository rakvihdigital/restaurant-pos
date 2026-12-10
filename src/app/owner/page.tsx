"use client";

import React from "react";
import Link from "next/link";
import { IndianRupee, Receipt, Percent, AlertTriangle, ArrowRight } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { OUTLETS } from "@/data/seedData";
import { StatCard } from "@/components/ui/StatCard";
import { PageHeader } from "@/components/ui/PageHeader";

export default function OwnerDashboardPage() {
  const { orders, inventory, ownerAlerts } = usePos();

  const validOrders = orders.filter((o) => o.status !== "cancelled");
  const liveSales = validOrders.reduce((s, o) => s + o.total, 0);
  const avgBill = validOrders.length ? Math.round(liveSales / validOrders.length) : 0;
  const totalGst = validOrders.reduce((s, o) => s + o.cgst + o.sgst, 0);
  const lowStockCount = inventory.filter((i) => i.currentStock <= i.minThreshold).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Outlet Dashboard"
        description="Live revenue pulse, GST liability, hourly sales distribution, and kitchen alerts."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Today's Revenue"
          value={`₹${(68450 + liveSales).toLocaleString("en-IN")}`}
          subtext="+14.2% vs last Thursday"
          subtextTone="positive"
          icon={IndianRupee}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          label="Orders Processed"
          value={validOrders.length}
          subtext={`Avg. Bill Value: ₹${avgBill}`}
          icon={Receipt}
        />
        <StatCard
          label="GST Collected (5%)"
          value={`₹${Math.round(totalGst).toLocaleString("en-IN")}`}
          subtext="CGST 2.5% + SGST 2.5%"
          icon={Percent}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />
        <StatCard
          label="Low Stock Alerts"
          value={lowStockCount}
          subtext="Ingredients below threshold"
          subtextTone={lowStockCount > 0 ? "danger" : "neutral"}
          icon={AlertTriangle}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Hourly Sales Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-gray-200/80 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-ink-950">Hourly Sales Trend (Today)</h2>
            <Link href="/owner/reports" className="text-xs font-bold text-brand-600 inline-flex items-center gap-1">
              Full Reports <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-52 pt-4">
            {[
              { hr: "12 PM", val: 48, amt: "₹14k" },
              { hr: "1 PM", val: 82, amt: "₹24k" },
              { hr: "2 PM", val: 74, amt: "₹21k" },
              { hr: "5 PM", val: 38, amt: "₹11k" },
              { hr: "7 PM", val: 65, amt: "₹19k" },
              { hr: "8 PM", val: 96, amt: "₹29k" },
              { hr: "9 PM", val: 88, amt: "₹26k" },
            ].map((bar) => (
              <div key={bar.hr} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[10px] font-bold text-gray-500">{bar.amt}</span>
                <div className="w-full bg-brand-50 rounded-t-xl relative overflow-hidden h-full flex items-end">
                  <div className="w-full bg-brand-600 rounded-t-xl transition-all" style={{ height: `${bar.val}%` }} />
                </div>
                <span className="text-[11px] font-bold text-gray-600">{bar.hr}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Outlets + Alerts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold text-ink-950">Outlet Comparison</h2>
            {OUTLETS.map((out) => (
              <div key={out.id} className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-extrabold text-ink-950">{out.name}</p>
                  <p className="text-sm font-extrabold text-brand-600">
                    ₹{out.todaySales.toLocaleString("en-IN")}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {out.orders} orders · {out.city}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-soft space-y-3">
            <h2 className="text-base font-extrabold text-ink-950">Recent Operational Alerts</h2>
            {ownerAlerts.slice(0, 3).map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs">
                <div className="flex justify-between font-extrabold text-ink-950">
                  <span>{a.title}</span>
                  <span className="text-gray-400 font-medium">{a.time}</span>
                </div>
                <p className="text-gray-500 mt-0.5">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
