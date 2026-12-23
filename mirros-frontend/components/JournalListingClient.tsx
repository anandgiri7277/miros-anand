"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { JournalHeroSection } from "@/components/sections/journal/JournalHeroSection";
import { JournalListingSection } from "@/components/sections/journal/JournalListingSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { JournalPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface JournalListingClientProps {
  site: SiteContent;
  journal: JournalPageContent;
}

export function JournalListingClient({ site, journal }: JournalListingClientProps) {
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
        <JournalHeroSection header={site.header} hero={journal.hero} />
        <Breadcrumb
          items={
            journal.breadcrumbs?.length
              ? journal.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Journal", href: "/journal" },
                ]
          }
        />
        <JournalListingSection content={journal} />
        <CtaBannerSection content={journal.ctaBanner} />
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
