"use client";

import React, { useState } from "react";
import { ReceiptIndianRupee, CheckCircle2, Clock, AlertCircle, Send } from "lucide-react";
import { usePos } from "@/context/PosContext";
import { BrandOutlet } from "@/types/pos";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Modal } from "@/components/ui/Modal";

export default function SuperAdminInvoicesPage() {
  const { brandOutlets } = usePos();
  const [filter, setFilter] = useState<"all" | "paid" | "due" | "overdue">("all");
  const [paidIds, setPaidIds] = useState<string[]>([]);
  const [remindedId, setRemindedId] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<BrandOutlet | null>(null);

  const enriched = brandOutlets.map((o, idx) => ({
    ...o,
    invoiceNo: `INV-2026-${String(1041 + idx)}`,
    effectiveStatus: paidIds.includes(o.id) ? ("paid" as const) : o.paymentStatus,
    gstAmount: Math.round(o.annualFee * 0.18),
    grandTotal: Math.round(o.annualFee * 1.18),
  }));

  const filtered = enriched.filter((i) => (filter === "all" ? true : i.effectiveStatus === filter));
  const collected = enriched
    .filter((i) => i.effectiveStatus === "paid")
    .reduce((s, i) => s + i.grandTotal, 0);
  const pending = enriched
    .filter((i) => i.effectiveStatus !== "paid")
    .reduce((s, i) => s + i.grandTotal, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoices & Billing Ledger"
        description="Track SaaS subscription invoices, 18% GST tax totals, payment collections, and renewal reminders."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Collected (Incl. GST)"
          value={`₹${collected.toLocaleString("en-IN")}`}
          subtext="Settled annual licenses"
          subtextTone="positive"
          icon={CheckCircle2}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          label="Pending / Overdue"
          value={`₹${pending.toLocaleString("en-IN")}`}
          subtext={`${enriched.filter((i) => i.effectiveStatus !== "paid").length} invoice(s) awaiting payment`}
          subtextTone={pending > 0 ? "warning" : "positive"}
          icon={Clock}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          label="Total GST Invoices"
          value={enriched.length}
          subtext="18% IGST compliant billing"
          icon={ReceiptIndianRupee}
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-soft overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-2">
          {(["all", "paid", "due", "overdue"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase transition ${
                filter === tab ? "bg-ink-950 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] font-extrabold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Brand &amp; Outlet</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Base + 18% GST</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50/60">
                  <td className="py-3.5 px-4 font-mono text-xs font-bold text-ink-900">{inv.invoiceNo}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-ink-950">{inv.brandName}</p>
                    <p className="text-xs text-gray-500">{inv.outletName}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-bold text-gray-700">{inv.plan}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-ink-950">₹{inv.grandTotal.toLocaleString("en-IN")}</p>
                    <p className="text-[11px] text-gray-500">
                      ₹{inv.annualFee.toLocaleString("en-IN")} + ₹{inv.gstAmount.toLocaleString("en-IN")} GST
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                        inv.effectiveStatus === "paid"
                          ? "bg-emerald-100 text-emerald-800"
                          : inv.effectiveStatus === "due"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {inv.effectiveStatus === "overdue" && <AlertCircle className="w-3.5 h-3.5" />}
                      {inv.effectiveStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedInvoice(inv)}
                      className="px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-bold text-ink-800"
                    >
                      View
                    </button>
                    {inv.effectiveStatus !== "paid" && (
                      <>
                        <button
                          onClick={() => {
                            setRemindedId(inv.id);
                            setTimeout(() => setRemindedId(null), 2000);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold"
                        >
                          <Send className="w-3 h-3" />
                          <span>{remindedId === inv.id ? "Sent!" : "Remind"}</span>
                        </button>
                        <button
                          onClick={() => setPaidIds((prev) => [...prev, inv.id])}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          Mark Paid
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selectedInvoice} onClose={() => setSelectedInvoice(null)} title="Tax Invoice Preview">
        {selectedInvoice && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Billed To</span><strong>{selectedInvoice.brandName}</strong></div>
              <div className="flex justify-between"><span className="text-gray-500">Outlet</span><span>{selectedInvoice.outletName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Plan</span><span>{selectedInvoice.plan}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">License Subtotal</span><span>₹{selectedInvoice.annualFee.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">IGST (18%)</span><span>₹{Math.round(selectedInvoice.annualFee * 0.18).toLocaleString("en-IN")}</span></div>
              <div className="pt-2 border-t border-gray-200 flex justify-between font-extrabold text-base">
                <span>Grand Total</span>
                <span>₹{Math.round(selectedInvoice.annualFee * 1.18).toLocaleString("en-IN")}</span>
              </div>
            </div>
            <button
              onClick={() => setSelectedInvoice(null)}
              className="w-full py-2.5 rounded-xl bg-ink-950 text-white text-sm font-bold"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
