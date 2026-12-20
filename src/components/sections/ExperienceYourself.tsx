"use client";

import React, { useState } from "react";
import { Radio, Sparkles, MapPin, Phone } from "lucide-react";

const MODES = [
  {
    id: "warm",
    label: "Warm Daylight",
    hz: "42 Hz – 18 kHz",
    spl: "64 dB Lounge",
    desc: "Airy acoustic balance tailored for sunlit mornings, vinyl, and effortless conversation.",
  },
  {
    id: "atmos",
    label: "Dolby Atmos",
    hz: "18 Hz – 28 kHz",
    spl: "88 dB Cinema",
    desc: "Full 360° height-channel immersion with phase-locked dual subwoofers.",
  },
  {
    id: "pure",
    label: "Pure Stereo",
    hz: "28 Hz – 32 kHz",
    spl: "76 dB Reference",
    desc: "Zero-coloration audiophile imaging across the primary listening sofa.",
  },
];

export function ExperienceYourself({
  onBookDemo,
}: {
  onBookDemo: () => void;
}) {
  const [selected, setSelected] = useState(MODES[0]);

  return (
    <section className="border-t border-[#E8E3DA] bg-white px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-[#F7F5F0] lg:col-span-6">
          <img
            src="/images/rooms/bedroom.jpg"
            alt="AudioSphere sunlit showroom suite"
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C69B50]/35 bg-[#C69B50]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#9A7430] uppercase">
            <Radio className="h-3.5 w-3.5" />
            Section 07 • Private Showroom
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
            Experience It Yourself
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#77736C] sm:text-base">
            Step into our daylight acoustic residences to audition each room
            profile in person before we design your home’s blueprint.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selected.id === m.id
                    ? "bg-[#C69B50] text-white shadow-sm"
                    : "border border-[#E8E3DA] bg-[#F7F5F0] text-[#77736C] hover:text-[#242424]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#E8E3DA] bg-[#F7F5F0] p-5">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <span className="text-[10px] tracking-wider text-[#77736C] uppercase">
                  Frequency Band
                </span>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#C69B50]">
                  {selected.hz}
                </p>
              </div>
              <div className="h-8 w-px bg-[#E8E3DA]" />
              <div>
                <span className="text-[10px] tracking-wider text-[#77736C] uppercase">
                  Target Level
                </span>
                <p className="mt-0.5 font-mono text-base font-semibold text-[#242424]">
                  {selected.spl}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#77736C]">
              {selected.desc}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#77736C]">
            <button
              type="button"
              data-magnetic
              onClick={onBookDemo}
              className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#C69B50]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Visit the Showroom
            </button>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C69B50]" />
              Design District Flagship
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#C69B50]" />
              +1 (555) 019-2834
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
