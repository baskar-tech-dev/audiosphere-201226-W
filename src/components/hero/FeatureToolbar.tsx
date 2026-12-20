"use client";

import React from "react";
import {
  Compass,
  Move,
  Radio,
  Sparkles,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { RoomRecommendation } from "@/data/rooms";

export type ToolbarMode =
  | "explore"
  | "placement"
  | "zones"
  | "recommendations";

interface FeatureToolbarProps {
  activeMode: ToolbarMode;
  onSelectMode: (mode: ToolbarMode) => void;
  onNudgeView: (dx: number, dy: number) => void;
  onResetView: () => void;
  recommendations: RoomRecommendation[];
  activePresetId: string;
  onApplyRecommendation: (presetId: string) => void;
}

const TOOLBAR_ITEMS: {
  id: ToolbarMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "explore", label: "3D Explore", icon: Compass },
  { id: "placement", label: "Live Speaker Placement", icon: Move },
  { id: "zones", label: "Sound Zones", icon: Radio },
  {
    id: "recommendations",
    label: "Recommendations",
    icon: Sparkles,
  },
];

export function FeatureToolbar({
  activeMode,
  onSelectMode,
  onNudgeView,
  onResetView,
  recommendations,
  activePresetId,
  onApplyRecommendation,
}: FeatureToolbarProps) {
  return (
    <div className="pointer-events-auto relative hidden flex-col items-center gap-2 lg:flex">
      {activeMode === "recommendations" && (
        <div className="luxury-glass mb-1 w-[440px] rounded-2xl p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#C69B50] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Acoustic Recommendations
            </span>
            <span className="text-[10px] text-[#77736C]">
              Click to apply profile
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {recommendations.map((rec) => {
              const isApplied = rec.presetId === activePresetId;
              return (
                <button
                  key={rec.title}
                  type="button"
                  onClick={() => onApplyRecommendation(rec.presetId)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    isApplied
                      ? "border-[#C69B50] bg-[#C69B50]/12 shadow-sm"
                      : "border-[#E8E3DA] bg-[#F7F5F0]/80 hover:border-[#C69B50]/50 hover:bg-white"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="rounded-full bg-[#C69B50]/18 px-2 py-0.5 text-[9px] font-semibold text-[#9A7430]">
                      {rec.badge}
                    </span>
                    {isApplied && (
                      <span className="text-[9px] font-semibold text-[#2E7D5B]">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] font-semibold text-[#242424]">
                    {rec.title}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-snug text-[#77736C]">
                    {rec.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Drag to Explore Pill + Directional Controls */}
      <div className="luxury-pill flex items-center gap-2 rounded-full px-3 py-1 text-[11px] text-[#77736C]">
        <span className="flex items-center gap-1.5 font-medium tracking-wide text-[#242424]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C69B50]" />
          Drag to Explore
        </span>
        <div className="h-3.5 w-px bg-[#E8E3DA]" />
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Pan left"
            onClick={() => onNudgeView(-6, 0)}
            className="rounded-full p-1 text-[#77736C] transition hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ArrowLeft className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Tilt up"
            onClick={() => onNudgeView(0, 4)}
            className="rounded-full p-1 text-[#77736C] transition hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ArrowUp className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Tilt down"
            onClick={() => onNudgeView(0, -4)}
            className="rounded-full p-1 text-[#77736C] transition hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ArrowDown className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Pan right"
            onClick={() => onNudgeView(6, 0)}
            className="rounded-full p-1 text-[#77736C] transition hover:bg-[#F7F5F0] hover:text-[#242424]"
          >
            <ArrowRight className="h-3 w-3" />
          </button>
          <button
            type="button"
            aria-label="Reset camera view"
            onClick={onResetView}
            className="rounded-full p-1 text-[#77736C] transition hover:bg-[#F7F5F0] hover:text-[#C69B50]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Main Feature Toolbar */}
      <div
        role="toolbar"
        aria-label="Interactive showroom tools"
        className="luxury-pill flex items-center gap-1 rounded-full p-1.5"
      >
        {TOOLBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-magnetic
              onClick={() => onSelectMode(item.id)}
              aria-pressed={isActive}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69B50] ${
                isActive
                  ? "bg-[#C69B50] text-white shadow-[0_4px_14px_rgba(198,155,80,0.4)]"
                  : "text-[#77736C] hover:bg-[#F7F5F0] hover:text-[#242424]"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
