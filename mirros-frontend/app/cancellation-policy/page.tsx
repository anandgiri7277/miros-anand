import type { Metadata } from "next";
import { LegalPageClient } from "@/components/LegalPageClient";
import { getLegalPageContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("cancellation-policy");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/cancellation-policy",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/cancellation-policy",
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

export default async function CancellationPolicyPage() {
  const [site, legal] = await Promise.all([
    getSiteContent(),
    getLegalPageContent("cancellation-policy"),
  ]);

  return <LegalPageClient site={site} legal={legal} />;
}
