"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function SoundChangesEverything() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".sce-word", {
        x: -40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.to(".sce-parallax-img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Sound Changes Everything"
      className="relative overflow-hidden border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-24 lg:px-10 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C69B50] uppercase">
            01 • Architectural Acoustic Philosophy
          </span>
          <h2 className="typo-section mt-4 text-[#242424]">
            <span className="sce-word block">SOUND</span>
            <span className="sce-word block text-[#C69B50]">CHANGES</span>
            <span className="sce-word block">EVERYTHING.</span>
          </h2>
          <p className="typo-lead mt-6 max-w-xl text-[#77736C]">
            Great architecture shapes how a room looks. Calibrated spatial audio
            shapes how it feels—turning sunlit living spaces into effortless
            acoustic sanctuaries.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_24px_60px_rgba(36,36,36,0.08)] lg:col-span-6">
          <div className="relative aspect-[16/11] w-full overflow-hidden">
            <img
              src="/images/rooms/living-room.jpg"
              alt="Sunlit living room with integrated AudioSphere floorstanding speakers"
              loading="lazy"
              className="sce-parallax-img h-[112%] w-full object-cover"
            />
            <div className="luxury-pill absolute left-5 bottom-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#242424]">
              <Volume2 className="h-3.5 w-3.5 text-[#C69B50]" />
              <span>Phase-Aligned Living Room Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
