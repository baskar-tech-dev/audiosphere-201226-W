"use client";

import React, { useEffect, useState } from "react";
import { SplashScreen } from "./SplashScreen";

const SESSION_KEY = "audiosphere_intro_seen";

interface SplashSessionControllerProps {
  replaySignal: number;
}

export function SplashSessionController({
  replaySignal,
}: SplashSessionControllerProps) {
  // Start visible on first client paint unless skipped in sessionStorage after mount
  const [showSplash, setShowSplash] = useState(true);
  const [checkedSession, setCheckedSession] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forceIntro = params.get("intro") === "1";
    const skipIntro = params.get("skipIntro") === "1";
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";

    const id = requestAnimationFrame(() => {
      if (skipIntro || (alreadySeen && !forceIntro)) {
        setShowSplash(false);
      } else {
        setShowSplash(true);
      }
      setCheckedSession(true);
    });

    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (replaySignal > 0) {
      const id = requestAnimationFrame(() => setShowSplash(true));
      return () => cancelAnimationFrame(id);
    }
  }, [replaySignal]);

  const handleComplete = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing
    }
    setShowSplash(false);
  };

  if (!showSplash && checkedSession) return null;

  return <SplashScreen onComplete={handleComplete} />;
}
