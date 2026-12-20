"use client";

import React from "react";
import { Compass, CalendarCheck2 } from "lucide-react";

interface HeroCTAsProps {
  onExploreSpace: () => void;
  onBookDemo: () => void;
}

export function HeroCTAs({ onExploreSpace, onBookDemo }: HeroCTAsProps) {
  return (
    <div className="pointer-events-auto flex shrink-0 items-center gap-2">
      <button
        type="button"
        data-magnetic
        data-cursor-label="EXPLORE"
        onClick={onExploreSpace}
        className="group relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C69B50] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_10px_24px_rgba(198,155,80,0.38)] transition-all duration-300 hover:bg-[#B48940] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] xl:px-5 xl:py-2.5"
      >
        <Compass className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:rotate-12" />
        <span>Explore Your Space</span>
      </button>

      <button
        type="button"
        data-magnetic
        data-cursor-label="BOOK"
        onClick={onBookDemo}
        className="luxury-pill flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#242424] transition-all duration-300 hover:border-[#C69B50] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69B50] xl:px-4 xl:py-2.5"
      >
        <CalendarCheck2 className="h-3.5 w-3.5 shrink-0 text-[#C69B50]" />
        <span>Book a Personal Demo</span>
      </button>
    </div>
  );
}
