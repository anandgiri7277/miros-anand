"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { PressMediaFeedSection } from "@/components/sections/press-media/PressMediaFeedSection";
import { PressMediaHeroSection } from "@/components/sections/press-media/PressMediaHeroSection";
import { PressReachOutSection } from "@/components/sections/press-media/PressReachOutSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { PressMediaPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface PressMediaClientProps {
  site: SiteContent;
  pressMedia: PressMediaPageContent;
}

export function PressMediaClient({ site, pressMedia }: PressMediaClientProps) {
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
      <main>
        <PressMediaHeroSection header={site.header} hero={pressMedia.hero} />
        <Breadcrumb
          items={
            pressMedia.breadcrumbs?.length
              ? pressMedia.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Press & Media", href: "/press-media" },
                ]
          }
        />
        <PressMediaFeedSection content={pressMedia} />
        <PressReachOutSection content={pressMedia.contactCard} />
        <CtaBannerSection content={pressMedia.ctaBanner} />
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
