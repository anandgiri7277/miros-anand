import type { Metadata } from "next";
import { ContactUsClient } from "@/components/ContactUsClient";
import { getContactUsContent, getSeoMetadata, getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoMetadata("contact-us");

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: "/contact-us",
    },
    openGraph: {
      title: `${seo.title} | ${seo.siteName}`,
      description: seo.description,
      url: "/contact-us",
      images: [
        {
          url: seo.ogImage,
          width: 1920,
          height: 550,
          alt: `${seo.siteName} — ${seo.title}`,
        },
      ],
    },
  };
}

export default async function ContactUsPage() {
  const [site, contact] = await Promise.all([getSiteContent(), getContactUsContent()]);

  return <ContactUsClient site={site} contact={contact} />;
}
