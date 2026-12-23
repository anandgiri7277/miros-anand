import type { Metadata } from "next";
import { LegalPageClient } from "@/components/LegalPageClient";
import { getLegalPageContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("terms-and-conditions");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/terms-and-conditions",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/terms-and-conditions",
      images: [
        {
          url: seo.ogImage,
          width: 1584,
          height: 672,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function TermsAndConditionsPage() {
  const [site, legal] = await Promise.all([
    getSiteContent(),
    getLegalPageContent("terms-and-conditions"),
  ]);

  return <LegalPageClient site={site} legal={legal} />;
}
