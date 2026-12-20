"use client";

import React from "react";

export function HomepageRevealTransition() {
  return (
    <div
      aria-hidden="true"
      className="splash-reveal-ring pointer-events-none fixed left-1/2 top-1/2 z-[101] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C6A15A]/60 opacity-0"
    />
  );
}
