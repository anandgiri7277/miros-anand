import type { Metadata } from "next";
import { OurStoryClient } from "@/components/OurStoryClient";
import { getOurStoryContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("our-story");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/our-story",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/our-story",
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

export default async function OurStoryPage() {
  const [site, story] = await Promise.all([getSiteContent(), getOurStoryContent()]);

  return <OurStoryClient site={site} story={story} />;
}
