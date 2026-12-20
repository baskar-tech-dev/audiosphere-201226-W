"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, Radio, Waves } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function SoundSurroundsYou() {
  const sectionRef = useRef<HTMLElement>(null);
  const [frontOn, setFrontOn] = useState(true);
  const [surroundOn, setSurroundOn] = useState(true);
  const [subOn, setSubOn] = useState(true);
  const [revealProgress, setRevealProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "center 40%",
        scrub: 0.3,
        onUpdate: (self) => {
          setRevealProgress(Math.max(0.2, self.progress));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sound-surrounds"
      ref={sectionRef}
      className="border-t border-[#E8E3DA] bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C69B50] uppercase">
            04 • Acoustic Engineering
          </span>
          <h2 className="typo-section mt-3 text-[#242424]">
            EVERY DETAIL
            <span className="block text-[#C69B50]">MATTERS.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#77736C] sm:text-base">
            From stereo imaging and Dolby Atmos surround calibration to
            force-cancelled subwoofers, multi-room sync, and placement
            acoustics—toggle each layer below.
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {[
              "Stereo Sound",
              "Surround Sound",
              "Dolby Atmos",
              "Subwoofer Integration",
              "Multi-Room Audio",
              "Speaker Placement",
              "Room Acoustics",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-2.5 py-1 text-[10.5px] font-medium text-[#57534E]"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            {[
              {
                label: "Front Reference Channels",
                desc: "Pinpoint vocal & instrumental staging",
                active: frontOn,
                toggle: () => setFrontOn((v) => !v),
                icon: Volume2,
              },
              {
                label: "Surround Spatial Halo",
                desc: "360° enveloping room reflections",
                active: surroundOn,
                toggle: () => setSurroundOn((v) => !v),
                icon: Radio,
              },
              {
                label: "Subwoofer Bass Wave",
                desc: "Force-cancelled 19 Hz – 110 Hz foundation",
                active: subOn,
                toggle: () => setSubOn((v) => !v),
                icon: Waves,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="switch"
                  aria-checked={item.active}
                  onClick={item.toggle}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                    item.active
                      ? "border-[#C69B50] bg-[#F7F5F0]"
                      : "border-[#E8E3DA] bg-white opacity-70"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        item.active
                          ? "bg-[#C69B50] text-white"
                          : "bg-[#EFECE5] text-[#77736C]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#242424]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#77736C]">{item.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                      item.active
                        ? "bg-[#C69B50]/18 text-[#9A7430]"
                        : "bg-[#EFECE5] text-[#77736C]"
                    }`}
                  >
                    {item.active ? "Active" : "Muted"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-Progressive Acoustic Coverage Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E8E3DA] bg-[#F7F5F0] lg:col-span-7">
          <div className="relative aspect-[16/10] w-full">
            <img
              src="/images/rooms/living-room.jpg"
              alt="Spatial audio coverage across sunlit living room"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#F7F5F0]/15" />

            {/* Circular Sound Coverage Rings */}
            <div
              className="pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C69B50]/70 transition-all duration-500"
              style={{
                width: `${58 * revealProgress}%`,
                height: `${34 * revealProgress}%`,
                opacity: surroundOn ? 1 : 0.15,
                background:
                  "radial-gradient(ellipse at center, rgba(198,155,80,0.28), rgba(131,169,181,0.14) 55%, transparent 80%)",
              }}
            />

            {/* Front Speaker Dispersion */}
            {frontOn && (
              <>
                <span className="animate-sound-wave pointer-events-none absolute left-[50.8%] top-[56%] h-24 w-24 rounded-full border border-[#C69B50]" />
                <span className="animate-sound-wave-delayed pointer-events-none absolute left-[80.5%] top-[56%] h-24 w-24 rounded-full border border-[#C69B50]" />
              </>
            )}

            {/* Subwoofer Pulse */}
            {subOn && (
              <span className="animate-sub-pulse pointer-events-none absolute left-[75.5%] top-[63.5%] h-28 w-28 rounded-full border-2 border-[#83A9B5]/80 bg-[#83A9B5]/15" />
            )}

            <div className="luxury-pill absolute bottom-4 left-4 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#242424]">
              Coverage Stability:{" "}
              <span className="font-mono font-semibold text-[#C69B50]">
                ±1.2 dB
              </span>{" "}
              across 42 m²
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
