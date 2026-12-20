"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ROOM_ORDER, ROOMS, RoomId, SpeakerNode } from "@/data/rooms";
import { TopNavigation } from "./TopNavigation";
import { RoomStage } from "./RoomStage";
import { SpeakerControlPanel } from "./SpeakerControlPanel";
import { RoomMiniMap } from "./RoomMiniMap";
import { FeatureToolbar, ToolbarMode } from "./FeatureToolbar";
import { HeroCTAs } from "./HeroCTAs";
import { SpeakerInspectorModal } from "./SpeakerInspectorModal";
import { MobileShowroomUI } from "./MobileShowroomUI";

interface HeroShowroomProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  onExploreSpace: () => void;
  onBookDemo: (room: RoomId) => void;
}

export function HeroShowroom({
  activeRoom,
  onSelectRoom,
  onExploreSpace,
  onBookDemo,
}: HeroShowroomProps) {
  const room = ROOMS[activeRoom];
  const heroRef = useRef<HTMLElement>(null);

  const [frontEnabled, setFrontEnabled] = useState(true);
  const [surroundEnabled, setSurroundEnabled] = useState(true);
  const [subwooferEnabled, setSubwooferEnabled] = useState(true);
  const [soundZoneView, setSoundZoneView] = useState(true);
  const [activePresetId, setActivePresetId] = useState(room.presets[0].id);
  const [zoneScale, setZoneScale] = useState(room.presets[0].zoneScale);

  const [activeMode, setActiveMode] = useState<ToolbarMode>("explore");
  const [viewOffset, setViewOffset] = useState({ x: 0, y: 0 });
  const [customPositions, setCustomPositions] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [focusedSpeakerId, setFocusedSpeakerId] = useState<string | null>(null);
  const [inspectedSpeaker, setInspectedSpeaker] = useState<SpeakerNode | null>(
    null
  );
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpenSpeaker3D = useCallback((speaker: SpeakerNode) => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    setFocusedSpeakerId(speaker.id);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setInspectedSpeaker(speaker);
      return;
    }
    transitionTimerRef.current = setTimeout(() => {
      setInspectedSpeaker(speaker);
    }, 440);
  }, []);

  const handleCloseSpeaker3D = useCallback(() => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    setInspectedSpeaker(null);
    setFocusedSpeakerId(null);
  }, []);

  // Section 01 entrance choreography (gradual headline + room scale + progressive speakers)
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-headline-line", {
        x: (i) => (i % 2 === 0 ? -34 : 34),
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });
      gsap.from(".hero-speaker-node", {
        scale: 0.6,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.25,
        ease: "back.out(1.4)",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSelectRoom = useCallback(
    (nextRoom: RoomId) => {
      onSelectRoom(nextRoom);
      const nextPreset = ROOMS[nextRoom].presets[0];
      setActivePresetId(nextPreset.id);
      setFrontEnabled(nextPreset.front);
      setSurroundEnabled(nextPreset.surround);
      setSubwooferEnabled(nextPreset.subwoofer);
      setZoneScale(nextPreset.zoneScale);
      setViewOffset({ x: 0, y: 0 });
    },
    [onSelectRoom]
  );

  const handleSelectPreset = useCallback(
    (presetId: string) => {
      const preset = room.presets.find((p) => p.id === presetId);
      if (!preset) return;
      setActivePresetId(preset.id);
      setFrontEnabled(preset.front);
      setSurroundEnabled(preset.surround);
      setSubwooferEnabled(preset.subwoofer);
      setZoneScale(preset.zoneScale);
    },
    [room.presets]
  );

  const handleNudgeView = useCallback((dx: number, dy: number) => {
    setViewOffset((prev) => ({
      x: Math.max(-28, Math.min(28, prev.x + dx)),
      y: Math.max(-16, Math.min(16, prev.y + dy)),
    }));
  }, []);

  const handleSwipeRoom = useCallback(
    (direction: "prev" | "next") => {
      const idx = ROOM_ORDER.indexOf(activeRoom);
      const nextIdx =
        direction === "next"
          ? (idx + 1) % ROOM_ORDER.length
          : (idx - 1 + ROOM_ORDER.length) % ROOM_ORDER.length;
      handleSelectRoom(ROOM_ORDER[nextIdx]);
    },
    [activeRoom, handleSelectRoom]
  );

  const handleSelectMode = useCallback((mode: ToolbarMode) => {
    setActiveMode(mode);
    if (mode === "zones") {
      setSoundZoneView(true);
    }
  }, []);

  const handleMoveSpeaker = useCallback(
    (speakerId: string, x: number, y: number) => {
      setCustomPositions((prev) => ({ ...prev, [speakerId]: { x, y } }));
    },
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "SELECT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        inspectedSpeaker
      ) {
        return;
      }
      if (e.key === "Escape" && activeMode === "recommendations") {
        setActiveMode("explore");
      }
      if (e.key === "ArrowRight") handleSwipeRoom("next");
      if (e.key === "ArrowLeft") handleSwipeRoom("prev");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSwipeRoom, inspectedSpeaker, activeMode]);

  return (
    <section
      ref={heroRef}
      aria-label="Section 01 — Enter the Experience"
      className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#F7F5F0]"
    >
      <RoomStage
        room={room}
        frontEnabled={frontEnabled}
        surroundEnabled={surroundEnabled}
        subwooferEnabled={subwooferEnabled}
        soundZoneView={soundZoneView}
        zoneScale={zoneScale}
        activeMode={activeMode}
        viewOffset={viewOffset}
        onDragView={handleNudgeView}
        onSwipeRoom={handleSwipeRoom}
        customPositions={customPositions}
        focusedSpeakerId={focusedSpeakerId}
        onMoveSpeaker={handleMoveSpeaker}
        onInspectSpeaker={handleOpenSpeaker3D}
      />

      <TopNavigation activeRoom={activeRoom} onSelectRoom={handleSelectRoom} />

      <MobileShowroomUI
        activeRoom={activeRoom}
        onSelectRoom={handleSelectRoom}
        frontEnabled={frontEnabled}
        surroundEnabled={surroundEnabled}
        subwooferEnabled={subwooferEnabled}
        soundZoneView={soundZoneView}
        presets={room.presets}
        activePresetId={activePresetId}
        onToggleFront={() => setFrontEnabled((v) => !v)}
        onToggleSurround={() => setSurroundEnabled((v) => !v)}
        onToggleSubwoofer={() => setSubwooferEnabled((v) => !v)}
        onToggleSoundZone={() => setSoundZoneView((v) => !v)}
        onSelectPreset={handleSelectPreset}
        onBookDemo={() => onBookDemo(activeRoom)}
      />

      <div className="pointer-events-none absolute right-6 top-20 z-20 xl:right-10">
        <SpeakerControlPanel
          roomName={room.name}
          frontEnabled={frontEnabled}
          surroundEnabled={surroundEnabled}
          subwooferEnabled={subwooferEnabled}
          soundZoneView={soundZoneView}
          presets={room.presets}
          activePresetId={activePresetId}
          onToggleFront={() => setFrontEnabled((v) => !v)}
          onToggleSurround={() => setSurroundEnabled((v) => !v)}
          onToggleSubwoofer={() => setSubwooferEnabled((v) => !v)}
          onToggleSoundZone={() => setSoundZoneView((v) => !v)}
          onSelectPreset={handleSelectPreset}
        />
      </div>

      {/* Bottom Overlay Row */}
      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-20 flex flex-col justify-between gap-4 px-5 lg:bottom-6 lg:flex-row lg:items-end lg:px-6 xl:px-10">
        <div className="flex items-end gap-4">
          <RoomMiniMap
            room={room}
            frontEnabled={frontEnabled}
            surroundEnabled={surroundEnabled}
            subwooferEnabled={subwooferEnabled}
            soundZoneView={soundZoneView}
            onSelectSpeaker={(id) => {
              const found = room.speakers.find((s) => s.id === id);
              if (found) handleOpenSpeaker3D(found);
            }}
          />

          <div className="max-w-[360px] xl:max-w-[440px]">
            <h1 className="typo-hero text-[#242424]">
              {room.headlineLines.map((line) => (
                <span key={line} className="hero-headline-line block uppercase">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-2 max-w-[380px] text-[13px] leading-relaxed text-[#57534E]">
              {room.description}
            </p>
            <p className="mt-1 hidden max-w-[420px] text-[11px] text-[#77736C] sm:block">
              Discover premium home audio systems, home theatre solutions and
              professional audio installation services in Tirupur and
              Coimbatore.
            </p>
          </div>
        </div>

        <FeatureToolbar
          activeMode={activeMode}
          onSelectMode={handleSelectMode}
          onNudgeView={handleNudgeView}
          onResetView={() => setViewOffset({ x: 0, y: 0 })}
          recommendations={room.recommendations}
          activePresetId={activePresetId}
          onApplyRecommendation={handleSelectPreset}
        />

        <div className="hidden lg:block">
          <HeroCTAs
            onExploreSpace={onExploreSpace}
            onBookDemo={() => onBookDemo(activeRoom)}
          />
        </div>
      </div>

      <SpeakerInspectorModal
        key={inspectedSpeaker?.id ?? "none"}
        speaker={inspectedSpeaker}
        roomName={room.name}
        onClose={handleCloseSpeaker3D}
        onEnquire={() => {
          handleCloseSpeaker3D();
          onBookDemo(activeRoom);
        }}
      />
    </section>
  );
}
