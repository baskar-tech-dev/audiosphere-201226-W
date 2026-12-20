import React from "react";
import Link from "next/link";
import { AudioSphereLogo } from "@/components/ui/AudioSphereLogo";

export function SubpageHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E3DA] bg-[#F7F5F0]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
        <Link href="/?skipIntro=1" aria-label="AudioSphere Home">
          <AudioSphereLogo compact />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-xs font-medium text-[#77736C] md:flex"
        >
          <Link href="/?skipIntro=1" className="hover:text-[#242424]">
            3D Showroom
          </Link>
          <Link
            href="/audio-solutions/living-room"
            className="hover:text-[#242424]"
          >
            Rooms
          </Link>
          <Link
            href="/products/floorstanding-speakers"
            className="hover:text-[#242424]"
          >
            Products
          </Link>
          <Link href="/home-audio-tirupur" className="hover:text-[#242424]">
            Tirupur
          </Link>
          <Link href="/home-audio-coimbatore" className="hover:text-[#242424]">
            Coimbatore
          </Link>
        </nav>

        <Link
          href="/?skipIntro=1#demo-booking"
          className="rounded-full bg-[#C69B50] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#B48940]"
        >
          Book a Demo
        </Link>
      </div>
    </header>
  );
}
