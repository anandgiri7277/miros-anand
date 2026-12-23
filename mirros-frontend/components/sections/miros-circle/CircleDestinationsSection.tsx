"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { MirosCirclePageContent } from "@/types/content";

interface CircleDestinationsSectionProps {
  destinations: MirosCirclePageContent["destinations"];
}

export function CircleDestinationsSection({ destinations }: CircleDestinationsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(destinations.items.length > 3);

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
  }, [destinations.items.length, updateScrollButtons]);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    const step = firstCard ? firstCard.offsetWidth + gap : 544;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="destinations"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160 overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-64">
        <div className="flex items-end justify-between gap-space-24">
          <div className="flex max-w-[820px] flex-col gap-space-12 lg:gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {destinations.eyebrow}
            </p>
            <CmsHeading
              as={destinations.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {destinations.heading}
            </CmsHeading>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-secondary">
              {destinations.description}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-space-16 shrink-0">
            <CircleIconButton
              direction="prev"
              variant="outline"
              aria-label="Previous destination"
              disabled={!canPrev}
              onClick={() => scrollByCard("prev")}
            />
            <CircleIconButton
              direction="next"
              variant="filled"
              aria-label="Next destination"
              disabled={!canNext}
              onClick={() => scrollByCard("next")}
            />
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="flex gap-space-16 lg:gap-space-32 overflow-x-auto no-scrollbar scroll-smooth -mx-space-24 px-space-24 md:mx-0 md:px-0"
        >
          {destinations.items.map((item) => (
            <article
              key={item.id}
              className="group relative flex h-[440px] lg:h-[640px] w-[312px] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/3)] shrink-0 flex-col justify-end overflow-hidden bg-ink-primary p-space-24 lg:p-space-32"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 768px) 312px, 512px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />

              <div className="relative z-10 flex flex-col gap-space-12">
                <h3 className="font-primary font-normal text-[28px] leading-[32px] lg:text-[36px] lg:leading-[40px] text-ink-inverse">
                  {item.title}
                </h3>
                <p className="font-secondary font-normal text-[15px] leading-[23px] lg:text-body-md text-ink-inverse/90">
                  {item.description}
                </p>
                <div className="pt-space-4">
                  <Button
                    variant="text-link"
                    withArrow
                    href={item.href}
                    className="!text-ink-inverse hover:!text-ink-inverse/80"
                  >
                    {item.ctaLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
