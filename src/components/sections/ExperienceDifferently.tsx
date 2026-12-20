"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Waves, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceDifferently() {
  const sectionRef = useRef<HTMLElement>(null);
  const [calibrated, setCalibrated] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".diff-reveal", {
        y: 22,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/8 bg-gradient-to-b from-[#05070C] via-[#080E1A] to-[#05070C] px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="diff-reveal">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#38BDF8] uppercase">
            Acoustic Precision
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Experience Sound Differently
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            Conventional speakers fight against glass, marble, and room corners.
            AudioSphere maps every reflection in real time—shaping sound waves
            into a balanced, enveloping field at any volume.
          </p>

          <div className="mt-7 inline-flex rounded-full border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setCalibrated(false)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                !calibrated
                  ? "bg-white/15 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Standard Stereo
            </button>
            <button
              type="button"
              onClick={() => setCalibrated(true)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                calibrated
                  ? "bg-[#00A3FF] text-white shadow-[0_0_20px_rgba(0,163,255,0.55)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              AudioSphere Calibrated
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-[#38BDF8]">
                {calibrated ? "±1.2 dB" : "±7.5 dB"}
              </p>
              <p className="mt-1 text-xs text-white/60">Room Flatness</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">
                {calibrated ? "360°" : "45°"}
              </p>
              <p className="mt-1 text-xs text-white/60">Sweet-Spot Arc</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">
                {calibrated ? "0.4 ms" : "14 ms"}
              </p>
              <p className="mt-1 text-xs text-white/60">Phase Alignment</p>
            </div>
          </div>
        </div>

        {/* Interactive Spatial Field Visualization Card */}
        <div className="diff-reveal glass-panel relative flex h-[380px] items-center justify-center overflow-hidden rounded-3xl p-8">
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: calibrated
                ? "radial-gradient(circle at center, rgba(0,163,255,0.22), transparent 68%)"
                : "radial-gradient(circle at 25% 30%, rgba(245,158,11,0.14), transparent 55%)",
            }}
          />

          {/* Concentric Acoustic Field */}
          <div className="relative flex h-64 w-64 items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border transition-all duration-700 ${
                calibrated
                  ? "scale-100 border-[#00A3FF]/60 shadow-[0_0_50px_rgba(0,163,255,0.3)]"
                  : "scale-75 border-amber-400/35 translate-x-6 -translate-y-4"
              }`}
            />
            <div
              className={`absolute inset-8 rounded-full border transition-all duration-700 ${
                calibrated
                  ? "scale-100 border-[#38BDF8]/70 bg-[#00A3FF]/10"
                  : "scale-75 border-amber-400/25 -translate-x-4 translate-y-3"
              }`}
            />
            <div className="relative z-10 flex flex-col items-center text-center">
              {calibrated ? (
                <Sparkles className="h-7 w-7 text-[#38BDF8]" />
              ) : (
                <Waves className="h-7 w-7 text-amber-400" />
              )}
              <span className="mt-2 text-xs font-semibold tracking-wider text-white uppercase">
                {calibrated
                  ? "Uniform Acoustic Halo"
                  : "Uncorrected Wall Bounce"}
              </span>
              <span className="mt-1 text-[11px] text-white/60">
                {calibrated
                  ? "Balanced across every seat"
                  : "Narrow hot-spot & bass boom"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
