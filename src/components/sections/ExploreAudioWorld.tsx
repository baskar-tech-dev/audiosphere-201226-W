"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Volume2 } from "lucide-react";
import { ROOM_ORDER, ROOMS, RoomId } from "@/data/rooms";

gsap.registerPlugin(ScrollTrigger);

interface ExploreAudioWorldProps {
  activeRoom: RoomId;
  onJumpToRoom: (room: RoomId) => void;
}

export function ExploreAudioWorld({
  activeRoom,
  onJumpToRoom,
}: ExploreAudioWorldProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [storyIndex, setStoryIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=180%",
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(
            ROOM_ORDER.length - 1,
            Math.floor(self.progress * ROOM_ORDER.length)
          );
          setStoryIndex(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  const currentId = ROOM_ORDER[storyIndex] ?? activeRoom;
  const currentRoom = ROOMS[currentId];

  return (
    <section
      id="explore-rooms"
      ref={sectionRef}
      className="relative border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-20 lg:flex lg:min-h-screen lg:items-center lg:px-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
              02 • Spatial Architecture
            </span>
            <h2 className="typo-section mt-3 text-[#242424]">
              EVERY ROOM
              <span className="block text-[#C69B50]">HAS ITS OWN</span>
              SOUND EXPERIENCE.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#77736C]">
            Scroll through four distinct sunlit environments—each engineered
            around its own materials, daylight, and acoustic geometry.
          </p>
        </div>

        {/* Desktop Pinned Storytelling Stage */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Room Selector Rail */}
          <div className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0">
            {ROOM_ORDER.map((roomId, idx) => {
              const room = ROOMS[roomId];
              const isActive = idx === storyIndex;
              return (
                <button
                  key={roomId}
                  type="button"
                  onClick={() => setStoryIndex(idx)}
                  className={`shrink-0 rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#C69B50] bg-white shadow-[0_12px_30px_rgba(36,36,36,0.07)]"
                      : "border-[#E8E3DA] bg-white/50 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold text-[#C69B50]">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[10px] font-medium text-[#77736C]">
                      {room.coverageDb}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[#242424]">
                    {room.name}
                  </h3>
                  <p className="mt-1 hidden text-xs leading-relaxed text-[#77736C] lg:block">
                    {room.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Large Architectural Room Visual */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_24px_60px_rgba(36,36,36,0.08)] lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {ROOM_ORDER.map((roomId, idx) => {
                const room = ROOMS[roomId];
                const isActive = idx === storyIndex;
                return (
                  <img
                    key={roomId}
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "pointer-events-none opacity-0 scale-105"
                    }`}
                  />
                );
              })}

              {/* Speaker Placement Callouts */}
              {currentRoom.speakers.slice(0, 3).map((sp) => (
                <div
                  key={sp.id}
                  style={{ left: `${sp.x}%`, top: `${sp.y}%` }}
                  className="luxury-pill absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium text-[#242424] transition-all duration-500"
                >
                  <Volume2 className="h-3 w-3 text-[#C69B50]" />
                  <span className="hidden sm:inline">{sp.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#E8E3DA] bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-[10.5px] font-semibold tracking-wider text-[#C69B50] uppercase">
                  {currentRoom.sweetSpotLabel}
                </span>
                <p className="mt-0.5 text-sm font-medium text-[#242424]">
                  {currentRoom.speakers.length} calibrated architectural
                  channels
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/audio-solutions/${currentId}`}
                  className="inline-flex items-center rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50]"
                >
                  Room Guide
                </Link>
                <button
                  type="button"
                  data-magnetic
                  data-cursor-label="LAUNCH"
                  onClick={() => onJumpToRoom(currentId)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C69B50] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#B48940]"
                >
                  <span>Explore {currentRoom.name} in 3D</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
