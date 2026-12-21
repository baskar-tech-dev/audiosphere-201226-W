import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { PRODUCT_CATEGORIES, getProductBySlugs } from "@/data/products";
import { ROOMS } from "@/data/rooms";
import { SubpageHeader } from "@/components/seo/SubpageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.flatMap((cat) =>
    cat.products.map((p) => ({ category: cat.slug, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category: catSlug, slug } = await params;
  const found = getProductBySlugs(catSlug, slug);
  if (!found) return {};
  const { category, product } = found;
  return {
    title: `${product.name} — ${category.name}`,
    description: product.summary,
    alternates: { canonical: `/products/${category.slug}/${product.slug}` },
    openGraph: {
      title: `${product.name} | AudioSphere`,
      description: product.summary,
      images: [product.image, "/images/og-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | AudioSphere`,
      description: product.summary,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: catSlug, slug } = await params;
  const found = getProductBySlugs(catSlug, slug);
  if (!found) notFound();

  const { category, product } = found;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    category: category.name,
    brand: {
      "@type": "Brand",
      name: product.manufacturer,
    },
    image: `https://audiosphere.bizlinkmini.com${product.image}`,
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#242424]">
      <JsonLd data={productSchema} />
      <SubpageHeader />

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/?skipIntro=1" },
            { label: category.name, href: `/products/${category.slug}` },
            {
              label: product.name,
              href: `/products/${category.slug}/${product.slug}`,
            },
          ]}
        />

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white lg:col-span-6">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[16/11] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
              {product.manufacturer} • {category.name}
            </span>
            <h1 className="typo-section mt-3 text-[#242424]">{product.name}</h1>
            <p className="typo-lead mt-4 text-[#77736C]">{product.summary}</p>

            <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#E8E3DA] bg-white p-4 font-mono text-xs">
              <div>
                <span className="block text-[9.5px] text-[#77736C] uppercase">
                  Power
                </span>
                <span className="mt-1 block font-semibold text-[#242424]">
                  {product.power}
                </span>
              </div>
              <div>
                <span className="block text-[9.5px] text-[#77736C] uppercase">
                  Frequency
                </span>
                <span className="mt-1 block font-semibold text-[#242424]">
                  {product.frequency}
                </span>
              </div>
              <div>
                <span className="block text-[9.5px] text-[#77736C] uppercase">
                  Dispersion
                </span>
                <span className="mt-1 block font-semibold text-[#242424]">
                  {product.dispersion}
                </span>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-[#242424]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C69B50]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/?skipIntro=1#demo-booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#C69B50] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#B48940]"
              >
                <span>Enquire About {product.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/919894389653?text=${encodeURIComponent(
                  `Hi AudioSphere, I'd like details about ${product.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-white px-5 py-3 text-xs font-semibold text-[#242424] transition hover:border-[#C69B50]"
              >
                <MessageCircle className="h-4 w-4 text-[#C69B50]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Compatible Rooms & Local Service Links */}
        <section className="mt-16 grid gap-8 border-t border-[#E8E3DA] pt-12 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#242424]">
              Compatible Room Environments
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.compatibleRooms.map((rId) => (
                <Link
                  key={rId}
                  href={`/audio-solutions/${rId}`}
                  className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] hover:border-[#C69B50]"
                >
                  {ROOMS[rId].name} →
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E8E3DA] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#242424]">
              Available Installation Regions
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/home-audio-tirupur"
                className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] hover:border-[#C69B50]"
              >
                Tirupur Home Audio →
              </Link>
              <Link
                href="/home-audio-coimbatore"
                className="rounded-full border border-[#E8E3DA] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] hover:border-[#C69B50]"
              >
                Coimbatore Home Audio →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
