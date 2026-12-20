"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function LocalDiscoverySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".local-panel", {
        y: 28,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="locations"
      ref={sectionRef}
      className="border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-24 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C69B50] uppercase">
            05 • Regional Expertise
          </span>
          <h2 className="typo-section mt-4 text-[#242424]">
            PREMIUM SOUND.
            <span className="block text-[#C69B50]">RIGHT WHERE YOU LIVE.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* TIRUPUR */}
          <article className="local-panel flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_18px_45px_rgba(36,36,36,0.06)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/rooms/living-room.jpg"
                alt="Home audio and theatre solutions in Tirupur"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="luxury-pill absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#242424]">
                <MapPin className="h-3.5 w-3.5 text-[#C69B50]" />
                Tirupur
              </span>
            </div>

            <div className="p-7 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight text-[#242424] sm:text-3xl">
                Bringing Better Sound to Tirupur.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#77736C] sm:text-base">
                Explore home audio, home theatre and professional installation
                solutions available in Tirupur.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/home-audio-tirupur"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C69B50] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B48940]"
                >
                  <span>Explore Audio Solutions in Tirupur</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/home-theatre-tirupur"
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#242424] transition hover:border-[#C69B50]"
                >
                  Home Theatre
                </Link>
                <Link
                  href="/audio-installation-tirupur"
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#242424] transition hover:border-[#C69B50]"
                >
                  Installation
                </Link>
              </div>
            </div>
          </article>

          {/* COIMBATORE */}
          <article className="local-panel flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_18px_45px_rgba(36,36,36,0.06)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/rooms/home-cinema.jpg"
                alt="Home cinema and architectural audio in Coimbatore"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="luxury-pill absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#242424]">
                <MapPin className="h-3.5 w-3.5 text-[#C69B50]" />
                Coimbatore
              </span>
            </div>

            <div className="p-7 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight text-[#242424] sm:text-3xl">
                Experience Premium Audio in Coimbatore.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#77736C] sm:text-base">
                Discover home cinema, premium speakers and tailored audio
                integration solutions in Coimbatore.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/home-audio-coimbatore"
                  className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#C69B50]"
                >
                  <span>Explore Audio Solutions in Coimbatore</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/home-theatre-coimbatore"
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#242424] transition hover:border-[#C69B50]"
                >
                  Home Theatre
                </Link>
                <Link
                  href="/audio-installation-coimbatore"
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#242424] transition hover:border-[#C69B50]"
                >
                  Installation
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
