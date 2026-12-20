"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveHorizontal } from "lucide-react";
import { INSTALL_STEPS } from "@/data/sections";

gsap.registerPlugin(ScrollTrigger);

export function ProfessionalInstallation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [splitPercent, setSplitPercent] = useState(55);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".install-step", {
        y: 20,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="installation"
      ref={sectionRef}
      className="border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
              Section 06 • Turnkey Craftsmanship
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
              Professional Installation
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#77736C]">
            Slide to compare raw exposed speaker wiring against AudioSphere’s
            concealed architectural integration and Dirac calibration.
          </p>
        </div>

        {/* Before & After Comparison Stage */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white p-3 shadow-[0_20px_50px_rgba(36,36,36,0.06)]">
          <div className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden rounded-2xl select-none">
            {/* AFTER: Finished Architectural Room */}
            <img
              src="/images/rooms/living-room.jpg"
              alt="After AudioSphere concealed architectural installation"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* BEFORE: Cluttered Pre-Installation */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <img
                src="/images/rooms/install-before.jpg"
                alt="Before installation with exposed cables and mismatched speakers"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Labels */}
            <span className="luxury-pill absolute left-4 top-4 rounded-full px-3 py-1 text-[10.5px] font-semibold text-[#242424]">
              Before • Exposed Wiring
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-[#C69B50] px-3 py-1 text-[10.5px] font-semibold text-white shadow-sm">
              After • AudioSphere Calibrated
            </span>

            {/* Vertical Divider Handle */}
            <div
              style={{ left: `${splitPercent}%` }}
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.3)]"
            >
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8E3DA] bg-white text-[#C69B50] shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible Range Control */}
            <input
              type="range"
              min={5}
              max={95}
              value={splitPercent}
              aria-label="Compare before and after installation"
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTALL_STEPS.map((item) => (
            <div
              key={item.step}
              className="install-step rounded-2xl border border-[#E8E3DA] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-semibold text-[#C69B50]">
                  {item.step}
                </span>
                <span className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-2.5 py-0.5 text-[10px] font-medium text-[#77736C]">
                  {item.duration}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#242424]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#77736C]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
