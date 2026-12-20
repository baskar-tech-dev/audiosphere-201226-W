"use client";

import React from "react";

export function AudioSphereLogoReveal() {
  return (
    <div className="splash-brand flex flex-col items-center text-center opacity-0 select-none">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15A]/45 bg-white/95 shadow-[0_10px_30px_rgba(198,161,90,0.22)] sm:h-20 sm:w-20">
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 text-[#C6A15A] sm:h-10 sm:w-10"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="14"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
          <circle
            cx="18"
            cy="18"
            r="9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          <circle cx="18" cy="18" r="3.5" fill="#C6A15A" />
          <path
            d="M11 18c0-3.87 3.13-7 7-7"
            stroke="#282720"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </svg>
      </div>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#282720] sm:text-3xl lg:text-4xl">
        Audio<span className="text-[#C6A15A]">Sphere</span>
      </h1>
      <p className="mt-1.5 text-[10.5px] font-medium tracking-[0.26em] text-[#898172] uppercase sm:text-xs">
        EXPERIENCE THE SOUND
      </p>
    </div>
  );
}
