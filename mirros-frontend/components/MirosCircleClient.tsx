"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CircleBenefitsSection } from "@/components/sections/miros-circle/CircleBenefitsSection";
import { CircleDestinationsSection } from "@/components/sections/miros-circle/CircleDestinationsSection";
import { CircleFinalCtaSection } from "@/components/sections/miros-circle/CircleFinalCtaSection";
import { CircleHowToBookSection } from "@/components/sections/miros-circle/CircleHowToBookSection";
import { CircleIntroductionSection } from "@/components/sections/miros-circle/CircleIntroductionSection";
import { CircleJoinSection } from "@/components/sections/miros-circle/CircleJoinSection";
import { MirosCircleHeroSection } from "@/components/sections/miros-circle/MirosCircleHeroSection";
import { PropertyFaqSection } from "@/components/sections/property-details/PropertyFaqSection";
import { PropertyStickyNav } from "@/components/sections/property-details/PropertyStickyNav";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { MirosCirclePageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface MirosCircleClientProps {
  site: SiteContent;
  circle: MirosCirclePageContent;
}

export function MirosCircleClient({ site, circle }: MirosCircleClientProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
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
        <MirosCircleHeroSection header={site.header} hero={circle.hero} />
        <Breadcrumb
          items={
            circle.breadcrumbs?.length
              ? circle.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Miros Circle", href: "/miros-circle" },
                ]
          }
        />
        <PropertyStickyNav
          tabs={circle.stickyNav.tabs}
          ctaLabel={circle.stickyNav.ctaLabel}
          onBookClick={() =>
            document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" })
          }
        />
        <CircleIntroductionSection introduction={circle.introduction} />
        <CircleBenefitsSection
          benefits={circle.benefits}
          onSelectTier={(tierName) => setSelectedTier(tierName)}
        />
        {circle.join && <CircleJoinSection join={circle.join} />}
        <CircleHowToBookSection howToBook={circle.howToBook} selectedTierNote={selectedTier} />
        <CircleDestinationsSection destinations={circle.destinations} />
        <PropertyFaqSection
          eyebrow={circle.faq.eyebrow}
          heading={circle.faq.heading}
          headingTag={circle.faq.headingTag}
          items={circle.faq.items}
        />
        <CircleFinalCtaSection finalInvitation={circle.finalInvitation} />
      </main>
      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
