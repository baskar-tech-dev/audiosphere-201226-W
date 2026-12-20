"use client";

import React, { useRef, useState } from "react";
import { Volume2, Move, Info } from "lucide-react";
import { RoomConfig, SpeakerNode } from "@/data/rooms";
import { ToolbarMode } from "./FeatureToolbar";

interface RoomStageProps {
  room: RoomConfig;
  frontEnabled: boolean;
  surroundEnabled: boolean;
  subwooferEnabled: boolean;
  soundZoneView: boolean;
  zoneScale: number;
  activeMode: ToolbarMode;
  viewOffset: { x: number; y: number };
  onDragView: (dx: number, dy: number) => void;
  onSwipeRoom: (direction: "prev" | "next") => void;
  customPositions: Record<string, { x: number; y: number }>;
  focusedSpeakerId: string | null;
  onMoveSpeaker: (speakerId: string, x: number, y: number) => void;
  onInspectSpeaker: (speaker: SpeakerNode) => void;
}

export function RoomStage({
  room,
  frontEnabled,
  surroundEnabled,
  subwooferEnabled,
  soundZoneView,
  zoneScale,
  activeMode,
  viewOffset,
  onDragView,
  onSwipeRoom,
  customPositions,
  focusedSpeakerId,
  onMoveSpeaker,
  onInspectSpeaker,
}: RoomStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hoveredSpeakerId, setHoveredSpeakerId] = useState<string | null>(null);
  const [draggingSpeakerId, setDraggingSpeakerId] = useState<string | null>(
    null
  );
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    pointerType: string;
  }>({
    isDown: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    pointerType: "mouse",
  });

  const isSpeakerVisible = (speaker: SpeakerNode) => {
    if (speaker.category === "front") return frontEnabled;
    if (speaker.category === "surround") return surroundEnabled;
    return subwooferEnabled;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (draggingSpeakerId && activeMode === "placement") {
      const nextX = Math.min(
        88,
        Math.max(12, ((e.clientX - rect.left) / rect.width) * 100)
      );
      const nextY = Math.min(
        78,
        Math.max(20, ((e.clientY - rect.top) / rect.height) * 100)
      );
      onMoveSpeaker(draggingSpeakerId, nextX, nextY);
      return;
    }

    if (dragStateRef.current.isDown) {
      const dx = (e.clientX - dragStateRef.current.lastX) * 0.08;
      const dy = (e.clientY - dragStateRef.current.lastY) * 0.06;
      dragStateRef.current.lastX = e.clientX;
      dragStateRef.current.lastY = e.clientY;
      onDragView(dx, -dy);
      return;
    }

    if (e.pointerType === "mouse") {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: nx * -14, y: ny * -9 });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-speaker-node]")) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      pointerType: e.pointerType,
    };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      dragStateRef.current.isDown &&
      dragStateRef.current.pointerType === "touch"
    ) {
      const deltaX = e.clientX - dragStateRef.current.startX;
      const deltaY = e.clientY - dragStateRef.current.startY;
      if (Math.abs(deltaX) > 65 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
        onSwipeRoom(deltaX < 0 ? "next" : "prev");
      }
    }
    dragStateRef.current.isDown = false;
    setDraggingSpeakerId(null);
  };

  const totalX = parallax.x + viewOffset.x;
  const totalY = parallax.y + viewOffset.y;
  const focusedSpeaker = focusedSpeakerId
    ? room.speakers.find((s) => s.id === focusedSpeakerId)
    : null;
  const focusedPos = focusedSpeaker
    ? (customPositions[focusedSpeaker.id] ?? {
        x: focusedSpeaker.x,
        y: focusedSpeaker.y,
      })
    : null;

  return (
    <div
      ref={stageRef}
      data-cursor-label={activeMode === "placement" ? "PLACE" : "DRAG"}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        dragStateRef.current.isDown = false;
        setDraggingSpeakerId(null);
        setParallax({ x: 0, y: 0 });
      }}
      className="relative h-full w-full overflow-hidden select-none touch-pan-y"
    >
      {/* 3D Perspective Transformed Bright Room Layer */}
      <div
        className="hero-room-layer absolute inset-0 transition-all duration-500 ease-out will-change-transform"
        style={{
          transformOrigin: focusedPos
            ? `${focusedPos.x}% ${focusedPos.y}%`
            : "50% 50%",
          transform: focusedPos
            ? `perspective(1200px) rotateY(${totalX * 0.14}deg) rotateX(${-totalY * 0.12}deg) scale(1.42)`
            : `perspective(1200px) rotateY(${totalX * 0.14}deg) rotateX(${-totalY * 0.12}deg) translate3d(${totalX}px, ${totalY}px, 0) scale(1.06)`,
        }}
      >
        <img
          key={room.id}
          src={room.image}
          alt={`${room.name} sunlit interior with AudioSphere spatial audio system`}
          className="h-full w-full object-cover object-center transition-all duration-700 ease-out"
        />

        {/* Subtle Natural Sunlight Shimmer */}
        <div
          className="animate-sunlight-drift pointer-events-none absolute inset-0"
          style={{ background: room.ambientGlow }}
        />

        {/* Soft Warm-Ivory Bottom Gradient for Crisp Text Readability (Room Stays Bright) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(247,245,240,0.92) 0%, rgba(247,245,240,0.52) 22%, rgba(247,245,240,0.0) 48%)",
          }}
        />

        {/* Floor Sound-Zone Visualization (Warm Gold + Subtle Sky Blue) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
            soundZoneView ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div
            className="animate-zone-breath absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C69B50]/65 transition-all duration-500"
            style={{
              left: `${room.zoneCenter.x}%`,
              top: `${room.zoneCenter.y}%`,
              width: `${room.zoneSize.rx * 2 * zoneScale}%`,
              height: `${room.zoneSize.ry * 2 * zoneScale}%`,
              background:
                "radial-gradient(ellipse at center, rgba(198, 155, 80, 0.24) 0%, rgba(131, 169, 181, 0.16) 52%, rgba(198, 155, 80, 0.02) 80%, transparent 100%)",
              boxShadow:
                "0 0 36px rgba(198, 155, 80, 0.22), inset 0 0 24px rgba(255, 255, 255, 0.35)",
            }}
          >
            <div className="absolute inset-[18%] rounded-full border border-[#83A9B5]/70" />
            <div className="absolute inset-[40%] rounded-full border border-[#C69B50]/75 bg-white/30" />

            <div className="luxury-pill absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 sm:block">
              <span className="whitespace-nowrap font-mono text-[10px] font-medium tracking-wider text-[#242424]">
                {room.sweetSpotLabel} • {room.coverageDb}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Speaker Hotspots */}
        {room.speakers.map((speaker) => {
          const visible = isSpeakerVisible(speaker);
          const pos = customPositions[speaker.id] ?? {
            x: speaker.x,
            y: speaker.y,
          };
          const isHovered = hoveredSpeakerId === speaker.id;
          const isSub = speaker.category === "subwoofer";

          return (
            <div
              key={speaker.id}
              data-speaker-node
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`hero-speaker-node absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                visible
                  ? "opacity-100 scale-100"
                  : "pointer-events-none opacity-0 scale-75"
              }`}
            >
              {visible && (
                <>
                  <span
                    className={`pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-[#C69B50]/75 ${
                      isSub
                        ? "h-20 w-20 animate-sub-pulse bg-[#C69B50]/12"
                        : "h-16 w-16 animate-sound-wave"
                    }`}
                  />
                  {!isSub && (
                    <span className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-16 rounded-full border border-[#83A9B5]/65 animate-sound-wave-delayed" />
                  )}
                </>
              )}

              <button
                type="button"
                data-cursor-label={
                  activeMode === "placement" ? "DRAG" : "EXPLORE 3D"
                }
                aria-label={`${speaker.label}: ${speaker.model}`}
                onMouseEnter={() => setHoveredSpeakerId(speaker.id)}
                onMouseLeave={() => setHoveredSpeakerId(null)}
                onPointerDown={(e) => {
                  if (activeMode === "placement") {
                    e.stopPropagation();
                    setDraggingSpeakerId(speaker.id);
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (activeMode !== "placement") {
                    onInspectSpeaker(speaker);
                  }
                }}
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69B50] ${
                  focusedSpeakerId === speaker.id
                    ? "scale-125 border-[#C69B50] bg-[#C69B50] text-white ring-4 ring-[#C69B50]/35"
                    : activeMode === "placement"
                      ? "cursor-grab border-[#242424] bg-[#242424] text-white shadow-lg active:cursor-grabbing"
                      : "border-[#C69B50] bg-white/92 text-[#C69B50] shadow-[0_6px_18px_rgba(36,36,36,0.16)] hover:scale-110 hover:bg-[#C69B50] hover:text-white"
                }`}
              >
                {activeMode === "placement" ? (
                  <Move className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              {isHovered && (
                <div className="luxury-glass pointer-events-none absolute bottom-12 left-1/2 z-30 w-52 -translate-x-1/2 rounded-xl p-3 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-wider text-[#C69B50] uppercase">
                      {speaker.label}
                    </span>
                    <Info className="h-3 w-3 text-[#77736C]" />
                  </div>
                  <p className="mt-0.5 text-[12px] font-semibold text-[#242424]">
                    {speaker.model}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#77736C]">
                    {speaker.power} • {speaker.frequency}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold text-[#9A7430]">
                    {activeMode === "placement"
                      ? "Drag to reposition speaker"
                      : "Explore in 3D →"}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
