import type { Metadata } from "next";
import { PressMediaClient } from "@/components/PressMediaClient";
import { getPressMediaContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("press-media");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/press-media",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/press-media",
      images: [
        {
          url: seo.ogImage,
          width: 1024,
          height: 575,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function PressMediaPage() {
  const [site, pressMedia] = await Promise.all([getSiteContent(), getPressMediaContent()]);

  return <PressMediaClient site={site} pressMedia={pressMedia} />;
}
