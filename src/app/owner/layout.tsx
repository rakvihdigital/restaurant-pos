"use client";

import React from "react";
import Link from "next/link";
import {
  BarChart3,
  UtensilsCrossed,
  Grid,
  Package,
  Users,
  Tag,
  FileSpreadsheet,
  HeartHandshake,
  Settings,
  LayoutGrid,
} from "lucide-react";
import { AdminSidebar, SidebarNavGroup } from "@/components/layout/AdminSidebar";
import { usePos } from "@/context/PosContext";

export default function OwnerPortalLayout({ children }: { children: React.ReactNode }) {
  const { currentBrandOutlet, inventory } = usePos();
  const lowStockCount = inventory.filter((i) => i.currentStock <= i.minThreshold).length;

  const groups: SidebarNavGroup[] = [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", href: "/owner", icon: BarChart3 },
        { label: "Sales & GST Reports", href: "/owner/reports", icon: FileSpreadsheet },
      ],
    },
    {
      title: "Setup & Operations",
      items: [
        { label: "Menu & Pricing", href: "/owner/menu", icon: UtensilsCrossed },
        { label: "Tables & Printers", href: "/owner/tables", icon: Grid },
        { label: "Inventory & Wastage", href: "/owner/inventory", icon: Package, badge: lowStockCount || undefined },
      ],
    },
    {
      title: "People & Growth",
      items: [
        { label: "Staff & Roles", href: "/owner/staff", icon: Users },
        { label: "Coupons & Offers", href: "/owner/coupons", icon: Tag },
        { label: "CRM & Loyalty", href: "/owner/customers", icon: HeartHandshake },
        { label: "Outlet Settings", href: "/owner/settings", icon: Settings },
      ],
    },
  ];

  return (
    <AdminSidebar
      brandTitle={currentBrandOutlet?.brandName || "Spice Route"}
      brandSubtitle={currentBrandOutlet?.outletName || "Owner Back Office"}
      groups={groups}
      userName={`${currentBrandOutlet?.brandName || "Brand"} Admin`}
      userRole={`${currentBrandOutlet?.plan || "Enterprise"} · ${currentBrandOutlet?.city || "India"}`}
      headerRight={
        <div className="flex items-center gap-2">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 border border-brand-200 text-xs font-extrabold text-brand-700 transition"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All 9 Portals</span>
          </Link>
          <span className="hidden sm:inline-block px-3 py-1.5 rounded-xl bg-gray-100 border border-gray-200 text-xs font-extrabold text-ink-900">
            {currentBrandOutlet?.outletName} · {currentBrandOutlet?.city}
          </span>
        </div>
      }
    >
      {children}
    </AdminSidebar>
  );
}
