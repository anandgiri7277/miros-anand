import type { Metadata } from "next";
import { OffersClient } from "@/components/OffersClient";
import { getOffersContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("offers");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/offers",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/offers",
      images: [
        {
          url: seo.ogImage,
          width: 1264,
          height: 848,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function OffersPage() {
  const [site, offers] = await Promise.all([getSiteContent(), getOffersContent()]);

  return <OffersClient site={site} offers={offers} />;
}
