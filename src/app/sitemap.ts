import type { MetadataRoute } from "next";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { LOCATION_SLUGS } from "@/data/locations";
import { ROOM_ORDER } from "@/data/rooms";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://audiosphere.bizlinkmini.com";

  const staticHome: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const locationEntries: MetadataRoute.Sitemap = LOCATION_SLUGS.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const roomEntries: MetadataRoute.Sitemap = ROOM_ORDER.map((room) => ({
    url: `${baseUrl}/audio-solutions/${room}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const categoryEntries: MetadataRoute.Sitemap = PRODUCT_CATEGORIES.map(
    (cat) => ({
      url: `${baseUrl}/products/${cat.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const productEntries: MetadataRoute.Sitemap = PRODUCT_CATEGORIES.flatMap(
    (cat) =>
      cat.products.map((p) => ({
        url: `${baseUrl}/products/${cat.slug}/${p.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }))
  );

  return [
    ...staticHome,
    ...locationEntries,
    ...roomEntries,
    ...categoryEntries,
    ...productEntries,
  ];
}
