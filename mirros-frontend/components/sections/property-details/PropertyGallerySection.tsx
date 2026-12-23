"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { MediaAsset, PropertyDetailsPageContent } from "@/types/content";

interface PropertyGallerySectionProps {
  gallerySection: PropertyDetailsPageContent["gallerySection"];
}

export function PropertyGallerySection({ gallerySection }: PropertyGallerySectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allImages: MediaAsset[] = [
    gallerySection.images.main,
    gallerySection.images.topLeft,
    gallerySection.images.topRight,
    gallerySection.images.bottomWide,
  ];

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((prev) => ((prev ?? 0) + 1) % allImages.length);
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) => ((prev ?? 0) - 1 + allImages.length) % allImages.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, allImages.length]);

  return (
    <section
      id="gallery"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-[56px]">
        <div className="flex flex-col gap-space-16 lg:gap-space-24">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {gallerySection.eyebrow}
          </p>
          <div className="flex items-end justify-between gap-space-24">
            <CmsHeading
              as={gallerySection.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary whitespace-pre-line"
            >
              {gallerySection.heading}
            </CmsHeading>
            <div className="hidden lg:block shrink-0">
              <Button variant="text-link-strong" onClick={() => setLightboxIdx(0)}>
                {gallerySection.ctaLabel}
              </Button>
            </div>
          </div>
        </div>

        {/* Asymmetric Mosaic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[776fr_800fr] gap-space-12 lg:gap-space-24">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="group relative h-[260px] sm:h-[420px] lg:h-[740px] w-full overflow-hidden bg-surface-brand-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
          >
            <Image
              src={gallerySection.images.main.src}
              alt={gallerySection.images.main.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 776px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
          </button>

          <div className="flex flex-col gap-space-12 lg:gap-space-24">
            <div className="grid grid-cols-2 gap-space-12 lg:gap-space-24">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="group relative h-[180px] sm:h-[260px] lg:h-[358px] w-full overflow-hidden bg-surface-brand-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <Image
                  src={gallerySection.images.topLeft.src}
                  alt={gallerySection.images.topLeft.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 388px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx(2)}
                className="group relative h-[180px] sm:h-[260px] lg:h-[358px] w-full overflow-hidden bg-surface-brand-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <Image
                  src={gallerySection.images.topRight.src}
                  alt={gallerySection.images.topRight.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 388px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(3)}
              className="group relative h-[200px] sm:h-[280px] lg:h-[358px] w-full overflow-hidden bg-surface-brand-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
            >
              <Image
                src={gallerySection.images.bottomWide.src}
                alt={gallerySection.images.bottomWide.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </button>
          </div>
        </div>

        <div className="lg:hidden">
          <Button variant="text-link-strong" onClick={() => setLightboxIdx(0)}>
            {gallerySection.ctaLabel}
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property image gallery"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-space-16 lg:p-space-40"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute right-space-24 top-space-24 z-20 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-surface-page text-ink-primary shadow-md"
          >
            <CloseIcon className="h-[20px] w-[20px]" />
          </button>

          <div
            className="relative flex w-full max-w-[1120px] items-center justify-center gap-space-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() =>
                setLightboxIdx((lightboxIdx - 1 + allImages.length) % allImages.length)
              }
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-surface-page text-ink-primary"
            >
              <ArrowLeftIcon className="h-[20px] w-[20px]" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-primary">
              <Image
                src={allImages[lightboxIdx].src}
                alt={allImages[lightboxIdx].alt}
                fill
                sizes="(max-width: 1024px) 90vw, 1000px"
                className="object-contain"
              />
              <p className="absolute bottom-0 inset-x-0 bg-black/60 px-space-20 py-space-12 font-secondary text-[14px] text-ink-inverse">
                {lightboxIdx + 1} / {allImages.length} — {allImages[lightboxIdx].alt}
              </p>
            </div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % allImages.length)}
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-surface-page text-ink-primary"
            >
              <ArrowRightIcon className="h-[20px] w-[20px]" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
