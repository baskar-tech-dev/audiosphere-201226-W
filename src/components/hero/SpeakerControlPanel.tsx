"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { RoomPreset } from "@/data/rooms";

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function ToggleRow({ label, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span className="text-[12.5px] font-medium text-[#242424]">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        className={`relative inline-flex h-5.5 w-10 shrink-0 items-center rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69B50] ${
          checked
            ? "border-[#C69B50] bg-[#C69B50] shadow-[0_2px_10px_rgba(198,155,80,0.4)]"
            : "border-[#E8E3DA] bg-[#EDE9E0]"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

interface SpeakerControlPanelProps {
  roomName: string;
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
}

export function SpeakerControlPanel({
  roomName,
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
}: SpeakerControlPanelProps) {
  const activePreset = presets.find((p) => p.id === activePresetId);

  return (
    <aside
      aria-label="Speaker Controls"
      className="luxury-glass pointer-events-auto hidden w-[268px] rounded-2xl p-4 lg:block"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#E8E3DA] pb-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#C69B50]" />
          <h2 className="text-[11.5px] font-semibold tracking-wider text-[#242424] uppercase">
            Speaker Controls
          </h2>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#C69B50]/35 bg-[#C69B50]/12 px-2 py-0.5 text-[10px] font-semibold text-[#9A7430]">
          {roomName}
        </span>
      </div>

      <div className="space-y-1">
        <ToggleRow
          label="Front Speakers"
          checked={frontEnabled}
          onChange={onToggleFront}
        />
        <ToggleRow
          label="Surround Speakers"
          checked={surroundEnabled}
          onChange={onToggleSurround}
        />
        <ToggleRow
          label="Subwoofer"
          checked={subwooferEnabled}
          onChange={onToggleSubwoofer}
        />
        <ToggleRow
          label="Sound Zone View"
          checked={soundZoneView}
          onChange={onToggleSoundZone}
        />
      </div>

      <div className="mt-3.5 border-t border-[#E8E3DA] pt-3">
        <label
          htmlFor="desktop-room-preset"
          className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[#77736C]"
        >
          <span>Room Preset</span>
          {activePreset && (
            <span className="font-mono text-[10px] font-medium text-[#C69B50]">
              {activePreset.eqProfile}
            </span>
          )}
        </label>
        <select
          id="desktop-room-preset"
          value={activePresetId}
          onChange={(e) => onSelectPreset(e.target.value)}
          className="w-full rounded-xl border border-[#E8E3DA] bg-[#F7F5F0] px-3 py-2 text-[12px] font-medium text-[#242424] outline-none transition hover:border-[#C69B50] focus:border-[#C69B50]"
        >
          {presets.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.name}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
