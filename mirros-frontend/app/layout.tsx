import type { Metadata } from "next";
import { bodoniFont, playfairFont, secondaryFont } from "@/app/fonts";
import { UtmTracker } from "@/components/analytics/UtmTracker";
import { getSiteContent } from "@/lib/content";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://miroshospitality.com";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: site.seo.title,
      template: `%s | ${site.seo.siteName}`,
    },
    description: site.seo.description,
    keywords: site.seo.keywords,
    openGraph: {
      type: "website",
      siteName: site.seo.siteName,
      title: site.seo.title,
      description: site.seo.description,
      images: [
        {
          url: site.seo.ogImage,
          width: 1200,
          height: 630,
          alt: site.seo.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.title,
      description: site.seo.description,
      images: [site.seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${secondaryFont.variable} ${bodoniFont.variable} ${playfairFont.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/mao3lwd.css" />
      </head>
      <body className="antialiased font-secondary">
        <UtmTracker />
        {children}
      </body>
    </html>
  );
}
