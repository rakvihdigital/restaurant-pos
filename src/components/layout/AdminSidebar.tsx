"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

export interface SidebarNavGroup {
  title: string;
  items: SidebarNavItem[];
}

interface AdminSidebarProps {
  brandTitle: string;
  brandSubtitle: string;
  groups: SidebarNavGroup[];
  headerSlot?: React.ReactNode;
  headerRight?: React.ReactNode;
  userName: string;
  userRole: string;
  children: React.ReactNode;
}

export function AdminSidebar({
  brandTitle,
  brandSubtitle,
  groups,
  headerSlot,
  headerRight,
  userName,
  userRole,
  children,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex flex-col h-full bg-ink-950 text-white">
      {/* Brand Header */}
      <div className="px-5 h-16 flex items-center justify-between border-b border-white/10 shrink-0">
        <BrandLogo variant="dark" size="sm" title={brandTitle} subtitle={brandSubtitle} />
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:bg-white/10 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Optional Outlet Selector or Quick Status */}
      {headerSlot && (
        <div className="px-4 py-3 border-b border-white/10 bg-white/[0.03]">{headerSlot}</div>
      )}

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isRoot = item.href === "/super-admin" || item.href === "/owner";
                const active = isRoot ? pathname === item.href : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-brand-600 to-rose-600 text-white shadow-brand"
                        : "text-gray-300 hover:bg-white/[0.07] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${active ? "text-white" : "text-gray-400"}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          active ? "bg-white/20 text-white" : "bg-brand-500/20 text-brand-300"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Account Footer */}
      <div className="p-3.5 border-t border-white/10 shrink-0 bg-white/[0.02]">
        <div className="flex items-center justify-between gap-2 px-2 py-1.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-rose-600 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
              {userName.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-white truncate">{userName}</p>
              <p className="text-[11px] text-gray-400 truncate">{userRole}</p>
            </div>
          </div>
          <Link
            href="/login"
            title="Sign out"
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f7f9] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-ink-900 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-elevated z-10">{navContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Topbar */}
        <header className="lg:hidden sticky top-0 z-40 h-14 bg-ink-950 text-white border-b border-white/10 px-4 flex items-center justify-between gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-2 rounded-lg text-gray-200 hover:bg-white/10"
            aria-label="Open navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm font-extrabold text-white truncate">{brandTitle}</span>
          <div className="shrink-0">{headerRight || <div className="w-8" />}</div>
        </header>

        {/* Optional Desktop Top Bar */}
        {headerRight && (
          <div className="hidden lg:flex items-center justify-end px-8 py-3 bg-white border-b border-gray-200/80">
            {headerRight}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
