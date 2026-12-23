"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { CircleIconButton } from "@/components/ui/CircleIconButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ReelsContent } from "@/types/content";

function getInstagramEmbedUrl(url: string): string | null {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match) return null;
  const kind = match[1].toLowerCase() === "reels" ? "reel" : match[1].toLowerCase();
  return `https://www.instagram.com/${kind}/${match[2]}/embed/`;
}

interface ActiveReel {
  title: string;
  embedUrl: string;
  originalUrl: string;
}

interface ReelsSectionProps {
  content: ReelsContent;
}

export function ReelsSection({ content }: ReelsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [activeReel, setActiveReel] = useState<ActiveReel | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveReel(null);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [activeReel]);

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
    const step = window.innerWidth >= 1280 ? 408 : 300;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="reels"
      className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-48">
        <SectionHeader
          eyebrow={content.eyebrow}
          heading={content.heading}
          headingAs={content.headingTag}
          eyebrowClassName="text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow"
          headingClassName="text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1"
          rightSlot={
            <div className="hidden md:flex items-center gap-space-12">
              <CircleIconButton
                direction="prev"
                variant="outline"
                aria-label="Previous reel"
                disabled={!canPrev}
                onClick={() => scrollByCard("prev")}
              />
              <CircleIconButton
                direction="next"
                variant="filled"
                aria-label="Next reel"
                disabled={!canNext}
                onClick={() => scrollByCard("next")}
              />
            </div>
          }
        />

        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="-mx-space-24 px-space-24 xl:mx-0 xl:px-0 flex xl:grid xl:grid-cols-4 gap-space-16 lg:gap-space-32 overflow-x-auto xl:overflow-visible no-scrollbar scroll-smooth"
        >
          {content.cards.map((card) => {
            const embedUrl = getInstagramEmbedUrl(card.href);
            return (
              <article
                key={card.id}
                className="group flex w-[240px] sm:w-[300px] xl:w-auto shrink-0 flex-col gap-space-16 lg:gap-space-24"
              >
                {embedUrl ? (
                  <button
                    type="button"
                    aria-label={`Play reel: ${card.title}`}
                    onClick={() =>
                      setActiveReel({ title: card.title, embedUrl, originalUrl: card.href })
                    }
                    className="relative block h-[427px] sm:h-[520px] xl:h-[668px] w-full overflow-hidden bg-surface-page-warm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                  >
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(max-width: 640px) 240px, (max-width: 1280px) 300px, 376px"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25"
                    >
                      <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-surface-page/90 text-ink-primary shadow-md transition-transform duration-200 group-hover:scale-110">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                  </button>
                ) : (
                  <Link
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block h-[427px] sm:h-[520px] xl:h-[668px] w-full overflow-hidden bg-surface-page-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                  >
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(max-width: 640px) 240px, (max-width: 1280px) 300px, 376px"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                    />
                  </Link>
                )}
                <div className="flex flex-col gap-[6px] lg:gap-space-12">
                  <h3 className="font-primary font-normal text-[22px] leading-none lg:text-h4 text-ink-primary">
                    {card.title}
                  </h3>
                  <p className="font-secondary font-normal text-[14px] leading-none lg:text-body-lg text-ink-secondary">
                    {card.viewsLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-space-16 sm:p-space-24"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[420px] flex-col overflow-hidden bg-surface-page shadow-2xl"
          >
            <div className="flex items-center justify-between gap-space-12 px-space-16 py-space-12 border-b border-stroke-divider">
              <p className="truncate font-primary text-[18px] text-ink-primary">
                {activeReel.title}
              </p>
              <button
                type="button"
                aria-label="Close reel player"
                onClick={() => setActiveReel(null)}
                className="inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-ink-primary hover:bg-surface-input transition-colors cursor-pointer"
              >
                <CloseIcon className="h-[18px] w-[18px]" />
              </button>
            </div>
            <div className="relative w-full aspect-[9/16] max-h-[75vh] bg-black">
              <iframe
                src={activeReel.embedUrl}
                title={activeReel.title}
                className="h-full w-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
