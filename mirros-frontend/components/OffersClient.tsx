"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AllOffersSection } from "@/components/sections/offers/AllOffersSection";
import { FeaturedOffersSection } from "@/components/sections/offers/FeaturedOffersSection";
import { OfferDetailsModal } from "@/components/sections/offers/OfferDetailsModal";
import { OffersHelpStripSection } from "@/components/sections/offers/OffersHelpStripSection";
import { OffersHeroSection } from "@/components/sections/offers/OffersHeroSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { OfferDetailedItem, OffersPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface OffersClientProps {
  site: SiteContent;
  offers: OffersPageContent;
}

export function OffersClient({ site, offers }: OffersClientProps) {
  const [selectedOffer, setSelectedOffer] = useState<OfferDetailedItem | null>(null);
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
        <OffersHeroSection header={site.header} hero={offers.hero} />
        <Breadcrumb
          items={
            offers.breadcrumbs?.length
              ? offers.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Offers", href: "/offers" },
                ]
          }
        />
        <FeaturedOffersSection
          featured={offers.featured}
          onSelectOffer={(offer) => setSelectedOffer(offer)}
        />
        <AllOffersSection
          allOffers={offers.allOffers}
          onSelectOffer={(offer) => setSelectedOffer(offer)}
        />
        <OffersHelpStripSection helpStrip={offers.helpStrip} />
      </main>
      <OfferDetailsModal offer={selectedOffer} onClose={() => setSelectedOffer(null)} />
      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
