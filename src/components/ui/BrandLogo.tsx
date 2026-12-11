import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  title?: string;
  truncate?: boolean;
}

export function BrandLogo({
  variant = "light",
  subtitle = "Restaurant POS",
  size = "md",
  title,
  truncate = false,
}: BrandLogoProps) {
  const iconBox =
    size === "sm"
      ? "w-8 h-8 rounded-xl"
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
    <div
      className={`inline-flex items-center gap-2.5 select-none ${
        truncate ? "min-w-0 max-w-full" : "shrink-0"
      }`}
    >
      {/* Custom SVG Emblem in Leaf-Green & Warm Gold Theme Palette */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #43B856 0%, #2E9240 55%, #1E7734 100%)",
        }}
        className={`${iconBox} flex items-center justify-center shadow-brand ring-1 ring-white/50 shrink-0`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[64%] h-[64%]"
          aria-hidden="true"
        >
          <circle cx="16" cy="6.5" r="2" fill="#FFFFFF" />
          <path
            d="M6.5 21C6.5 14.925 10.753 10 16 10C21.247 10 25.5 14.925 25.5 21"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M9.5 19.5H12.8L14.6 15.2L17.4 21.2L19.3 17.5H22.5"
            stroke="#FDE047"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 24.5H27.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className={`leading-tight ${truncate ? "min-w-0" : ""}`}>
        {title ? (
          <span
            className={`font-extrabold ${titleClass} tracking-tight block ${
              truncate ? "truncate" : ""
            } ${isDark ? "text-white" : "text-[#1A3A2A]"}`}
          >
            {title}
          </span>
        ) : (
          <span
            className={`font-extrabold ${titleClass} tracking-tight block ${
              truncate ? "truncate" : ""
            } ${isDark ? "text-white" : "text-[#1A3A2A]"}`}
          >
            Dine<span className={isDark ? "text-[#6CE082]" : "text-[#2E9240]"}>Pulse</span>
          </span>
        )}
        {subtitle && (
          <span
            className={`text-[10px] font-bold uppercase tracking-widest block -mt-0.5 ${
              truncate ? "truncate" : ""
            } ${isDark ? "text-emerald-200/80" : "text-[#5C7A68]"}`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
