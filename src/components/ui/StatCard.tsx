import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  subtextTone?: "neutral" | "positive" | "warning" | "danger";
  icon?: LucideIcon;
  iconBg?: string;
  iconColor?: string;
}

export function StatCard({
  label,
  value,
  subtext,
  subtextTone = "neutral",
  icon: Icon,
  iconBg = "bg-brand-50",
  iconColor = "text-brand-600",
}: StatCardProps) {
  const toneClass =
    subtextTone === "positive"
      ? "text-emerald-600"
      : subtextTone === "warning"
        ? "text-amber-600"
        : subtextTone === "danger"
          ? "text-red-600"
          : "text-gray-500";

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-soft flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
          {label}
        </span>
        {Icon && (
          <div className={`w-9 h-9 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center shrink-0`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-2xl sm:text-3xl font-extrabold text-ink-950 tracking-tight">{value}</p>
        {subtext && <p className={`text-xs font-semibold mt-1 ${toneClass}`}>{subtext}</p>}
      </div>
    </div>
  );
}
