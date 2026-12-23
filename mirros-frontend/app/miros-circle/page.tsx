import type { Metadata } from "next";
import { MirosCircleClient } from "@/components/MirosCircleClient";
import { getMirosCircleContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("miros-circle");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/miros-circle",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/miros-circle",
      images: [
        {
          url: seo.ogImage,
          width: 1536,
          height: 864,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function MirosCirclePage() {
  const [site, circle] = await Promise.all([getSiteContent(), getMirosCircleContent()]);

  return <MirosCircleClient site={site} circle={circle} />;
}
