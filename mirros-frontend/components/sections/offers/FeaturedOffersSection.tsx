"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { OfferDetailedItem, OffersPageContent } from "@/types/content";

interface FeaturedOffersSectionProps {
  featured: OffersPageContent["featured"];
  onSelectOffer: (offer: OfferDetailedItem) => void;
}

export function FeaturedOffersSection({ featured, onSelectOffer }: FeaturedOffersSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = featured.items;
  const activeOffer = items[activeIndex] ?? items[0];

  if (!activeOffer) return null;

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }

  return (
    <section className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-24 lg:gap-space-64">
        {/* Header Row */}
        <div className="flex items-end justify-between gap-space-24">
          <div className="flex max-w-[900px] flex-col gap-space-12 lg:gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {featured.eyebrow}
            </p>
            <CmsHeading
              as={featured.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {featured.heading}
            </CmsHeading>
          </div>

          <div className="hidden md:flex items-center gap-space-16 shrink-0">
            <CircleIconButton
              direction="prev"
              variant="outline"
              aria-label="Previous featured offer"
              onClick={handlePrev}
            />
            <CircleIconButton
              direction="next"
              variant="filled"
              aria-label="Next featured offer"
              onClick={handleNext}
            />
          </div>
        </div>

        {/* Active Split Slide */}
        <article className="flex flex-col lg:flex-row w-full bg-surface-brand-subtle">
          <div className="relative h-[240px] sm:h-[360px] lg:h-[620px] w-full lg:w-[980px] shrink-0 overflow-hidden bg-surface-brand-subtle">
            <Image
              src={activeOffer.image.src}
              alt={activeOffer.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 980px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-center gap-space-12 lg:gap-space-24 p-space-20 lg:p-space-64">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {activeOffer.eyebrow}
            </p>
            <h3 className="font-primary font-normal text-[28px] leading-[31px] lg:text-[48px] lg:leading-[55px] text-ink-primary">
              {activeOffer.title}
            </h3>
            <p className="font-secondary font-normal text-[15px] leading-[23px] lg:text-[20px] lg:leading-[33px] text-ink-secondary">
              {activeOffer.summary}
            </p>

            {/* Bordered Validity Row */}
            <div className="grid grid-cols-3 gap-space-20 lg:gap-space-40 border-t border-stroke-brand-subtle pt-space-12 lg:pt-space-24 pb-space-4 lg:pb-space-8">
              <div className="flex flex-col gap-[2px] lg:gap-space-4">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Book by
                </span>
                <span className="font-secondary text-[15px] lg:text-body-md leading-[23px] lg:leading-[25px] text-ink-primary">
                  {activeOffer.bookBy}
                </span>
              </div>
              <div className="flex flex-col gap-[2px] lg:gap-space-4">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Stay till
                </span>
                <span className="font-secondary text-[15px] lg:text-body-md leading-[23px] lg:leading-[25px] text-ink-primary">
                  {activeOffer.stayTill}
                </span>
              </div>
              <div className="flex flex-col gap-[2px] lg:gap-space-4">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  <span className="lg:hidden">Min. stay</span>
                  <span className="hidden lg:inline">Minimum stay</span>
                </span>
                <span className="font-secondary text-[15px] lg:text-body-md leading-[23px] lg:leading-[25px] text-ink-primary">
                  {activeOffer.minimumStay}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-space-20 lg:gap-space-32 pt-space-8 lg:pt-0">
              <Button variant="primary" href="/properties/miros-neral">
                Book now
              </Button>
              <Button variant="text-link-strong" onClick={() => onSelectOffer(activeOffer)}>
                View details
              </Button>
            </div>
          </div>
        </article>

        {/* Desktop Numbered Slide Indicators */}
        <div className="hidden md:grid grid-cols-4 gap-space-24">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="flex flex-col gap-[10px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <span
                  className={`block h-[2px] w-full transition-colors duration-300 ${
                    isActive ? "bg-ink-primary" : "bg-stroke-divider"
                  }`}
                />
                <span
                  className={`font-secondary text-[14px] leading-[21px] transition-colors ${
                    isActive ? "text-ink-primary font-semibold" : "text-ink-secondary"
                  }`}
                >
                  {num}&nbsp;&nbsp;{item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Compact Bar Indicators */}
        <div className="flex md:hidden items-center gap-space-8">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View offer ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[2px] transition-all duration-300 ${
                  isActive ? "w-[24px] bg-ink-primary" : "w-[8px] bg-stroke-divider"
                }`}
              />
            );
          })}
          <span className="ml-space-8 font-secondary text-[14px] leading-[21px] text-ink-secondary">
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
