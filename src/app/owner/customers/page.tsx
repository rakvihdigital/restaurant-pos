"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { PageHeader } from "@/components/ui/PageHeader";

export default function OwnerCustomersPage() {
  const { customers } = usePos();
  const [search, setSearch] = useState("");

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Guest CRM & Loyalty"
        description="Track repeat diners, lifetime spend, loyalty points, and VIP tiers."
      />

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guest by name or phone..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-soft space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-extrabold text-ink-950">{c.name}</p>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                {c.tier}
              </span>
            </div>
            <p className="text-xs text-gray-500">{c.phone}</p>
            <p className="text-xs text-gray-400">{c.email}</p>
            <div className="pt-3 border-t border-gray-100 flex justify-between text-xs">
              <span className="text-gray-500">{c.visits} Visits</span>
              <span className="font-extrabold text-ink-950">₹{c.totalSpent.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-xs font-extrabold text-brand-600">{c.loyaltyPoints} Loyalty Points</p>
          </div>
        ))}
      </div>
    </div>
  );
}
