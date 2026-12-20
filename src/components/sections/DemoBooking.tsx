"use client";

import React, { useState } from "react";
import { CalendarCheck2, CheckCircle2, MessageCircle } from "lucide-react";
import { ROOM_ORDER, ROOMS, RoomId } from "@/data/rooms";

export function DemoBooking({ selectedRoom }: { selectedRoom: RoomId }) {
  const [roomOverride, setRoomOverride] = useState<{
    base: RoomId;
    chosen: RoomId;
  } | null>(null);
  const room =
    roomOverride && roomOverride.base === selectedRoom
      ? roomOverride.chosen
      : selectedRoom;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [stage, setStage] = useState("Existing Home Upgrade");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="demo-booking"
      className="border-t border-[#E8E3DA] bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5 lg:items-center">
        <div className="lg:col-span-2">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C69B50] uppercase">
            06 • Private Consultation
          </span>
          <h2 className="typo-section mt-3 text-[#242424]">
            YOUR SPACE.
            <span className="block text-[#C69B50]">YOUR SOUND.</span>
            YOUR WAY.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
            Tell us about your room, lifestyle and listening preferences. Our
            team can help you explore an audio experience that fits your space.
          </p>

          <a
            href={`https://wa.me/919894389653?text=${encodeURIComponent(
              `Hi AudioSphere, I'd like to enquire about an audio experience for my ${ROOMS[room].name}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-5 py-2.5 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50] hover:bg-white"
          >
            <MessageCircle className="h-4 w-4 text-[#C69B50]" />
            Enquire on WhatsApp
          </a>
        </div>

        <div className="rounded-3xl border border-[#E8E3DA] bg-[#F7F5F0] p-6 shadow-xs sm:p-8 lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#C69B50]" />
              <h3 className="mt-4 text-xl font-semibold text-[#242424]">
                Personal Demo Confirmed
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#77736C]">
                Thank you, {name}. Our acoustic specialist will reach out via{" "}
                {contact} with available slots for your{" "}
                <span className="font-semibold text-[#C69B50]">
                  {ROOMS[room].name}
                </span>{" "}
                consultation.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-[#E8E3DA] bg-white px-5 py-2 text-xs font-medium text-[#242424] hover:border-[#C69B50]"
              >
                Book Another Room
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#77736C]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[#E8E3DA] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#B0ABA2] outline-none focus:border-[#C69B50]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#77736C]">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="alex@studio.com"
                    className="w-full rounded-xl border border-[#E8E3DA] bg-white px-3.5 py-2.5 text-sm text-[#242424] placeholder:text-[#B0ABA2] outline-none focus:border-[#C69B50]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#77736C]">
                    Primary Room Focus
                  </label>
                  <select
                    value={room}
                    onChange={(e) =>
                      setRoomOverride({
                        base: selectedRoom,
                        chosen: e.target.value as RoomId,
                      })
                    }
                    className="w-full rounded-xl border border-[#E8E3DA] bg-white px-3.5 py-2.5 text-sm text-[#242424] outline-none focus:border-[#C69B50]"
                  >
                    {ROOM_ORDER.map((r) => (
                      <option key={r} value={r}>
                        {ROOMS[r].name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#77736C]">
                    Project Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="w-full rounded-xl border border-[#E8E3DA] bg-white px-3.5 py-2.5 text-sm text-[#242424] outline-none focus:border-[#C69B50]"
                  >
                    <option>Existing Home Upgrade</option>
                    <option>New Build / Architectural Plan</option>
                    <option>Interior Renovation</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                data-magnetic
                data-cursor-label="BOOK"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#C69B50] py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(198,155,80,0.35)] transition hover:bg-[#B48940]"
              >
                <CalendarCheck2 className="h-4 w-4" />
                Book Your Personal Demo
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
