import React from "react";

export function AudioSphereLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#C69B50]/45 bg-white/90 shadow-[0_4px_14px_rgba(198,155,80,0.2)]">
        <svg
          viewBox="0 0 36 36"
          className="h-5 w-5 text-[#C69B50]"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <circle
            cx="18"
            cy="18"
            r="9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeOpacity="0.8"
          />
          <circle cx="18" cy="18" r="3.5" fill="#C69B50" />
          <path
            d="M11 18c0-3.87 3.13-7 7-7"
            stroke="#242424"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-[#242424]">
          Audio<span className="text-[#C69B50]">Sphere</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.14em] text-[#77736C] uppercase">
            Experience the Sound
          </span>
        )}
      </div>
    </div>
  );
}
