"use client";

import React from "react";
import { ROOM_ORDER, ROOMS, RoomId } from "@/data/rooms";
import { AudioSphereLogo } from "@/components/ui/AudioSphereLogo";

interface TopNavigationProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
}

export function TopNavigation({ activeRoom, onSelectRoom }: TopNavigationProps) {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden items-center justify-between px-6 pt-5 lg:flex xl:px-10">
      {/* TOP LEFT: Logo + Experience Finder */}
      <div className="pointer-events-auto luxury-pill flex items-center gap-4 rounded-full px-4 py-2">
        <AudioSphereLogo />
        <div className="h-7 w-px bg-[#E8E3DA]" aria-hidden="true" />
        <div className="flex flex-col leading-tight pr-1">
          <span className="text-[11.5px] font-semibold tracking-wide text-[#242424]">
            3D Experience Finder
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.12em] text-[#C69B50]">
            Explore • Place • Feel
          </span>
        </div>
      </div>

      {/* TOP CENTER: Floating Pill Navigation */}
      <nav
        aria-label="Room categories"
        className="pointer-events-auto luxury-pill flex items-center gap-1 rounded-full p-1.5"
      >
        {ROOM_ORDER.map((roomId) => {
          const room = ROOMS[roomId];
          const isActive = roomId === activeRoom;
          return (
            <button
              key={roomId}
              type="button"
              data-magnetic
              onClick={() => onSelectRoom(roomId)}
              aria-pressed={isActive}
              className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-[12px] font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69B50] ${
                isActive
                  ? "bg-[#C69B50] text-white shadow-[0_6px_18px_rgba(198,155,80,0.4)]"
                  : "text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
              }`}
            >
              {room.name}
            </button>
          );
        })}
      </nav>

      {/* TOP RIGHT: Warm Architectural Tagline */}
      <div className="pointer-events-none luxury-pill rounded-full px-4 py-2 select-none">
        <p className="font-[family-name:var(--font-serif)] text-[19px] italic leading-none tracking-wide text-[#242424]">
          Your Home. Your Sound.
        </p>
      </div>
    </header>
  );
}
