import { BrandOutlet } from "@/types/pos";

export type PlanModuleId =
  | "pos"
  | "owner"
  | "token"
  | "kds"
  | "captain"
  | "qr"
  | "storefront"
  | "kiosk"
  | "inventory"
  | "crm"
  | "coupons";

export interface ModuleEntitlementMeta {
  id: PlanModuleId;
  title: string;
  description: string;
  requiredAddon?: string;
  requiredPlanLabel: string;
  includedPlans: BrandOutlet["plan"][];
}

export const MODULE_META: Record<PlanModuleId, ModuleEntitlementMeta> = {
  pos: {
    id: "pos",
    title: "POS Cashier Terminal",
    description: "Fast dine-in, takeaway, and delivery billing with GST invoices.",
    requiredPlanLabel: "Core POS",
    includedPlans: ["Core POS", "Growth Suite", "Enterprise"],
  },
  owner: {
    id: "owner",
    title: "Owner Admin Panel",
    description: "Sales analytics, menu management, tables, staff, and reports.",
    requiredPlanLabel: "Core POS",
    includedPlans: ["Core POS", "Growth Suite", "Enterprise"],
  },
  token: {
    id: "token",
    title: "Token Display TV",
    description: "Live counter token board for QSR and takeaway pickup.",
    requiredPlanLabel: "Core POS",
    includedPlans: ["Core POS", "Growth Suite", "Enterprise"],
  },
  kds: {
    id: "kds",
    title: "Kitchen Display System (KDS)",
    description: "Real-time station-wise KOT queue with prep timers and bump controls.",
    requiredAddon: "KDS",
    requiredPlanLabel: "Growth Suite or KDS Add-On",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
  captain: {
    id: "captain",
    title: "Waiter Captain App",
    description: "Tableside punch-in, waiter call alerts, and instant kitchen KOT firing.",
    requiredAddon: "Captain App",
    requiredPlanLabel: "Growth Suite or Captain App Add-On",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
  qr: {
    id: "qr",
    title: "QR Table Ordering",
    description: "Contactless dine-in QR menu with direct KOT and bill request.",
    requiredAddon: "QR Ordering",
    requiredPlanLabel: "Growth Suite or QR Ordering Add-On",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
  storefront: {
    id: "storefront",
    title: "Branded Website & Online Storefront",
    description: "Zero-commission direct ordering website with customer accounts and table reservations.",
    requiredAddon: "Online Storefront",
    requiredPlanLabel: "Growth Suite or Online Storefront Add-On",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
  kiosk: {
    id: "kiosk",
    title: "Self-Order Kiosk",
    description: "Touchscreen self-checkout kiosk for high-volume QSR counters.",
    requiredAddon: "Self-Order Kiosk",
    requiredPlanLabel: "Enterprise or Self-Order Kiosk Add-On",
    includedPlans: ["Enterprise"],
  },
  inventory: {
    id: "inventory",
    title: "Inventory Pro & Wastage Control",
    description: "Raw material stock tracking, low-stock alerts, and wastage cost logs.",
    requiredAddon: "Inventory Pro",
    requiredPlanLabel: "Enterprise or Inventory Pro Add-On",
    includedPlans: ["Enterprise"],
  },
  crm: {
    id: "crm",
    title: "CRM & Guest Loyalty",
    description: "Outlet-scoped guest directory, loyalty tiers, and repeat visit insights.",
    requiredPlanLabel: "Growth Suite",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
  coupons: {
    id: "coupons",
    title: "Coupons & Promo Campaigns",
    description: "Percentage and flat discount codes across POS, QR, and online storefront.",
    requiredPlanLabel: "Growth Suite",
    includedPlans: ["Growth Suite", "Enterprise"],
  },
};

export function hasModuleAccess(
  outlet: BrandOutlet | undefined,
  moduleId: PlanModuleId
): boolean {
  if (!outlet) return true;
  if (outlet.status === "suspended") return false;

  const meta = MODULE_META[moduleId];
  if (!meta) return true;

  // Always-included core modules
  if (moduleId === "pos" || moduleId === "owner" || moduleId === "token") {
    return true;
  }

  // Add-on controlled modules respect explicit Super Admin add-on toggles
  if (meta.requiredAddon) {
    return outlet.addons.includes(meta.requiredAddon);
  }

  // Plan-tier modules (CRM, Coupons)
  return meta.includedPlans.includes(outlet.plan);
}

export function getRequiredPlanLabel(moduleId: PlanModuleId): string {
  return MODULE_META[moduleId]?.requiredPlanLabel || "Growth Suite";
}
