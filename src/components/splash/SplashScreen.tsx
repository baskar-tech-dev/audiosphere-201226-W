"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";
import { SoundWaveAnimation } from "./SoundWaveAnimation";
import { AudioSphereLogoReveal } from "./AudioSphereLogoReveal";
import { BrandTaglineReveal } from "./BrandTaglineReveal";
import { HomepageRevealTransition } from "./HomepageRevealTransition";

interface SplashScreenProps {
  onComplete: () => void;
}

function playWarmHarmonicChord(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [261.63, 329.63, 392.0, 523.25]; // Warm Cmaj7 chord

    const scheduleNotes = () => {
      const start = ctx.currentTime;
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start + i * 0.06);

        gain.gain.setValueAtTime(0.0001, start + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.035, start + i * 0.06 + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + i * 0.06 + 1.8);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start + i * 0.06);
        osc.stop(start + i * 0.06 + 1.9);
      });
    };

    if (ctx.state === "running") {
      scheduleNotes();
    } else {
      ctx
        .resume()
        .then(() => {
          if (ctx.state === "running") scheduleNotes();
        })
        .catch(() => {});
    }

    // If browser autoplay policy keeps AudioContext suspended until first gesture
    if (ctx.state === "suspended" && now >= 0) {
      const unlock = () => {
        ctx
          .resume()
          .then(() => {
            if (ctx.state === "running") scheduleNotes();
          })
          .catch(() => {});
        window.removeEventListener("pointerdown", unlock);
        window.removeEventListener("keydown", unlock);
      };
      window.addEventListener("pointerdown", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    }

    return ctx;
  } catch {
    return null;
  }
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Preload critical hero environment image immediately
    let heroReady = false;
    const img = new window.Image();
    img.src = "/images/rooms/living-room.jpg";
    if (img.complete) {
      heroReady = true;
    } else {
      img.onload = () => {
        heroReady = true;
      };
      img.onerror = () => {
        heroReady = true;
      };
    }

    if (reduced) {
      const timer = setTimeout(finishIntro, 350);
      return () => clearTimeout(timer);
    }

    // Attempt warm harmonic chime immediately (sound enabled by default)
    playWarmHarmonicChord();

    const ctx = gsap.context(() => {
      gsap.set(".splash-pulse-dot", { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(".splash-ring", {
        scale: 0.2,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // SCENE 01 (0–500ms): The First Pulse
      tl.to(".splash-pulse-dot", {
        scale: 1.35,
        duration: 0.35,
        ease: "power2.out",
      })
        .to(
          ".splash-ring",
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
          },
          0.08
        )
        // SCENE 02 (500–1300ms): Brand Formation
        .to(
          ".splash-pulse-dot",
          {
            scale: 0.4,
            opacity: 0,
            duration: 0.35,
          },
          0.48
        )
        .fromTo(
          ".splash-brand",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.52
        )
        // SCENE 03 (1300–2100ms): The Sound Signature
        .fromTo(
          ".splash-tagline",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          1.25
        )
        .to(
          ".splash-wave-lines",
          {
            opacity: 1,
            scaleX: 1.06,
            duration: 0.75,
            ease: "power2.out",
          },
          1.3
        )
        // SCENE 04 (2100–2950ms): The World Opens
        .add(() => {
          // Ensure critical hero image is ready or cap wait at 600ms
          const startExit = () => {
            if (completedRef.current || !rootRef.current) return;
            const exitTl = gsap.timeline({
              onComplete: finishIntro,
            });
            exitTl
              .to(".splash-reveal-ring", {
                opacity: 0.7,
                scale: 28,
                duration: 0.75,
                ease: "power2.inOut",
              })
              .to(
                rootRef.current,
                {
                  opacity: 0,
                  scale: 1.04,
                  duration: 0.65,
                  ease: "power2.inOut",
                },
                0.1
              );
          };

          if (heroReady) {
            startExit();
          } else {
            const checkInterval = setInterval(() => {
              if (heroReady) {
                clearInterval(checkInterval);
                startExit();
              }
            }, 50);
            setTimeout(() => {
              clearInterval(checkInterval);
              startExit();
            }, 600);
          }
        }, 2.15);
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playWarmHarmonicChord();
    }
  };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="AudioSphere brand introduction"
      className="fixed inset-0 z-[100] flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[#F7F4ED] px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#282720]"
    >
      {/* Top Utility Row: Optional Sound & Skip */}
      <div className="relative z-10 flex w-full max-w-6xl items-center justify-between">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4D1A7] bg-white/80 px-3 py-1.5 text-[11px] font-medium text-[#898172] transition hover:border-[#C6A15A] hover:text-[#282720]"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#C6A15A]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span>{soundEnabled ? "Sound On" : "Enable Sound"}</span>
        </button>

        <button
          type="button"
          onClick={finishIntro}
          className="rounded-full border border-[#E4D1A7] bg-white/80 px-3.5 py-1.5 text-[11px] font-medium text-[#898172] transition hover:border-[#C6A15A] hover:text-[#282720]"
        >
          Skip Intro
        </button>
      </div>

      {/* Center Sound Sculpture + Brand Reveal */}
      <div className="relative flex flex-1 w-full items-center justify-center">
        <SoundWaveAnimation />
        <div className="relative z-10 flex flex-col items-center">
          <AudioSphereLogoReveal />
          <BrandTaglineReveal />
        </div>
      </div>

      {/* Subtle Bottom Indicator */}
      <div className="relative z-10 text-center">
        <span className="text-[10px] font-medium tracking-[0.24em] text-[#898172]/80 uppercase">
          The Sound Awakening
        </span>
      </div>

      <HomepageRevealTransition />
    </div>
  );
}
