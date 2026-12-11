import { supabaseRest, isSupabaseConfigured } from "./client";
import { DemoLead, Order, SupportTicket } from "@/types/pos";

/**
 * Strongly-typed Supabase Query Repository
 * Every portal operation is mapped to its corresponding Postgres table in `supabase/schema.sql`.
 */
export const supabaseQueries = {
  isEnabled: isSupabaseConfigured,

  // --- OUTLETS & STOREFRONT WEBSITES ---
  async fetchOutletBySlug(slug: string) {
    return supabaseRest("outlets", {
      query: `slug=eq.${encodeURIComponent(slug)}&select=*,brands(name)&limit=1`,
    });
  },

  async updateOutletWebsite(outletId: string, slug: string, customDomain?: string) {
    return supabaseRest("outlets", {
      method: "PATCH",
      query: `id=eq.${outletId}`,
      body: { slug, custom_domain: customDomain || null },
    });
  },

  // --- MENU ---
  async fetchMenuItems(outletId: string) {
    return supabaseRest("menu_items", {
      query: `outlet_id=eq.${outletId}&order=created_at.desc`,
    });
  },

  async toggleMenuItemStock(itemId: string, available: boolean) {
    return supabaseRest("menu_items", {
      method: "PATCH",
      query: `id=eq.${itemId}`,
      body: { available },
    });
  },

  // --- TABLES ---
  async fetchTables(outletId: string) {
    return supabaseRest("dining_tables", {
      query: `outlet_id=eq.${outletId}&order=table_number.asc`,
    });
  },

  async updateTableStatus(tableId: string, status: string, activeOrderId?: string | null) {
    return supabaseRest("dining_tables", {
      method: "PATCH",
      query: `id=eq.${tableId}`,
      body: { status, active_order_id: activeOrderId ?? null },
    });
  },

  // --- ORDERS & KDS ---
  async fetchOrders(outletId: string) {
    return supabaseRest("orders", {
      query: `outlet_id=eq.${outletId}&select=*,order_items(*)&order=created_at.desc&limit=100`,
    });
  },

  async insertOrder(order: Order) {
    return supabaseRest("orders", {
      method: "POST",
      body: {
        outlet_id: order.outletId,
        order_number: order.orderNumber,
        token_number: order.tokenNumber,
        order_type: order.type,
        channel: order.channel,
        table_number: order.tableNumber ?? null,
        customer_name: order.customerName ?? "Walk-in Guest",
        customer_phone: order.customerPhone ?? null,
        delivery_address: order.deliveryAddress ?? null,
        subtotal: order.subtotal,
        discount_amount: order.discountAmount,
        discount_label: order.discountLabel ?? null,
        cgst: order.cgst,
        sgst: order.sgst,
        packaging_charge: order.packagingCharge,
        total: order.total,
        payment_mode: order.paymentMode,
        payment_status: order.paymentStatus,
        status: order.status,
        kot_status: order.kotStatus,
        rider_otp: order.riderOtp ?? null,
      },
    });
  },

  async updateKotStatus(orderId: string, kotStatus: Order["kotStatus"], status: Order["status"]) {
    return supabaseRest("orders", {
      method: "PATCH",
      query: `id=eq.${orderId}`,
      body: { kot_status: kotStatus, status },
    });
  },

  async settleOrderPayment(orderId: string, paymentMode: Order["paymentMode"], total: number) {
    return supabaseRest("orders", {
      method: "PATCH",
      query: `id=eq.${orderId}`,
      body: { payment_mode: paymentMode, payment_status: "paid", total, status: "completed" },
    });
  },

  // --- CUSTOMERS & CRM ---
  async fetchCustomers(outletId: string) {
    return supabaseRest("customers", {
      query: `outlet_id=eq.${outletId}&order=total_spent.desc`,
    });
  },

  async upsertCustomer(customer: {
    outletId: string;
    name: string;
    phone: string;
    email?: string;
    visits: number;
    totalSpent: number;
    loyaltyPoints: number;
    tier: string;
  }) {
    return supabaseRest("customers", {
      method: "POST",
      body: {
        outlet_id: customer.outletId,
        name: customer.name,
        phone: customer.phone,
        email: customer.email || null,
        visits: customer.visits,
        total_spent: customer.totalSpent,
        loyalty_points: customer.loyaltyPoints,
        tier: customer.tier,
        last_visit: new Date().toISOString(),
      },
    });
  },

  // --- INVENTORY & WASTAGE ---
  async fetchInventory(outletId: string) {
    return supabaseRest("inventory_items", {
      query: `outlet_id=eq.${outletId}&order=name.asc`,
    });
  },

  async updateInventoryStock(itemId: string, currentStock: number) {
    return supabaseRest("inventory_items", {
      method: "PATCH",
      query: `id=eq.${itemId}`,
      body: { current_stock: currentStock, updated_at: new Date().toISOString() },
    });
  },

  // --- DEMO LEADS (PUBLIC WEBSITE → SUPER ADMIN) ---
  async createDemoLead(lead: Omit<DemoLead, "id" | "status" | "createdAt">) {
    return supabaseRest("demo_leads", {
      method: "POST",
      body: {
        name: lead.name,
        restaurant_name: lead.restaurantName,
        phone: lead.phone,
        email: lead.email || null,
        city: lead.city || null,
        outlet_count: lead.outletCount,
        outlet_type: lead.outletType,
        status: "New",
      },
    });
  },

  async updateLeadStatus(leadId: string, status: DemoLead["status"]) {
    return supabaseRest("demo_leads", {
      method: "PATCH",
      query: `id=eq.${leadId}`,
      body: { status },
    });
  },

  // --- SUPPORT TICKETS ---
  async createSupportTicket(ticket: SupportTicket) {
    return supabaseRest("support_tickets", {
      method: "POST",
      body: {
        ticket_code: ticket.id,
        outlet_name: ticket.outletName,
        subject: ticket.subject,
        category: ticket.category,
        priority: ticket.priority,
        status: ticket.status,
      },
    });
  },

  async updateTicketStatus(ticketCode: string, status: SupportTicket["status"]) {
    return supabaseRest("support_tickets", {
      method: "PATCH",
      query: `ticket_code=eq.${ticketCode}`,
      body: { status },
    });
  },
};
