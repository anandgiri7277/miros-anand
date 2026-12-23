"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactFormSection } from "@/components/sections/contact-us/ContactFormSection";
import { ContactHeroSection } from "@/components/sections/contact-us/ContactHeroSection";
import { ContactSidebarSection } from "@/components/sections/contact-us/ContactSidebarSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { ContactUsPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface ContactUsClientProps {
  site: SiteContent;
  contact: ContactUsPageContent;
}

export function ContactUsClient({ site, contact }: ContactUsClientProps) {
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
        <ContactHeroSection header={site.header} hero={contact.hero} />
        <Breadcrumb
          items={
            contact.breadcrumbs?.length
              ? contact.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Contact Us", href: "/contact-us" },
                ]
          }
        />

        <section
          aria-label="Contact form and details"
          className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
        >
          <div className="mx-auto flex w-full max-w-container flex-col gap-space-64 lg:flex-row lg:items-start lg:gap-[72px] xl:gap-space-100">
            <ContactFormSection content={contact.form} />
            <ContactSidebarSection content={contact.sidebar} />
          </div>
        </section>
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
