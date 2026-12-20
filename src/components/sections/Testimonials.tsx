"use client";

import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/sections";

export function Testimonials() {
  return (
    <section className="border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
          Client & Architect Stories
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl">
          Trusted in Discerning Homes
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              data-spotlight
              className="flex flex-col justify-between rounded-3xl border border-[#E8E3DA] bg-white p-6 shadow-xs"
            >
              <div>
                <Quote className="h-6 w-6 text-[#C69B50]/75" />
                <p className="mt-4 text-sm leading-relaxed text-[#242424]/85">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-[#E8E3DA] pt-4">
                <p className="text-sm font-semibold text-[#242424]">
                  {item.author}
                </p>
                <p className="text-xs text-[#77736C]">{item.role}</p>
                <span className="mt-2 inline-block rounded-full border border-[#C69B50]/30 bg-[#C69B50]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#9A7430]">
                  {item.room}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
