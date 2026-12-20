import React from "react";
import { Phone, RotateCcw } from "lucide-react";
import { AudioSphereLogo } from "@/components/ui/AudioSphereLogo";

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-12 pb-24 lg:px-10 lg:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <AudioSphereLogo />
            <p className="mt-3 max-w-xs text-xs text-[#77736C]">
              Architectural spatial audio crafted for sunlit living rooms, warm
              private cinemas, serene bedrooms, and dining spaces.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-[#77736C]">
            <a href="#explore-rooms" className="hover:text-[#242424]">
              Rooms
            </a>
            <a href="#sound-surrounds" className="hover:text-[#242424]">
              Acoustics
            </a>
            <a href="#discover-speakers" className="hover:text-[#242424]">
              Speakers
            </a>
            <a href="#smart-home" className="hover:text-[#242424]">
              Smart Home
            </a>
            <a href="#installation" className="hover:text-[#242424]">
              Installation
            </a>
            <a href="#demo-booking" className="font-semibold text-[#C69B50]">
              Book a Demo
            </a>
          </div>

          <p className="text-xs text-[#77736C]">
            © 2026 AudioSphere Acoustics. Your Home. Your Sound.
          </p>
        </div>

        {/* Studio Attribution & Replay Intro */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#E8E3DA] pt-6 text-xs text-[#77736C] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              Built and Designed by{" "}
              <strong className="font-semibold text-[#242424]">
                Future Mind Studio
              </strong>
            </span>
            <span className="text-[#D8D1C5]" aria-hidden="true">
              •
            </span>
            <a
              href="tel:9894389653"
              className="inline-flex items-center gap-1.5 font-mono font-medium text-[#242424] transition hover:text-[#C69B50]"
            >
              <Phone className="h-3 w-3 text-[#C69B50]" />
              <span>9894389653</span>
            </a>
          </div>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#898172] transition hover:text-[#C69B50]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay Intro</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
