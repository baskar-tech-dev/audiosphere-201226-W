import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PRODUCT_CATEGORIES, getCategoryBySlug } from "@/data/products";
import { ROOMS } from "@/data/rooms";
import { SubpageHeader } from "@/components/seo/SubpageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical: `/products/${category.slug}` },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      images: [category.image, "/images/og-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle,
      description: category.seoDescription,
      images: [category.image],
    },
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#242424]">
      <SubpageHeader />

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/?skipIntro=1" },
            { label: "Products", href: "/products/floorstanding-speakers" },
            { label: category.name, href: `/products/${category.slug}` },
          ]}
        />

        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C69B50] uppercase">
              Product Category
            </span>
            <h1 className="typo-section mt-3 text-[#242424]">{category.name}</h1>
            <p className="typo-lead mt-5 text-[#77736C]">{category.intro}</p>
            <p className="mt-4 rounded-2xl border border-[#E8E3DA] bg-white p-4 text-xs leading-relaxed text-[#57534E]">
              <strong className="text-[#242424]">Application Note:</strong>{" "}
              {category.comparisonNote}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white lg:col-span-5">
            <img
              src={category.image}
              alt={category.name}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </section>

        {/* Product Listings */}
        <section className="mt-16 border-t border-[#E8E3DA] pt-12">
          <h2 className="text-2xl font-semibold text-[#242424]">
            Available {category.name}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product) => (
              <article
                key={product.slug}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="overflow-hidden rounded-2xl border border-[#E8E3DA]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-[10.5px] font-semibold tracking-wider text-[#C69B50] uppercase">
                    {product.manufacturer}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#242424]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#77736C]">
                    {product.summary}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F7F5F0] p-3 font-mono text-[11px]">
                    <div>
                      <span className="block text-[9px] text-[#77736C] uppercase">
                        Power
                      </span>
                      <span className="font-semibold text-[#242424]">
                        {product.power}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-[#77736C] uppercase">
                        Response
                      </span>
                      <span className="font-semibold text-[#242424]">
                        {product.frequency}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {product.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-1.5 text-xs text-[#57534E]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69B50]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E8E3DA] pt-4">
                  <div className="flex flex-wrap gap-1">
                    {product.compatibleRooms.slice(0, 2).map((rId) => (
                      <Link
                        key={rId}
                        href={`/audio-solutions/${rId}`}
                        className="rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[10px] font-medium text-[#77736C] hover:text-[#242424]"
                      >
                        {ROOMS[rId].shortName}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/products/${category.slug}/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C69B50] hover:text-[#242424]"
                  >
                    <span>View Specs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Cross-category navigation */}
        <section className="mt-16 border-t border-[#E8E3DA] pt-10">
          <h2 className="text-lg font-semibold text-[#242424]">
            Browse All Audio Categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/products/${c.slug}`}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  c.slug === category.slug
                    ? "bg-[#C69B50] text-white"
                    : "border border-[#E8E3DA] bg-white text-[#242424] hover:border-[#C69B50]"
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
