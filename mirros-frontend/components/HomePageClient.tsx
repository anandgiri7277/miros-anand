"use client";

import { useCallback, useEffect, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";
import { ExclusiveOffersSection } from "@/components/sections/ExclusiveOffersSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PressTickerSection } from "@/components/sections/PressTickerSection";
import { ReelsSection } from "@/components/sections/ReelsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StayPillarsSection } from "@/components/sections/StayPillarsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import type { HomePageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface HomePageClientProps {
  site: SiteContent;
  home: HomePageContent;
}

export function HomePageClient({ site, home }: HomePageClientProps) {
  const [cookieOpen, setCookieOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setCookieOpen(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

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
      <main>
        <HeroSection header={site.header} hero={home.hero} />
        <DestinationsSection content={home.destinations} />
        <StayPillarsSection content={home.stayPillars} />
        <ServicesSection content={home.services} />
        <ExperiencesSection content={home.experiences} />
        <ReelsSection content={home.reels} />
        <ExclusiveOffersSection content={home.offers} />
        <TestimonialsSection content={home.testimonials} />
        <PressTickerSection content={home.pressTicker} />
        <CtaBannerSection content={home.ctaBanner} />
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
