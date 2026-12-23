import type { Metadata } from "next";
import { LegalPageClient } from "@/components/LegalPageClient";
import { getLegalPageContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("privacy-policy");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/privacy-policy",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/privacy-policy",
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

export default async function PrivacyPolicyPage() {
  const [site, legal] = await Promise.all([
    getSiteContent(),
    getLegalPageContent("privacy-policy"),
  ]);

  return <LegalPageClient site={site} legal={legal} />;
}
