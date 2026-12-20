"use client";

import React, { useState } from "react";
import { Wifi } from "lucide-react";
import { SMART_HOME_SCENES } from "@/data/sections";

export function SmartHomeIntegration() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const activeScene = SMART_HOME_SCENES[activeSceneIndex];

  return (
    <section
      id="smart-home"
      className="border-t border-[#E8E3DA] bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
            Section 05 • Unified Ecosystem
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#242424] sm:text-4xl lg:text-5xl">
            Smart Home Integration
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#77736C] sm:text-base">
            Select a smart living feature to preview how AudioSphere
            orchestrates sound, daylight, and home entertainment together.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Scene Feature List */}
          <div className="space-y-3 lg:col-span-5">
            {SMART_HOME_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-[#C69B50] bg-[#F7F5F0] shadow-sm"
                      : "border-[#E8E3DA] bg-white hover:bg-[#F7F5F0]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#242424]">
                      <Wifi
                        className={`h-4 w-4 ${
                          isActive ? "text-[#C69B50]" : "text-[#83A9B5]"
                        }`}
                      />
                      {scene.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#77736C]">
                      {scene.protocol}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                    {scene.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Real-World Smart Home Scene Visual */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E8E3DA] bg-[#F7F5F0] shadow-[0_24px_60px_rgba(36,36,36,0.07)] lg:col-span-7">
            <div className="relative aspect-[16/10] w-full">
              {SMART_HOME_SCENES.map((scene, idx) => (
                <img
                  key={scene.id}
                  src={scene.image}
                  alt={scene.title}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    idx === activeSceneIndex
                      ? "opacity-100 scale-100"
                      : "pointer-events-none opacity-0 scale-105"
                  }`}
                />
              ))}

              <div className="luxury-glass absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-2 rounded-2xl p-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-semibold tracking-wider text-[#C69B50] uppercase">
                    {activeScene.roomLabel} • {activeScene.protocol}
                  </span>
                  <p className="text-sm font-semibold text-[#242424]">
                    {activeScene.subtitle}
                  </p>
                </div>
                <span className="rounded-full bg-[#C69B50] px-3 py-1 text-[10.5px] font-semibold text-white self-start sm:self-center">
                  Scene Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
