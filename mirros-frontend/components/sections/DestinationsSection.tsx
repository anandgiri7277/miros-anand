"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { DestinationsSectionContent } from "@/types/content";

interface DestinationsSectionProps {
  content: DestinationsSectionContent;
}

export function DestinationsSection({ content }: DestinationsSectionProps) {
  const [activeTab, setActiveTab] = useState(content.tabs[0] ?? "Featured");
  const [underline, setUnderline] = useState({ left: 0, width: 103 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleProperties = useMemo(() => {
    if (activeTab === "Featured") return content.properties;
    const filtered = content.properties.filter(
      (prop) => prop.city.toLowerCase() === activeTab.toLowerCase()
    );
    return filtered.length > 0 ? filtered : content.properties;
  }, [activeTab, content.properties]);

  const isFilteredFallback =
    activeTab !== "Featured" &&
    !content.properties.some((prop) => prop.city.toLowerCase() === activeTab.toLowerCase());

  const updateUnderline = useCallback(() => {
    const el = tabRefs.current[activeTab];
    if (el) {
      setUnderline({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeTab]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    document.fonts?.ready.then(updateUnderline).catch(() => {});
    return () => window.removeEventListener("resize", updateUnderline);
  }, [updateUnderline]);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0 });
    updateScrollButtons();
  }, [activeTab, updateScrollButtons]);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  function scrollByCard(direction: "prev" | "next") {
    const track = trackRef.current;
    if (!track) return;
    const step = window.innerWidth >= 1280 ? 544 : 344;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="destinations"
      className="w-full bg-surface-page py-[56px] lg:py-space-120 overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-canvas flex-col gap-space-32 lg:gap-space-40 px-space-24 md:px-space-48 xl:px-space-160">
        <div className="flex flex-col gap-[13px] lg:gap-space-14 max-w-[900px]">
          <p className="font-secondary font-semibold text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {content.eyebrow}
          </p>
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[1.12] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {content.heading}
          </CmsHeading>
        </div>

        {/* City Tabs + Carousel Controls */}
        <div className="flex items-center justify-between gap-space-24">
          <div
            role="tablist"
            aria-label="Filter destinations by city"
            className="relative flex items-center overflow-x-auto no-scrollbar"
          >
            {content.tabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 px-space-16 py-space-12 font-secondary text-nav text-center whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${
                    isActive
                      ? "font-semibold text-ink-primary"
                      : "font-normal text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              style={{ left: underline.left, width: underline.width }}
              className="pointer-events-none absolute bottom-0 h-[2px] bg-surface-action-primary transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]"
            />
          </div>

          <div className="hidden md:flex items-center gap-space-12 shrink-0">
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

        {isFilteredFallback && (
          <p className="font-secondary text-body-sm text-ink-secondary -mt-space-16">
            {activeTab} residences opening soon — explore our current collection below.
          </p>
        )}
      </div>

      {/* Horizontal Card Carousel aligned with container left edge */}
      <div className="mx-auto mt-space-32 lg:mt-space-48 w-full max-w-canvas">
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="flex gap-space-16 lg:gap-space-32 overflow-x-auto no-scrollbar scroll-smooth px-space-24 md:px-space-48 xl:px-space-160"
        >
          {visibleProperties.map((property) => (
            <article
              key={property.id}
              className="group flex w-[310px] sm:w-[380px] xl:w-[512px] shrink-0 flex-col gap-[18px] lg:gap-space-24"
            >
              <div className="relative h-[207px] sm:h-[260px] xl:h-[310px] w-full overflow-hidden bg-surface-page-warm">
                <Image
                  src={property.image.src}
                  alt={property.image.alt}
                  fill
                  sizes="(max-width: 640px) 310px, (max-width: 1280px) 380px, 512px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col gap-space-8 lg:gap-space-12">
                <h3 className="font-primary font-normal text-[25px] leading-[1.14] lg:text-h4 text-ink-primary">
                  {property.title}
                </h3>
                <p className="font-secondary font-normal text-[15px] leading-[1.5] lg:text-body-lg text-ink-secondary">
                  {property.description}
                </p>
              </div>

              <div>
                <Button variant="text-link" withArrow href={property.href}>
                  {property.ctaLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
