"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { ServicesContent } from "@/types/content";

interface ServicesSectionProps {
  content: ServicesContent;
}

export function ServicesSection({ content }: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    // Figma doc 533:2851: step = one card + gap = 374 + 24 = 398px
    const step = window.innerWidth >= 1280 ? 398 : 304;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="services"
      className="w-full bg-surface-page pt-[56px] pb-[54px] lg:py-space-120 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160">
        <div className="flex flex-col gap-space-24 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-space-16 lg:gap-space-24 max-w-[900px]">
            <p className="font-secondary font-semibold text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {content.eyebrow}
            </p>
            <CmsHeading
              as={content.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {content.heading}
            </CmsHeading>
          </div>
          <div className="hidden md:flex items-center gap-space-12 shrink-0">
            <CircleIconButton
              direction="prev"
              variant="outline"
              aria-label="Previous service"
              disabled={!canPrev}
              onClick={() => scrollByCard("prev")}
            />
            <CircleIconButton
              direction="next"
              variant="filled"
              aria-label="Next service"
              disabled={!canNext}
              onClick={() => scrollByCard("next")}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-space-32 lg:mt-space-48 w-full max-w-canvas">
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="flex items-start gap-space-24 overflow-x-auto no-scrollbar scroll-smooth px-space-24 md:px-space-48 xl:px-space-160 xl:h-[520px]"
        >
          {content.cards.map((card) => (
            <article
              key={card.id}
              className="group relative flex h-[360px] sm:h-[440px] xl:h-[470px] xl:hover:h-[520px] w-[280px] sm:w-[320px] xl:w-[374px] shrink-0 flex-col justify-end overflow-hidden bg-surface-inverse px-space-16 pb-[23px] lg:p-space-30 transition-[height] duration-300 ease-out"
            >
              <Image
                src={card.image.src}
                alt={card.image.alt}
                fill
                sizes="(max-width: 640px) 280px, (max-width: 1280px) 320px, 374px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 38%, rgba(20, 17, 13, 0.68) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-space-4 lg:gap-0">
                <span className="font-primary font-normal text-[48px] leading-[1.05] lg:text-display-numeral text-ink-inverse">
                  {card.numeral}
                </span>
                <h3 className="font-secondary font-normal text-[18px] leading-[1.2] lg:font-primary lg:text-h5 text-ink-inverse">
                  {card.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
