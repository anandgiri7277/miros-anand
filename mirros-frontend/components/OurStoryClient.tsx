"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { FoundersSection } from "@/components/sections/our-story/FoundersSection";
import { IslandsSection } from "@/components/sections/our-story/IslandsSection";
import { OriginStorySection } from "@/components/sections/our-story/OriginStorySection";
import { OurStoryHeroSection } from "@/components/sections/our-story/OurStoryHeroSection";
import { PromiseAccordionSection } from "@/components/sections/our-story/PromiseAccordionSection";
import { PropertyIntroSection } from "@/components/sections/our-story/PropertyIntroSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { OurStoryPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface OurStoryClientProps {
  site: SiteContent;
  story: OurStoryPageContent;
}

export function OurStoryClient({ site, story }: OurStoryClientProps) {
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
        <OurStoryHeroSection header={site.header} hero={story.hero} />
        <Breadcrumb
          items={
            story.breadcrumbs?.length
              ? story.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Our Story", href: "/our-story" },
                ]
          }
        />
        {story.beginning && (
          <section className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160 border-b border-stroke-divider">
            <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-end justify-between gap-space-24 lg:gap-space-120">
              <div className="flex flex-col gap-space-12 lg:gap-space-20 lg:max-w-[680px]">
                <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
                  {story.beginning.eyebrow}
                </p>
                <CmsHeading
                  as={story.beginning.headingTag}
                  defaultAs="h2"
                  className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
                >
                  {story.beginning.headingLines.map((line, idx) => (
                    <span key={idx} className="block">
                      {line}
                    </span>
                  ))}
                </CmsHeading>
              </div>
              <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary lg:max-w-[680px]">
                {story.beginning.description}
              </p>
            </div>
          </section>
        )}
        <OriginStorySection content={story.originStory} />
        <PromiseAccordionSection content={story.promise} />
        <FoundersSection content={story.founders} />
        <IslandsSection content={story.islands} />
        <PropertyIntroSection content={story.propertyIntro} />
        <CtaBannerSection content={story.ctaBanner} />
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
