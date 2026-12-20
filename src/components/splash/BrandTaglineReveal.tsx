"use client";

import React from "react";

export function BrandTaglineReveal() {
  return (
    <div className="splash-tagline mt-7 flex flex-col items-center text-center opacity-0 select-none sm:mt-8">
      <p className="font-[family-name:var(--font-serif)] text-2xl italic leading-snug tracking-wide text-[#282720] sm:text-3xl lg:text-[34px]">
        <span className="block">Your Home.</span>
        <span className="block text-[#C6A15A]">Your Sound.</span>
      </p>
    </div>
  );
}
