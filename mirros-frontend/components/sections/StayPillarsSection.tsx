"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { StayPillarsContent } from "@/types/content";

interface StayPillarsSectionProps {
  content: StayPillarsContent;
}

const FIGMA_BLOB_PATH =
  "M 235.584 0.271 C 285.651 -2.495 337.675 16.028 375.964 49.514 C 399.453 70.055 418.027 96.171 428.418 126.368 C 464.023 229.840 378.371 243.478 381.906 309.119 C 384.185 351.436 427.463 374.653 431.771 427.079 C 434.679 462.464 419.371 496.765 397.806 523.280 C 359.805 570.006 309.872 588.557 252.971 593.497 C 252.579 593.529 252.187 593.556 251.795 593.579 C 195.359 597.158 138.110 573.021 96.714 534.407 C 35.735 477.906 2.429 391.699 0.123 307.183 C -3.818 162.779 87.568 9.237 235.584 0.271 Z";

export function StayPillarsSection({ content }: StayPillarsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || content.pillars.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.pillars.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, content.pillars.length, activeIndex]);

  return (
    <section
      id="stay-philosophy"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-surface-brand-primary lg:bg-surface-brand-terracotta pt-space-40 pb-[56px] lg:pt-space-100 lg:pb-space-72"
    >
      {/* Shared SVG organic clip-path matching Figma Image mask blob (533:2448) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="miros-stay-blob-clip" clipPathUnits="objectBoundingBox">
            <path d={FIGMA_BLOB_PATH} transform="scale(0.0022878087, 0.0016837024)" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle 18% white texture layer from Figma 533:2418 */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -inset-y-12 inset-x-0 bg-surface-page opacity-[0.18]"
      />

      <div className="relative z-10 mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,780px)_auto] lg:items-center lg:justify-between gap-y-space-24 lg:gap-y-space-72 lg:gap-x-space-48">
          {/* Intro copy */}
          <div className="flex flex-col gap-space-16 lg:gap-space-24">
            <div className="flex flex-col gap-space-16 lg:gap-[13px]">
              <p className="font-secondary font-semibold text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-inverse">
                {content.eyebrow}
              </p>
              <CmsHeading
                as={content.headingTag}
                defaultAs="h2"
                className="font-primary font-light text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-inverse"
              >
                {content.headingLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </CmsHeading>
            </div>
            <p className="max-w-[680px] font-secondary font-normal text-[16px] leading-[1.65] lg:text-lead text-ink-inverse">
              {content.lead}
            </p>
          </div>

          {/* Right circle + animated crossfade blob (600ms ease-in-out per Figma 533:2482) */}
          <div className="relative mx-auto lg:mx-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 w-full max-w-[215px] sm:max-w-[300px] lg:w-[440px] xl:w-[628px] lg:max-w-none aspect-[628/600] shrink-0">
            <Image
              src={content.circleVector.src}
              alt=""
              width={content.circleVector.width}
              height={content.circleVector.height}
              className="h-full w-full object-contain"
            />
            <div
              style={{ clipPath: "url(#miros-stay-blob-clip)" }}
              className="absolute left-[13%] top-[1%] h-[99%] w-[69.5%] overflow-hidden bg-surface-brand-primary"
            >
              {content.pillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={pillar.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ease-in-out ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.06] pointer-events-none"
                    }`}
                  >
                    <Image
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      fill
                      sizes="(max-width: 1024px) 220px, 440px"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive 3-step Auto Progress list matching Figma 533:2615 / 638:8885 */}
          <div className="flex flex-col gap-space-16 lg:gap-[31px] w-full max-w-[780px] lg:col-start-1 lg:row-start-2">
            {content.pillars.map((pillar, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className="group flex w-full flex-col gap-space-24 lg:gap-space-40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-inverse"
                >
                  <div
                    className={`flex flex-row items-start sm:items-center gap-[15px] sm:gap-0 text-ink-inverse transition-opacity duration-[600ms] ease-in-out ${
                      isActive ? "opacity-100" : "opacity-50 group-hover:opacity-80"
                    }`}
                  >
                    <span className="font-primary font-normal text-[26px] leading-[1.14] lg:text-h4 w-[109px] sm:w-[200px] shrink-0">
                      {pillar.title}
                    </span>
                    <span className="font-secondary font-normal text-[14px] leading-[1.5] lg:text-lead flex-1">
                      {pillar.description}
                    </span>
                  </div>

                  <div className="relative h-px w-full overflow-hidden">
                    <span className="absolute inset-0 bg-stroke-inverse opacity-50 lg:opacity-20" />
                    {isActive && (
                      <span
                        key={`${activeIndex}-${isPaused ? "paused" : "play"}`}
                        className={`absolute inset-0 bg-stroke-inverse ${
                          isPaused ? "w-full" : "animate-pillar-progress"
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
