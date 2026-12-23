import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyDetailsClient } from "@/components/PropertyDetailsClient";
import { getAllProperties, getPropertyBySlug, getSiteContent } from "@/lib/content";

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const properties = await getAllProperties();
  return properties.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: property.seo.title,
    description: property.seo.description,
    keywords: property.seo.keywords,
    alternates: {
      canonical: `/properties/${property.slug}`,
    },
    openGraph: {
      title: `${property.seo.title} | ${property.seo.siteName}`,
      description: property.seo.description,
      url: `/properties/${property.slug}`,
      images: [
        {
          url: property.seo.ogImage,
          width: property.hero.primaryImage.width,
          height: property.hero.primaryImage.height,
          alt: property.hero.primaryImage.alt,
        },
      ],
    },
  };
}

export default async function PropertyDetailsPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const [site, property] = await Promise.all([getSiteContent(), getPropertyBySlug(slug)]);

  if (!property) {
    notFound();
  }

  return <PropertyDetailsClient site={site} property={property} />;
}
