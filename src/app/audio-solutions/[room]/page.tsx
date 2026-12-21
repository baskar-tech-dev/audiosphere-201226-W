import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Volume2 } from "lucide-react";
import { ROOM_ORDER, ROOMS, RoomId } from "@/data/rooms";
import { SubpageHeader } from "@/components/seo/SubpageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return ROOM_ORDER.map((room) => ({ room }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ room: string }>;
}): Promise<Metadata> {
  const { room: roomId } = await params;
  const room = ROOMS[roomId as RoomId];
  if (!room) return {};
  return {
    title: room.seoTitle,
    description: room.seoDescription,
    alternates: { canonical: `/audio-solutions/${room.id}` },
    openGraph: {
      title: room.seoTitle,
      description: room.seoDescription,
      images: [room.image, "/images/og-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: room.seoTitle,
      description: room.seoDescription,
      images: [room.image],
    },
  };
}

export default async function RoomSolutionPage({
  params,
}: {
  params: Promise<{ room: string }>;
}) {
  const { room: roomId } = await params;
  const room = ROOMS[roomId as RoomId];
  if (!room) notFound();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#242424]">
      <SubpageHeader />

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/?skipIntro=1" },
            { label: "Room Solutions", href: "/audio-solutions/living-room" },
            { label: room.name, href: `/audio-solutions/${room.id}` },
          ]}
        />

        {/* Full-Screen Editorial Room Visual */}
        <section className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_24px_60px_rgba(36,36,36,0.08)]">
          <div className="relative aspect-[16/9] max-h-[540px] w-full">
            <img
              src={room.image}
              alt={`${room.name} architectural audio interior`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-6 p-7 sm:p-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
                Architectural Room Guide • {room.coverageDb}
              </span>
              <h1 className="typo-section mt-3 text-[#242424]">
                {room.name} Audio Solutions
              </h1>
              <p className="typo-lead mt-4 text-[#77736C]">
                {room.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/?skipIntro=1"
                className="inline-flex items-center gap-2 rounded-full bg-[#C69B50] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#B48940]"
              >
                <span>Open 3D Room</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/?skipIntro=1#demo-booking"
                className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-5 py-3 text-xs font-semibold text-[#242424] hover:border-[#C69B50]"
              >
                Book Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Acoustic Requirements & Installation Notes */}
        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-7">
            <h2 className="text-xl font-semibold text-[#242424]">
              {room.name} Acoustic Requirements
            </h2>
            <ul className="mt-5 space-y-3">
              {room.acousticRequirements.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 text-sm text-[#57534E]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C69B50]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-7">
            <h2 className="text-xl font-semibold text-[#242424]">
              Installation Considerations
            </h2>
            <ul className="mt-5 space-y-3">
              {room.installationNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-sm text-[#57534E]"
                >
                  <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C69B50]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recommended Speaker Configuration */}
        <section className="mt-16 border-t border-[#E8E3DA] pt-12">
          <h2 className="text-2xl font-semibold text-[#242424]">
            Recommended Speaker Configuration ({room.speakers.length} Channels)
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {room.speakers.map((sp) => (
              <div
                key={sp.id}
                className="rounded-2xl border border-[#E8E3DA] bg-white p-5"
              >
                <span className="text-[10px] font-semibold tracking-wider text-[#C69B50] uppercase">
                  {sp.label}
                </span>
                <h3 className="mt-1 text-base font-semibold text-[#242424]">
                  {sp.model}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#77736C]">
                  {sp.power} • {sp.frequency}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  {sp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs + Local Links */}
        <section className="mt-16 grid gap-8 border-t border-[#E8E3DA] pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-[#242424]">
              {room.name} FAQs
            </h2>
            <div className="mt-4 space-y-3">
              {room.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#E8E3DA] bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-[#242424]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#77736C]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-7">
            <h2 className="text-xl font-semibold text-[#242424]">
              Local Installation & Other Rooms
            </h2>
            <p className="mt-2 text-xs text-[#77736C]">
              Connect with our acoustic team in Tirupur or Coimbatore, or
              explore another room environment.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/home-audio-tirupur"
                className="rounded-full bg-[#C69B50] px-4 py-2 text-xs font-semibold text-white"
              >
                Tirupur Solutions
              </Link>
              <Link
                href="/home-audio-coimbatore"
                className="rounded-full bg-[#242424] px-4 py-2 text-xs font-semibold text-white"
              >
                Coimbatore Solutions
              </Link>
              {ROOM_ORDER.filter((r) => r !== room.id).map((r) => (
                <Link
                  key={r}
                  href={`/audio-solutions/${r}`}
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-medium text-[#242424]"
                >
                  {ROOMS[r].name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
