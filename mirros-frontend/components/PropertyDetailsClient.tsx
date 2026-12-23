"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PropertyCtaSection } from "@/components/sections/property-details/PropertyCtaSection";
import { PropertyDestinationSection } from "@/components/sections/property-details/PropertyDestinationSection";
import { PropertyExperiencesSection } from "@/components/sections/property-details/PropertyExperiencesSection";
import { PropertyFaqSection } from "@/components/sections/property-details/PropertyFaqSection";
import { PropertyGallerySection } from "@/components/sections/property-details/PropertyGallerySection";
import { PropertyHeroSection } from "@/components/sections/property-details/PropertyHeroSection";
import { PropertyIntroSection } from "@/components/sections/property-details/PropertyIntroSection";
import { PropertyLocationSection } from "@/components/sections/property-details/PropertyLocationSection";
import { PropertyOffersSection } from "@/components/sections/property-details/PropertyOffersSection";
import { PropertyRoomsSection } from "@/components/sections/property-details/PropertyRoomsSection";
import { PropertyStickyNav } from "@/components/sections/property-details/PropertyStickyNav";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { PropertyDetailsPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface PropertyDetailsClientProps {
  site: SiteContent;
  property: PropertyDetailsPageContent;
}

export function PropertyDetailsClient({ site, property }: PropertyDetailsClientProps) {
  const [cookieOpen, setCookieOpen] = useState(false);

  const handleConsent = useCallback((choice: "accepted" | "denied" | "dismissed") => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
    setCookieOpen(false);
  }, []);

  return (
    <div className="min-h-screen w-full bg-surface-page text-ink-primary">
      <main id="main-content">
        <PropertyHeroSection
          header={site.header}
          hero={property.hero}
          bookingBar={property.bookingBar}
        />
        <Breadcrumb
          items={
            property.breadcrumbs?.length
              ? property.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: property.hero.propertyName, href: `/properties/${property.slug}` },
                ]
          }
        />
        <PropertyStickyNav tabs={property.sectionTabs} />
        <PropertyIntroSection intro={property.intro} />
        <PropertyRoomsSection roomsSection={property.roomsSection} />
        <PropertyOffersSection offersSection={property.offersSection} />
        <PropertyExperiencesSection experiencesSection={property.experiencesSection} />
        <PropertyGallerySection gallerySection={property.gallerySection} />
        <PropertyLocationSection locationSection={property.locationSection} />
        <PropertyDestinationSection destinationStory={property.destinationStory} />
        <PropertyFaqSection
          eyebrow={property.faqSection.eyebrow}
          heading={property.faqSection.heading}
          headingTag={property.faqSection.headingTag}
          items={property.faqSection.items}
        />
        <PropertyCtaSection ctaBanner={property.ctaBanner} />
      </main>
      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
