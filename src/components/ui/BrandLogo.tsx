import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  title?: string;
}

export function BrandLogo({
  variant = "light",
  subtitle = "Restaurant POS",
  size = "md",
  title,
}: BrandLogoProps) {
  const iconBox =
    size === "sm"
      ? "w-8 h-8 rounded-lg"
      : size === "lg"
        ? "w-11 h-11 rounded-2xl"
        : "w-9 h-9 rounded-xl";

  const titleClass =
    size === "sm"
      ? "text-base"
      : size === "lg"
        ? "text-2xl"
        : "text-xl";

  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Custom SVG Emblem: Cloche + Live Pulse Wave */}
      <div
        className={`${iconBox} bg-gradient-to-br from-brand-500 via-brand-600 to-rose-700 flex items-center justify-center shadow-brand ring-1 ring-white/20 shrink-0`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[62%] h-[62%]"
          aria-hidden="true"
        >
          {/* Cloche Top Knob */}
          <circle cx="16" cy="6.5" r="2" fill="#FFFFFF" />
          {/* Cloche Dome */}
          <path
            d="M6.5 21C6.5 14.925 10.753 10 16 10C21.247 10 25.5 14.925 25.5 21"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Live Pulse Line Inside Dome */}
          <path
            d="M9.5 19.5H12.8L14.6 15.2L17.4 21.2L19.3 17.5H22.5"
            stroke="#FDE68A"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Serving Tray Base */}
          <path
            d="M4.5 24.5H27.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="leading-tight">
        {title ? (
          <span
            className={`font-extrabold ${titleClass} tracking-tight block ${
              isDark ? "text-white" : "text-ink-950"
            }`}
          >
            {title}
          </span>
        ) : (
          <span
            className={`font-extrabold ${titleClass} tracking-tight block ${
              isDark ? "text-white" : "text-ink-950"
            }`}
          >
            Dine<span className={isDark ? "text-brand-400" : "text-brand-600"}>Pulse</span>
          </span>
        )}
        {subtitle && (
          <span
            className={`text-[10px] font-bold uppercase tracking-widest block -mt-0.5 ${
              isDark ? "text-gray-400" : "text-gray-400"
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
