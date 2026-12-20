import type { Metadata } from "next";
import { LOCATION_PAGES } from "@/data/locations";
import { LocationLandingTemplate } from "@/components/seo/LocationLandingTemplate";

const config = LOCATION_PAGES["audio-installation-tirupur"];

export const metadata: Metadata = {
  title: config.seoTitle,
  description: config.metaDescription,
  alternates: { canonical: `/${config.slug}` },
  openGraph: {
    title: config.seoTitle,
    description: config.metaDescription,
    images: [config.heroImage],
  },
};

export default function Page() {
  return <LocationLandingTemplate config={config} />;
}
