"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeMedia(callback: () => void) {
  const fine = window.matchMedia("(pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", callback);
  reduced.addEventListener("change", callback);
  return () => {
    fine.removeEventListener("change", callback);
    reduced.removeEventListener("change", callback);
  };
}

function getCursorSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeMedia,
    getCursorSnapshot,
    () => false
  );
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;
    let activeMagneticEl: HTMLElement | null = null;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const spotlightCard = target.closest<HTMLElement>("[data-spotlight]");
        if (spotlightCard) {
          const rect = spotlightCard.getBoundingClientRect();
          spotlightCard.style.setProperty(
            "--spotlight-x",
            `${e.clientX - rect.left}px`
          );
          spotlightCard.style.setProperty(
            "--spotlight-y",
            `${e.clientY - rect.top}px`
          );
        }

        const labelEl = target.closest<HTMLElement>("[data-cursor-label]");
        setCursorLabel(labelEl?.dataset.cursorLabel ?? null);

        const interactive = target.closest<HTMLElement>(
          "button, a, select, input, [role='button'], [data-magnetic]"
        );
        setIsHoveringInteractive(Boolean(interactive || labelEl));

        const magneticEl = target.closest<HTMLElement>("[data-magnetic]");
        if (activeMagneticEl && activeMagneticEl !== magneticEl) {
          activeMagneticEl.style.transform = "";
        }
        if (magneticEl) {
          activeMagneticEl = magneticEl;
          const rect = magneticEl.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          magneticEl.style.transform = `translate3d(${relX * 0.14}px, ${relY * 0.18}px, 0)`;
        } else {
          activeMagneticEl = null;
        }
      }
    };

    const onMouseDown = () => {
      setCursorLabel(null);
    };

    const onMouseLeave = () => {
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = "";
        activeMagneticEl = null;
      }
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      {/* Smooth-lerped Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          cursorLabel
            ? "h-16 w-16 border-[#C69B50]/75 bg-white/90 backdrop-blur-sm shadow-[0_8px_24px_rgba(36,36,36,0.12)]"
            : isHoveringInteractive
              ? "h-11 w-11 border-[#C69B50] bg-[#C69B50]/10"
              : "h-8 w-8 border-[#242424]/35 bg-transparent"
        }`}
      >
        {cursorLabel && (
          <span className="text-[9px] font-semibold tracking-[0.16em] text-[#242424] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Subtle Core Dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#242424] transition-[width,height,opacity] duration-150 ${
          cursorLabel ? "h-1.5 w-1.5 opacity-0" : "h-1.5 w-1.5 opacity-100"
        }`}
      />
    </div>
  );
}
