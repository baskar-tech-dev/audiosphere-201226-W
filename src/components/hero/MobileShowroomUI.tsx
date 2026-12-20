"use client";

import React, { useState } from "react";
import {
  Menu,
  X,
  Compass,
  Sliders,
  Radio,
  CalendarCheck2,
  ChevronUp,
} from "lucide-react";
import { ROOM_ORDER, ROOMS, RoomId, RoomPreset } from "@/data/rooms";
import { AudioSphereLogo } from "@/components/ui/AudioSphereLogo";

interface MobileShowroomUIProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  frontEnabled: boolean;
  surroundEnabled: boolean;
  subwooferEnabled: boolean;
  soundZoneView: boolean;
  presets: RoomPreset[];
  activePresetId: string;
  onToggleFront: () => void;
  onToggleSurround: () => void;
  onToggleSubwoofer: () => void;
  onToggleSoundZone: () => void;
  onSelectPreset: (presetId: string) => void;
  onBookDemo: () => void;
}

export function MobileShowroomUI({
  activeRoom,
  onSelectRoom,
  frontEnabled,
  surroundEnabled,
  subwooferEnabled,
  soundZoneView,
  presets,
  activePresetId,
  onToggleFront,
  onToggleSurround,
  onToggleSubwoofer,
  onToggleSoundZone,
  onSelectPreset,
  onBookDemo,
}: MobileShowroomUIProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {/* Sticky Top Header + Horizontal Room Pills */}
      <header className="pointer-events-auto fixed inset-x-0 top-0 z-40 border-b border-[#E8E3DA] bg-[#F7F5F0]/90 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-2.5">
          <AudioSphereLogo compact />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E3DA] bg-white text-[#242424]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <nav
          aria-label="Mobile room categories"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 pb-2.5"
        >
          {ROOM_ORDER.map((roomId) => {
            const room = ROOMS[roomId];
            const isActive = roomId === activeRoom;
            return (
              <button
                key={roomId}
                type="button"
                onClick={() => onSelectRoom(roomId)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-all ${
                  isActive
                    ? "bg-[#C69B50] text-white shadow-sm"
                    : "border border-[#E8E3DA] bg-white text-[#77736C]"
                }`}
              >
                {room.shortName}
              </button>
            );
          })}
        </nav>

        {/* Expandable Full-Screen Mobile Menu */}
        {menuOpen && (
          <div className="fixed inset-x-0 top-[94px] bottom-0 z-50 flex flex-col justify-between bg-[#F7F5F0] px-6 py-8">
            <div className="space-y-5 text-lg font-medium text-[#242424]">
              <a
                href="#explore-rooms"
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#E8E3DA] pb-3"
              >
                Explore Your Rooms
              </a>
              <a
                href="#sound-surrounds"
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#E8E3DA] pb-3"
              >
                Sound That Surrounds You
              </a>
              <a
                href="#discover-speakers"
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#E8E3DA] pb-3"
              >
                Discover the Speakers
              </a>
              <a
                href="#smart-home"
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#E8E3DA] pb-3"
              >
                Smart Home Integration
              </a>
              <a
                href="#installation"
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#E8E3DA] pb-3"
              >
                Professional Installation
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookDemo();
              }}
              className="w-full rounded-full bg-[#C69B50] py-3.5 text-center text-sm font-semibold text-white shadow-md"
            >
              Book Your Personal Demo
            </button>
          </div>
        )}
      </header>

      {/* Expandable Bottom Sheet for Speaker Controls */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#242424]/25 backdrop-blur-xs"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="luxury-glass absolute inset-x-0 bottom-14 rounded-t-3xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D8D1C5]" />
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-[#242424] uppercase">
                Speaker Controls • {ROOMS[activeRoom].name}
              </h3>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="text-xs font-semibold text-[#C69B50]"
              >
                Done
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  label: "Front Speakers",
                  active: frontEnabled,
                  toggle: onToggleFront,
                },
                {
                  label: "Surround",
                  active: surroundEnabled,
                  toggle: onToggleSurround,
                },
                {
                  label: "Subwoofer",
                  active: subwooferEnabled,
                  toggle: onToggleSubwoofer,
                },
                {
                  label: "Sound Zones",
                  active: soundZoneView,
                  toggle: onToggleSoundZone,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="switch"
                  aria-checked={item.active}
                  onClick={item.toggle}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                    item.active
                      ? "border-[#C69B50] bg-[#C69B50]/12 text-[#242424]"
                      : "border-[#E8E3DA] bg-[#F7F5F0] text-[#77736C]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.active ? "bg-[#C69B50]" : "bg-[#C8C2B8]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-[11px] text-[#77736C]">
                Room Preset
              </label>
              <select
                value={activePresetId}
                onChange={(e) => onSelectPreset(e.target.value)}
                className="w-full rounded-xl border border-[#E8E3DA] bg-white px-3 py-2 text-xs text-[#242424]"
              >
                {presets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.eqProfile})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Compact Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile showroom actions"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[#E8E3DA] bg-white/92 px-2 py-2 backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => {
            setSheetOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-0.5 text-[10px] font-medium text-[#242424]"
        >
          <Compass className="h-4 w-4 text-[#C69B50]" />
          <span>Explore</span>
        </button>

        <button
          type="button"
          onClick={() => setSheetOpen((v) => !v)}
          className="flex flex-col items-center gap-0.5 text-[10px] font-medium text-[#242424]"
        >
          <div className="flex items-center gap-0.5">
            <Sliders className="h-4 w-4 text-[#C69B50]" />
            <ChevronUp className="h-2.5 w-2.5 text-[#77736C]" />
          </div>
          <span>Speakers</span>
        </button>

        <button
          type="button"
          onClick={onToggleSoundZone}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${
            soundZoneView ? "text-[#C69B50]" : "text-[#77736C]"
          }`}
        >
          <Radio className="h-4 w-4" />
          <span>Sound Zones</span>
        </button>

        <button
          type="button"
          onClick={onBookDemo}
          className="flex items-center gap-1.5 rounded-full bg-[#C69B50] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm"
        >
          <CalendarCheck2 className="h-3.5 w-3.5" />
          <span>Book Demo</span>
        </button>
      </nav>
    </div>
  );
}
