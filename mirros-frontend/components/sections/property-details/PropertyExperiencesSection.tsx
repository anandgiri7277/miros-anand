"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent, PropertyExperienceCard } from "@/types/content";

interface PropertyExperiencesSectionProps {
  experiencesSection: PropertyDetailsPageContent["experiencesSection"];
}

function ExperienceTile({
  card,
  className,
  sizes,
}: {
  card: PropertyExperienceCard;
  className: string;
  sizes: string;
}) {
  return (
    <article className={`group relative overflow-hidden bg-ink-primary ${className}`}>
      <Image
        src={card.image.src}
        alt={card.image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
      />
      <div className="relative z-10 flex h-full flex-col justify-end gap-[8px] p-space-32">
        <p className="font-secondary font-semibold text-[12px] tracking-[1.8px] uppercase text-ink-inverse">
          {card.eyebrow}
        </p>
        <h3 className="font-primary font-normal text-[36px] leading-[40px] text-ink-inverse">
          {card.title}
        </h3>
        <p className="font-secondary font-normal text-[18px] leading-[32px] text-ink-inverse">
          {card.description}
        </p>
      </div>
    </article>
  );
}

export function PropertyExperiencesSection({
  experiencesSection,
}: PropertyExperiencesSectionProps) {
  const [activeDeckIdx, setActiveDeckIdx] = useState(0);
  const cards = experiencesSection.cards;

  useEffect(() => {
    if (cards.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveDeckIdx((prev) => (prev + 1) % cards.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [cards.length]);

  const [lead, second, third, fourth] = cards;

  return (
    <section
      id="experiences"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-[56px]">
        <div className="flex flex-col gap-space-16 lg:gap-space-24">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            <span className="lg:hidden">{experiencesSection.mobileEyebrow}</span>
            <span className="hidden lg:inline">{experiencesSection.eyebrow}</span>
          </p>
          <CmsHeading
            as={experiencesSection.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            <span className="lg:hidden">{experiencesSection.mobileHeading}</span>
            <span className="hidden lg:inline">{experiencesSection.heading}</span>
          </CmsHeading>
        </div>

        {/* Desktop Asymmetric Mosaic */}
        {lead && second && third && fourth && (
          <div className="hidden lg:grid grid-cols-[696fr_880fr] gap-space-24">
            <ExperienceTile card={lead} className="h-[610px]" sizes="696px" />
            <div className="flex flex-col gap-space-24">
              <div className="grid grid-cols-2 gap-space-24">
                <ExperienceTile card={second} className="h-[330px]" sizes="428px" />
                <ExperienceTile card={third} className="h-[330px]" sizes="428px" />
              </div>
              <ExperienceTile card={fourth} className="h-[256px]" sizes="880px" />
            </div>
          </div>
        )}

        {/* Mobile Stacked Experience Deck matching Figma 639:10773 */}
        <div className="flex flex-col gap-space-32 lg:hidden">
          <div className="relative h-[474px] w-full">
            {cards.map((card, idx) => {
              const offset = (idx - activeDeckIdx + cards.length) % cards.length;
              const topPx = (3 - offset) * 28;
              const horizontalInset = offset * 10;
              const zIndex = 40 - offset * 10;
              const scrimOpacity = offset === 0 ? 0 : Math.min(0.82, 0.35 + offset * 0.16);

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveDeckIdx((idx + 1) % cards.length)}
                  style={{
                    top: `${topPx}px`,
                    left: `${horizontalInset}px`,
                    right: `${horizontalInset}px`,
                    zIndex,
                  }}
                  className="absolute h-[390px] overflow-hidden bg-ink-primary text-left shadow-[0_-6px_20px_rgba(0,0,0,0.18)] transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
                >
                  <Image
                    src={card.image.src}
                    alt={card.image.alt}
                    fill
                    sizes="342px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                  />
                  {scrimOpacity > 0 && (
                    <div
                      aria-hidden="true"
                      style={{ backgroundColor: `rgba(255,255,255,${scrimOpacity})` }}
                      className="absolute inset-0 transition-opacity duration-500"
                    />
                  )}
                  <div className="relative z-10 flex h-full flex-col justify-end gap-[9px] p-space-20">
                    <p className="font-secondary font-semibold text-[12px] tracking-[1.8px] uppercase text-ink-inverse">
                      {card.eyebrow}
                    </p>
                    <h3 className="font-primary font-normal text-[28px] leading-[1.12] text-ink-inverse">
                      {card.title}
                    </h3>
                    <p className="font-secondary font-normal text-[14px] leading-[1.5] text-ink-inverse">
                      {card.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-space-8">
            {cards.map((card, idx) => {
              const isActive = idx === activeDeckIdx;
              return (
                <button
                  key={card.id}
                  type="button"
                  aria-label={`Show experience ${idx + 1}`}
                  onClick={() => setActiveDeckIdx(idx)}
                  className={`relative overflow-hidden rounded-full bg-[#cccccc] transition-all duration-300 ${
                    isActive ? "h-[6px] w-[24px]" : "h-[6px] w-[6px]"
                  }`}
                >
                  {isActive && (
                    <span
                      key={activeDeckIdx}
                      className="block h-full w-full bg-ink-primary animate-pillar-progress"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {experiencesSection.moreExperiences && experiencesSection.moreExperiences.length > 0 && (
          <div className="flex flex-col gap-space-24 border-t border-stroke-divider pt-space-32 lg:pt-space-40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-12">
              <h3 className="font-primary font-normal text-[24px] leading-[30px] lg:text-h3 text-ink-primary">
                {experiencesSection.moreExperiencesHeading ?? "More experiences"}
              </h3>
              {experiencesSection.experiencesNote && (
                <p className="font-secondary text-[13px] leading-[20px] text-ink-secondary">
                  {experiencesSection.experiencesNote}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-20 lg:gap-space-24">
              {experiencesSection.moreExperiences.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-space-8 border border-stroke-divider bg-surface-page-warm p-space-20 lg:p-space-24"
                >
                  <h4 className="font-primary font-normal text-[20px] leading-[26px] text-ink-primary">
                    {item.title}
                  </h4>
                  <p className="font-secondary font-normal text-[14px] leading-[22px] text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
