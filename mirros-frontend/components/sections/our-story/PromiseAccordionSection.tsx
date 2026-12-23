"use client";

import Image from "next/image";
import { useState } from "react";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PromiseSectionContent } from "@/types/content";

interface PromiseAccordionSectionProps {
  content: PromiseSectionContent;
}

export function PromiseAccordionSection({ content }: PromiseAccordionSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-40 lg:gap-[80px]">
        <div className="flex flex-col gap-space-12 lg:gap-space-24 max-w-[740px]">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {content.eyebrow}
          </p>
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            <span className="lg:hidden">{content.mobileHeading}</span>
            <span className="hidden lg:block">
              {content.headingLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </span>
          </CmsHeading>
          {content.subtitle && (
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary">
              {content.subtitle}
            </p>
          )}
        </div>

        {/* Interactive 4-panel accordion (Figma 574:5083 Desktop / 617:8770 Mobile) */}
        <div className="flex flex-col lg:flex-row gap-[10px] lg:gap-[14px] lg:h-[560px] w-full">
          {content.items.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(index)}
                className={`group relative overflow-hidden bg-[#6b4030] text-left transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${
                  isOpen
                    ? "h-[400px] lg:h-full lg:flex-1"
                    : "h-[76px] lg:h-full lg:w-[140px] shrink-0 cursor-pointer"
                }`}
              >
                <Image
                  src={isOpen ? item.openImage.src : item.closedImage.src}
                  alt={isOpen ? item.openImage.alt : item.closedImage.alt}
                  fill
                  sizes={isOpen ? "(max-width: 1024px) 100vw, 1138px" : "140px"}
                  className={`object-cover transition-transform duration-500 ease-out ${
                    !isOpen ? "group-hover:scale-105" : ""
                  }`}
                />

                {/* Scrim matching Figma 574:5000 (0->0.6) when open and 574:5005 (0.1->0.55) when closed */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: isOpen
                      ? "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.6) 100%)"
                      : "linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.55) 100%)",
                  }}
                />

                {isOpen ? (
                  <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-[10px] lg:gap-space-8 px-space-20 py-space-24 lg:p-space-40">
                    <span className="font-secondary font-normal text-[13px] leading-[20px] lg:text-body-sm text-ink-inverse">
                      {item.numeral}
                    </span>
                    <p className="max-w-[820px] font-primary font-normal lg:font-light text-[25px] leading-[29px] lg:text-h2 text-ink-inverse">
                      {item.title}
                    </p>
                  </div>
                ) : (
                  <div className="relative z-10 flex h-full items-center lg:items-end px-space-20 py-[10px] lg:px-[30px] lg:pb-[21px]">
                    <span className="font-primary font-normal text-[48px] leading-[50px] lg:text-display-numeral text-ink-inverse">
                      {item.numeral}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {content.closingLine && (
          <p className="font-primary font-normal text-[24px] leading-[30px] lg:text-h3 text-ink-primary">
            {content.closingLine}
          </p>
        )}
      </div>
    </section>
  );
}
