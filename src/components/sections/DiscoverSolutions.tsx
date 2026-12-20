"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { ArrowUpRight, Check, Rotate3d } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { ProceduralSpeakerMesh } from "@/components/hero/SpeakerInspectorModal";

export function DiscoverSolutions({
  onBookDemo,
}: {
  onBookDemo: () => void;
}) {
  const [selectedSlug, setSelectedSlug] = useState(PRODUCT_CATEGORIES[0].slug);
  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.slug === selectedSlug) ??
    PRODUCT_CATEGORIES[0];
  const featuredProduct = activeCategory.products[0];

  return (
    <section
      id="discover-speakers"
      className="border-t border-[#E8E3DA] bg-[#F7F5F0] px-6 py-24 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C69B50] uppercase">
              03 • Product Discovery
            </span>
            <h2 className="typo-section mt-3 text-[#242424]">
              ENGINEERED
              <span className="block text-[#C69B50]">FOR EVERY</span>
              BEAT.
            </h2>
          </div>
          <p className="typo-lead max-w-md text-[#77736C]">
            Explore seven architectural audio categories—rotate the 3D
            instrument or open any category page for full specifications.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive 3D Product Studio */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E3DA] bg-gradient-to-b from-white to-[#EFECE4] p-6 shadow-[0_20px_50px_rgba(36,36,36,0.06)] lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#C69B50]/35 bg-[#C69B50]/12 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#9A7430] uppercase">
                {activeCategory.name}
              </span>
              <span className="font-mono text-xs text-[#77736C]">
                {featuredProduct.power}
              </span>
            </div>

            <div className="relative my-2 h-72 w-full sm:h-80">
              <Canvas camera={{ position: [2.2, 1.3, 2.9], fov: 42 }}>
                <ambientLight intensity={1.0} />
                <spotLight
                  position={[4, 6, 4]}
                  angle={0.4}
                  penumbra={0.8}
                  intensity={2.1}
                  color="#FFF9EE"
                />
                <pointLight
                  position={[-3, 1, 2]}
                  intensity={0.85}
                  color="#C69B50"
                />
                <ProceduralSpeakerMesh driverType={activeCategory.driverType} />
                <ContactShadows
                  position={[0, -1.25, 0]}
                  opacity={0.32}
                  scale={6}
                  blur={2.4}
                />
                <Environment preset="apartment" />
                <OrbitControls enableZoom={false} enablePan={false} />
              </Canvas>

              <div className="luxury-pill pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-medium text-[#242424]">
                <Rotate3d className="h-3.5 w-3.5 text-[#C69B50]" />
                <span>Drag to rotate 3D model</span>
              </div>
            </div>

            <div className="border-t border-[#E8E3DA] pt-4">
              <h3 className="text-xl font-semibold text-[#242424]">
                {featuredProduct.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#77736C]">
                {featuredProduct.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/products/${activeCategory.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C69B50] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#B48940]"
                >
                  <span>Explore {activeCategory.shortLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  data-magnetic
                  onClick={onBookDemo}
                  className="inline-flex items-center rounded-full bg-[#242424] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3A3834]"
                >
                  Book Audition
                </button>
              </div>
            </div>
          </div>

          {/* 7-Category Discovery Rail */}
          <div className="space-y-3 lg:col-span-7">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = cat.slug === selectedSlug;
              const first = cat.products[0];
              return (
                <div
                  key={cat.slug}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center ${
                    isSelected
                      ? "border-[#C69B50] bg-white shadow-[0_12px_32px_rgba(198,155,80,0.14)]"
                      : "border-[#E8E3DA] bg-white/75 hover:border-[#C69B50]/60 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(cat.slug)}
                    className="flex flex-1 items-center gap-4 text-left"
                  >
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E8E3DA]">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-[#242424]">
                          {cat.name}
                        </h3>
                        {first?.dolbyAtmos && (
                          <span className="rounded-full bg-[#F7F5F0] px-2 py-0.5 text-[9.5px] font-semibold text-[#9A7430]">
                            Atmos Ready
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#77736C]">
                        {cat.intro}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[10.5px] text-[#77736C]">
                        <Check className="h-3 w-3 text-[#C69B50]" />
                        <span>{first?.frequency}</span>
                      </div>
                    </div>
                  </button>

                  <Link
                    href={`/products/${cat.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-3.5 py-2 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50] hover:bg-white"
                  >
                    <span>View Category</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C69B50]" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
