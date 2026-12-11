import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  title?: string;
  truncate?: boolean;
  logoUrl?: string;
}

export function BrandLogo({
  variant = "light",
  subtitle = "Restaurant POS",
  size = "md",
  title,
  truncate = false,
  logoUrl,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  // When a restaurant/portal title is provided (e.g. AppTopbar, POS, Storefront), keep logo + divider + title crisp and never clipped
  if (title) {
    const imgHeight =
      size === "sm"
        ? "h-7 sm:h-9 max-w-[96px] sm:max-w-[132px]"
        : size === "lg"
        ? "h-11 sm:h-13 max-w-[155px] sm:max-w-[195px]"
        : "h-9 sm:h-11 max-w-[125px] sm:max-w-[165px]";
    const titleClass =
      size === "sm"
        ? "text-sm sm:text-base"
        : size === "lg"
        ? "text-xl sm:text-2xl"
        : "text-base sm:text-xl";

    return (
      <div
        className={`inline-flex items-center gap-2.5 sm:gap-3 select-none min-w-0 max-w-full ${
          truncate ? "" : "shrink-0"
        }`}
      >
        <img
          src={logoUrl || "/images/rakvih-logo.png.webp"}
          alt={title}
          className={`${imgHeight} w-auto object-contain shrink-0`}
        />

        <span
          aria-hidden="true"
          className={`w-px h-6 shrink-0 ${
            isDark ? "bg-white/20" : "bg-[#1A3A2A]/15"
          }`}
        />

        <div className="leading-tight min-w-0">
          <span
            className={`font-extrabold ${titleClass} tracking-tight block truncate ${
              isDark ? "text-white" : "text-[#1A3A2A]"
            }`}
          >
            {title}
          </span>
          {subtitle && (
            <span
              className={`text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider block mt-0.5 truncate ${
                isDark ? "text-emerald-200/80" : "text-[#5C7A68]"
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Primary platform logo (Marketing Header, Footer, Login, Device Pairing, Staff PIN Gate)
  const logoHeight =
    size === "sm"
      ? "h-10 sm:h-11"
      : size === "lg"
      ? "h-14 sm:h-16"
      : "h-12 sm:h-14";

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${
        truncate ? "min-w-0 max-w-full" : "shrink-0"
      }`}
    >
      <img
        src="/images/rakvih-logo.png.webp"
        alt="RAKVIH Restaurant POS"
        className={`${logoHeight} w-auto object-contain shrink-0`}
      />
      {subtitle && (
        <span
          className={`hidden xl:inline-block text-[10px] font-extrabold uppercase tracking-widest ${
            isDark ? "text-emerald-200/85" : "text-[#5C7A68]"
          }`}
        >
          {subtitle}
        </span>
      )}
    </div>
  );
}
