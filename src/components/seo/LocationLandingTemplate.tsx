import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import { LocationPageConfig } from "@/data/locations";
import { ROOMS } from "@/data/rooms";
import { getCategoryBySlug } from "@/data/products";
import { SubpageHeader } from "./SubpageHeader";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { Footer } from "@/components/sections/Footer";

export function LocationLandingTemplate({
  config,
}: {
  config: LocationPageConfig;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "AudioSphere",
    description: config.metaDescription,
    url: `https://audiosphere.bizlinkmini.com/${config.slug}`,
    telephone: "+91-9894389653",
    areaServed: [
      { "@type": "City", name: "Tirupur" },
      { "@type": "City", name: "Coimbatore" },
    ],
    serviceType: config.serviceFocus,
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#242424]">
      <JsonLd data={localBusinessSchema} />
      <SubpageHeader />

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/?skipIntro=1" },
            { label: `${config.city} Audio`, href: `/${config.slug}` },
          ]}
        />

        {/* Hero Split */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C69B50]/35 bg-[#C69B50]/12 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#9A7430] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              {config.city} • {config.serviceFocus}
            </span>
            <h1 className="typo-section mt-4 text-[#242424]">{config.h1}</h1>
            <p className="typo-lead mt-5 text-[#77736C]">{config.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/?skipIntro=1#demo-booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#C69B50] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#B48940]"
              >
                <span>Book a Consultation in {config.city}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/919894389653?text=${encodeURIComponent(
                  `Hi AudioSphere, I'd like to enquire about ${config.serviceFocus} in ${config.city}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-white px-5 py-3 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50]"
              >
                <MessageCircle className="h-4 w-4 text-[#C69B50]" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-[0_20px_50px_rgba(36,36,36,0.08)] lg:col-span-6">
            <img
              src={config.heroImage}
              alt={`${config.serviceFocus} in ${config.city}`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </section>

        {/* Service Highlights */}
        <section className="mt-20 border-t border-[#E8E3DA] pt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-[#242424] sm:text-3xl">
            {config.highlightsTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {config.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#E8E3DA] bg-white p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#C69B50]" />
                <h3 className="mt-4 text-lg font-semibold text-[#242424]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Links to Rooms & Product Categories */}
        <section className="mt-20 grid gap-8 border-t border-[#E8E3DA] pt-14 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-7">
            <h2 className="text-xl font-semibold text-[#242424]">
              Recommended Room Solutions
            </h2>
            <p className="mt-2 text-xs text-[#77736C]">
              Explore architectural audio guides tailored for each space in your{" "}
              {config.city} residence.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {config.recommendedRooms.map((rId) => {
                const room = ROOMS[rId];
                return (
                  <Link
                    key={rId}
                    href={`/audio-solutions/${rId}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50]"
                  >
                    <span>{room.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C69B50]" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-7">
            <h2 className="text-xl font-semibold text-[#242424]">
              Recommended Audio Categories
            </h2>
            <p className="mt-2 text-xs text-[#77736C]">
              Browse speaker and amplification categories curated for{" "}
              {config.serviceFocus.toLowerCase()}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {config.recommendedCategories.map((slug) => {
                const cat = getCategoryBySlug(slug);
                if (!cat) return null;
                return (
                  <Link
                    key={slug}
                    href={`/products/${slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50]"
                  >
                    <span>{cat.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C69B50]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-20 border-t border-[#E8E3DA] pt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-[#242424] sm:text-3xl">
            Frequently Asked Questions — {config.city}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {config.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#E8E3DA] bg-white p-6"
              >
                <h3 className="text-base font-semibold text-[#242424]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Contact Banner */}
        <section className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border border-[#E8E3DA] bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-[#242424]">
              Planning an Audio Project in {config.city}?
            </h2>
            <p className="mt-1 text-sm text-[#77736C]">
              Call our team directly or launch the interactive 3D room showroom.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:9894389653"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-5 py-2.5 text-xs font-semibold text-[#242424]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C69B50]" />
              <span>9894389653</span>
            </a>
            <Link
              href="/?skipIntro=1"
              className="rounded-full bg-[#242424] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#C69B50]"
            >
              Open 3D Showroom
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
