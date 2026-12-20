"use client";

import React, { useState, useCallback } from "react";
import { RoomId } from "@/data/rooms";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SplashSessionController } from "@/components/splash/SplashSessionController";
import { HeroShowroom } from "@/components/hero/HeroShowroom";
import { SoundChangesEverything } from "@/components/sections/SoundChangesEverything";
import { ExploreAudioWorld } from "@/components/sections/ExploreAudioWorld";
import { SoundSurroundsYou } from "@/components/sections/SoundSurroundsYou";
import { DiscoverSolutions } from "@/components/sections/DiscoverSolutions";
import { LocalDiscoverySection } from "@/components/sections/LocalDiscoverySection";
import { SmartHomeIntegration } from "@/components/sections/SmartHomeIntegration";
import { ProfessionalInstallation } from "@/components/sections/ProfessionalInstallation";
import { ExperienceYourself } from "@/components/sections/ExperienceYourself";
import { Testimonials } from "@/components/sections/Testimonials";
import { DemoBooking } from "@/components/sections/DemoBooking";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const [activeRoom, setActiveRoom] = useState<RoomId>("living-room");
  const [replaySignal, setReplaySignal] = useState(0);

  const scrollToExplore = useCallback(() => {
    const el = document.getElementById("explore-rooms");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToBooking = useCallback((room?: RoomId) => {
    if (room) setActiveRoom(room);
    const el = document.getElementById("demo-booking");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const jumpToRoomHero = useCallback((room: RoomId) => {
    setActiveRoom(room);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main className="relative min-h-screen bg-[#F7F5F0] text-[#242424]">
      <SplashSessionController replaySignal={replaySignal} />
      <CustomCursor />

      <HeroShowroom
        activeRoom={activeRoom}
        onSelectRoom={setActiveRoom}
        onExploreSpace={scrollToExplore}
        onBookDemo={(room) => scrollToBooking(room)}
      />

      <SoundChangesEverything />

      <ExploreAudioWorld
        activeRoom={activeRoom}
        onJumpToRoom={jumpToRoomHero}
      />

      <DiscoverSolutions onBookDemo={() => scrollToBooking()} />

      <SoundSurroundsYou />

      <LocalDiscoverySection />

      <SmartHomeIntegration />

      <ProfessionalInstallation />

      <ExperienceYourself onBookDemo={() => scrollToBooking()} />

      <Testimonials />

      <DemoBooking selectedRoom={activeRoom} />

      <Footer
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          setReplaySignal((n) => n + 1);
        }}
      />
    </main>
  );
}
