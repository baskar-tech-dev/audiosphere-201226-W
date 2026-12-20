"use client";

import React from "react";
import { RoomConfig } from "@/data/rooms";

interface RoomMiniMapProps {
  room: RoomConfig;
  frontEnabled: boolean;
  surroundEnabled: boolean;
  subwooferEnabled: boolean;
  soundZoneView: boolean;
  onSelectSpeaker: (speakerId: string) => void;
}

export function RoomMiniMap({
  room,
  frontEnabled,
  surroundEnabled,
  subwooferEnabled,
  soundZoneView,
  onSelectSpeaker,
}: RoomMiniMapProps) {
  const isSpeakerActive = (category: string) => {
    if (category === "front") return frontEnabled;
    if (category === "surround") return surroundEnabled;
    return subwooferEnabled;
  };

  return (
    <div
      className="luxury-glass pointer-events-auto relative hidden h-[108px] w-[108px] shrink-0 items-center justify-center rounded-full p-2 lg:flex"
      aria-label={`${room.name} acoustic floor layout mini-map`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full border border-[#E8E3DA] bg-[#F7F5F0]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(198,155,80,0.35) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div className="absolute inset-3 rounded-lg border border-[#D8D1C5]" />

        {soundZoneView && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 rounded-full border border-[#C69B50]/65 bg-[#C69B50]/18 animate-pulse" />
            <div className="absolute h-6 w-6 rounded-full border border-[#83A9B5]/80 bg-[#83A9B5]/25" />
          </div>
        )}

        {room.speakers.map((speaker) => {
          const active = isSpeakerActive(speaker.category);
          return (
            <button
              key={speaker.id}
              type="button"
              title={`${speaker.label} — ${speaker.model}`}
              onClick={() => onSelectSpeaker(speaker.id)}
              style={{
                left: `${speaker.mapX}%`,
                top: `${speaker.mapY}%`,
              }}
              className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                active
                  ? "bg-[#C69B50] shadow-[0_0_8px_rgba(198,155,80,0.85)] scale-100"
                  : "bg-[#B8B2A6] scale-75"
              }`}
            />
          );
        })}
      </div>

      <span className="absolute -bottom-1.5 rounded-full border border-[#E8E3DA] bg-white px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.14em] text-[#77736C] uppercase shadow-xs">
        Layout
      </span>
    </div>
  );
}
