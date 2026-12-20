"use client";

import React from "react";

export function SoundWaveAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* Central Champagne-Gold Sound Sculpture (SVG) */}
      <svg
        viewBox="0 0 600 600"
        className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] lg:h-[580px] lg:w-[580px]"
        fill="none"
      >
        {/* Scene 01: Central First Pulse Point */}
        <circle
          cx="300"
          cy="300"
          r="6"
          fill="#C6A15A"
          className="splash-pulse-dot"
        />

        {/* Scene 01–02: Concentric Sound Rings */}
        <circle
          cx="300"
          cy="300"
          r="52"
          stroke="#C6A15A"
          strokeWidth="1.25"
          strokeOpacity="0.85"
          className="splash-ring splash-ring-1 origin-center"
        />
        <circle
          cx="300"
          cy="300"
          r="102"
          stroke="#C6A15A"
          strokeWidth="1"
          strokeOpacity="0.55"
          className="splash-ring splash-ring-2 origin-center"
        />
        <circle
          cx="300"
          cy="300"
          r="158"
          stroke="#E4D1A7"
          strokeWidth="1"
          strokeOpacity="0.7"
          className="splash-ring splash-ring-3 origin-center"
        />
        <circle
          cx="300"
          cy="300"
          r="224"
          stroke="#E4D1A7"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          strokeDasharray="4 6"
          className="splash-ring splash-ring-4 origin-center"
        />
      </svg>

      {/* Scene 03: Flowing Horizontal Gold Frequency Lines */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="splash-wave-lines absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 opacity-0 lg:h-36"
        fill="none"
      >
        <path
          d="M0 90 Q 150 42, 300 90 T 600 90 T 900 90 T 1200 90"
          stroke="#C6A15A"
          strokeWidth="1.2"
          strokeOpacity="0.38"
        />
        <path
          d="M0 90 Q 150 132, 300 90 T 600 90 T 900 90 T 1200 90"
          stroke="#E4D1A7"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
      </svg>
    </div>
  );
}
