"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MapPinIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { CustomSelect } from "@/components/ui/CustomSelect";
import type { OfferCategoryTab, OfferDetailedItem, OffersPageContent } from "@/types/content";

interface AllOffersSectionProps {
  allOffers: OffersPageContent["allOffers"];
  onSelectOffer: (offer: OfferDetailedItem) => void;
}

export function AllOffersSection({ allOffers, onSelectOffer }: AllOffersSectionProps) {
  const [activeTab, setActiveTab] = useState<OfferCategoryTab>(allOffers.tabs[0] ?? "All");
  const [selectedHotel, setSelectedHotel] = useState(allOffers.allHotelsOption);
  const [visibleCount, setVisibleCount] = useState(3);
  const [underline, setUnderline] = useState({ left: 0, width: 54 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const hotelOptions = useMemo(() => {
    const names = new Set<string>();
    allOffers.items.forEach((offer) => {
      offer.eligibleHotels.forEach((h) => names.add(h.name));
    });
    return [allOffers.allHotelsOption, ...Array.from(names)];
  }, [allOffers.allHotelsOption, allOffers.items]);

  const filteredOffers = useMemo(() => {
    return allOffers.items.filter((item) => {
      const matchesTab = activeTab === "All" || item.categoryTab === activeTab;
      const matchesHotel =
        selectedHotel === allOffers.allHotelsOption ||
        item.eligibleHotels.some((h) => h.name === selectedHotel);
      return matchesTab && matchesHotel;
    });
  }, [activeTab, selectedHotel, allOffers.allHotelsOption, allOffers.items]);

  const displayedOffers = filteredOffers.slice(0, visibleCount);
  const hasMore = displayedOffers.length < filteredOffers.length;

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

  function handleTabChange(tab: OfferCategoryTab) {
    setActiveTab(tab);
    setVisibleCount(3);
  }

  return (
    <section
      id="all-offers"
      className="w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-24 lg:gap-space-48">
        <div className="flex max-w-[900px] flex-col gap-space-12 lg:gap-space-16">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {allOffers.eyebrow}
          </p>
          <CmsHeading
            as={allOffers.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {allOffers.heading}
          </CmsHeading>
        </div>

        {/* Category Tabs + Hotel Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-space-16 lg:gap-space-40 lg:border-b lg:border-stroke-brand-subtle">
          <div
            role="tablist"
            aria-label="Filter offers by category"
            className="relative flex items-center gap-space-20 lg:gap-0 overflow-x-auto no-scrollbar border-b border-stroke-brand-subtle lg:border-b-0 -mx-space-24 px-space-24 lg:mx-0 lg:px-0"
          >
            {allOffers.tabs.map((tab) => {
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
                  onClick={() => handleTabChange(tab)}
                  className={`shrink-0 h-[48px] lg:px-space-16 font-secondary text-[14px] lg:text-nav whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${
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

          <div className="flex w-full lg:w-[320px] shrink-0 flex-col gap-space-8 lg:pb-space-8">
            <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
              {allOffers.hotelFilterLabel}
            </span>
            <CustomSelect
              ariaLabel={allOffers.hotelFilterLabel}
              value={selectedHotel}
              options={hotelOptions}
              onChange={(next) => {
                setSelectedHotel(next);
                setVisibleCount(3);
              }}
              triggerClassName="h-[48px] bg-surface-page px-space-16 border border-stroke-divider"
              iconClassName="text-ink-secondary"
            />
          </div>
        </div>

        <p className="font-secondary text-[14px] lg:text-body-md text-ink-secondary">
          Showing {displayedOffers.length} of {filteredOffers.length} offers
        </p>

        {/* Offers Grid */}
        {displayedOffers.length === 0 ? (
          <div className="bg-surface-page p-space-40 text-center">
            <p className="font-secondary text-body-md text-ink-secondary">
              No offers match your selected filters. Try switching to All hotels or another
              category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-24 lg:gap-space-32">
            {displayedOffers.map((offer) => (
              <article key={offer.id} className="group flex flex-col bg-surface-page">
                <button
                  type="button"
                  onClick={() => onSelectOffer(offer)}
                  className="relative h-[228px] lg:h-[320px] w-full overflow-hidden bg-[#c9b8a6] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                >
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 512px"
                    className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.06]"
                  />
                </button>

                <div className="flex flex-1 flex-col gap-space-12 p-space-20 lg:p-space-24">
                  <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
                    {offer.eyebrow}
                  </p>
                  <h3 className="font-primary font-normal text-[25px] leading-[29px] lg:text-[28px] lg:leading-[32px] text-ink-primary">
                    <button
                      type="button"
                      onClick={() => onSelectOffer(offer)}
                      className="text-left hover:text-ink-accent transition-colors"
                    >
                      {offer.title}
                    </button>
                  </h3>
                  <p className="font-secondary text-[15px] leading-[23px] lg:text-body-md text-ink-secondary">
                    {offer.summary}
                  </p>

                  <div className="flex flex-col gap-[6px] py-space-4">
                    <p className="font-secondary text-[14px] leading-[21px] text-ink-primary">
                      {offer.validityLine}
                    </p>
                    <div className="flex items-center gap-[6px] text-ink-secondary">
                      <MapPinIcon className="h-[16px] w-[16px] shrink-0" />
                      <span className="font-secondary text-[14px] leading-[21px]">
                        {offer.hotelsSummary}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center gap-space-24 pt-space-8">
                    <Button variant="primary" href="/properties/miros-neral">
                      Book now
                    </Button>
                    <Button variant="text-link-strong" onClick={() => onSelectOffer(offer)}>
                      View details
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="flex justify-center pt-space-16 lg:pt-space-24">
            <Button
              variant="text-link-strong"
              onClick={() => setVisibleCount(filteredOffers.length)}
            >
              {allOffers.loadMoreLabel}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
