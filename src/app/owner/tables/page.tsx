"use client";

import React, { useState } from "react";
import { Printer, CheckCircle2 } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { PageHeader } from "@/components/ui/PageHeader";

export default function OwnerTablesPage() {
  const { tables, addTable } = usePos();
  const [newTable, setNewTable] = useState({
    number: "",
    section: "Main Hall" as "Main Hall" | "AC Lounge" | "Rooftop Patio",
    seats: 4,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tables, Floor Plan & Printers"
        description="Configure dining sections, seating capacity, and ESC/POS station printers."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-soft p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-extrabold text-ink-950">Dining Floor ({tables.length} Tables)</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTable.number.trim()) return;
                addTable(newTable);
                setNewTable({ number: "", section: "Main Hall", seats: 4 });
              }}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                placeholder="e.g. T-11"
                value={newTable.number}
                onChange={(e) => setNewTable({ ...newTable, number: e.target.value })}
                className="w-24 px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs"
              />
              <select
                value={newTable.section}
                onChange={(e) =>
                  setNewTable({
                    ...newTable,
                    section: e.target.value as "Main Hall" | "AC Lounge" | "Rooftop Patio",
                  })
                }
                className="px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs bg-white"
              >
                <option value="Main Hall">Main Hall</option>
                <option value="AC Lounge">AC Lounge</option>
                <option value="Rooftop Patio">Rooftop Patio</option>
              </select>
              <button type="submit" className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-bold">
                + Add Table
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {tables.map((t) => (
              <div
                key={t.id}
                className={`p-3.5 rounded-xl border text-center ${
                  t.status === "free" ? "bg-gray-50 border-gray-200" : "bg-brand-50 border-brand-300"
                }`}
              >
                <p className="text-base font-extrabold text-ink-950">{t.number}</p>
                <p className="text-[11px] text-gray-500">{t.section}</p>
                <p className="text-[11px] font-bold text-ink-700 mt-1 capitalize">
                  {t.seats} Seats · {t.status.replace("_", " ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-soft p-5 space-y-4">
          <h2 className="text-base font-extrabold text-ink-950 flex items-center gap-2">
            <Printer className="w-4 h-4 text-brand-600" /> ESC/POS Station Printers
          </h2>
          <div className="space-y-2.5 text-xs">
            {[
              { name: "Billing Counter Thermal 80mm", ip: "192.168.1.50", role: "Bills + Cash Drawer" },
              { name: "Main Kitchen KOT Printer", ip: "192.168.1.51", role: "Curries & Biryani KOT" },
              { name: "Tandoor Station Printer", ip: "192.168.1.52", role: "Starters & Naan KOT" },
              { name: "Bar & Beverage Printer", ip: "192.168.1.53", role: "Cold Brew & Lassi KOT" },
            ].map((pr) => (
              <div key={pr.name} className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-ink-950">{pr.name}</p>
                  <p className="text-gray-500">LAN {pr.ip} · {pr.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Online
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
