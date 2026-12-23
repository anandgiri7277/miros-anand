import type { Metadata } from "next";
import { JournalListingClient } from "@/components/JournalListingClient";
import { getJournalContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("journal");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/journal",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/journal",
      images: [
        {
          url: seo.ogImage,
          width: 1376,
          height: 768,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function JournalPage() {
  const [site, journal] = await Promise.all([getSiteContent(), getJournalContent()]);

  return <JournalListingClient site={site} journal={journal} />;
}
