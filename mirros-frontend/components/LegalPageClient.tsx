"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LegalContentSection } from "@/components/sections/legal/LegalContentSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { LegalPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface LegalPageClientProps {
  site: SiteContent;
  legal: LegalPageContent;
}

export function LegalPageClient({ site, legal }: LegalPageClientProps) {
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
    <div className="min-h-screen w-full bg-surface-page text-ink-primary flex flex-col">
      <SiteHeader content={site.header} tone="dark" />
      <main className="flex-1">
        <Breadcrumb
          items={
            legal.breadcrumbs?.length
              ? legal.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: legal.title, href: `/${legal.slug}` },
                ]
          }
        />
        <LegalContentSection content={legal} />
      </main>
      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
