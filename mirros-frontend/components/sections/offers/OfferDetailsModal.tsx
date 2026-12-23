"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CheckIcon, CloseIcon, CopyIcon, MapPinIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import type { OfferDetailedItem } from "@/types/content";

interface OfferDetailsModalProps {
  offer: OfferDetailedItem | null;
  onClose: () => void;
}

export function OfferDetailsModal({ offer, onClose }: OfferDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [offer?.id]);

  useEffect(() => {
    if (!offer) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [offer, onClose]);

  if (!offer) return null;

  async function handleCopyPromo() {
    if (!offer) return;
    try {
      await navigator.clipboard.writeText(offer.promoCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/45 md:p-space-24"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[760px] max-h-[92vh] flex-col bg-surface-page shadow-[0_16px_48px_rgba(0,0,0,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grabber handle matching Figma 875:3691 */}
        <div className="flex md:hidden justify-center pt-[10px]">
          <span className="h-[4px] w-[40px] rounded-full bg-[#e3e3e3]" />
        </div>

        {/* Scrollable body */}
        <div className="flex flex-1 flex-col gap-space-24 md:gap-space-40 overflow-y-auto px-space-24 py-space-12 md:px-[56px] md:pt-space-32 md:pb-space-48">
          <div className="flex items-center justify-between gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] md:text-eyebrow uppercase text-ink-secondary">
              Offer details
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close offer details"
              className="flex h-[32px] w-[32px] md:h-[40px] md:w-[40px] items-center justify-center rounded-full bg-surface-page text-ink-primary shadow-[0_2px_8px_rgba(0,0,0,0.18)] transition-transform hover:scale-105"
            >
              <CloseIcon className="h-[16px] w-[16px] md:h-[18px] md:w-[18px]" />
            </button>
          </div>

          <div className="relative h-[200px] md:h-[340px] w-full shrink-0 overflow-hidden bg-surface-brand-subtle">
            <Image
              src={offer.image.src}
              alt={offer.image.alt}
              fill
              sizes="(max-width: 768px) 342px, 648px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-space-12">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] md:text-eyebrow uppercase text-ink-accent">
              {offer.eyebrow}
            </p>
            <h3
              id="offer-modal-title"
              className="font-primary font-light text-[32px] leading-[37px] md:text-[48px] md:leading-[55px] text-ink-primary"
            >
              {offer.title}
            </h3>
            <p className="font-secondary font-normal text-[15px] leading-[23px] md:text-[18px] md:leading-[28px] text-ink-secondary">
              {offer.summary}
            </p>
          </div>

          {/* 2x2 Validity Table matching Figma 875:3391 */}
          <div className="flex flex-col divide-y divide-stroke-divider bg-surface-brand-subtle px-space-16 md:px-space-24 py-space-4 md:py-space-8">
            <div className="grid grid-cols-2 gap-space-16 md:gap-space-24 py-space-12 md:py-space-16">
              <div className="flex flex-col gap-space-2">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Book by
                </span>
                <span className="font-secondary text-[15px] md:text-[16px] leading-[25px] text-ink-primary">
                  {offer.bookBy}
                </span>
              </div>
              <div className="flex flex-col gap-space-2">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Stay dates
                </span>
                <span className="font-secondary text-[15px] md:text-[16px] leading-[25px] text-ink-primary">
                  {offer.stayDates}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-space-16 md:gap-space-24 py-space-12 md:py-space-16">
              <div className="flex flex-col gap-space-2">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Minimum stay
                </span>
                <span className="font-secondary text-[15px] md:text-[16px] leading-[25px] text-ink-primary">
                  {offer.minimumStay}
                </span>
              </div>
              <div className="flex flex-col gap-space-2">
                <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                  Blackout dates
                </span>
                <span className="font-secondary text-[15px] md:text-[16px] leading-[25px] text-ink-primary">
                  {offer.blackoutDates}
                </span>
              </div>
            </div>
          </div>

          {/* What's included */}
          <div className="flex flex-col gap-space-12 md:gap-space-16">
            <h4 className="font-primary font-normal text-[25px] leading-[29px] md:text-[28px] md:leading-[32px] text-ink-primary">
              What’s included
            </h4>
            <ul className="flex flex-col gap-space-12 md:gap-space-16">
              {offer.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-[10px] md:gap-space-12">
                  <CheckIcon className="mt-[2px] h-[18px] w-[18px] md:h-[20px] md:w-[20px] shrink-0 text-ink-accent" />
                  <span className="font-secondary text-[15px] leading-[23px] md:text-body-md text-ink-primary">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Eligible hotels */}
          <div className="flex flex-col gap-space-16">
            <h4 className="font-primary font-normal text-[25px] leading-[29px] md:text-[28px] md:leading-[32px] text-ink-primary">
              Eligible hotels ({offer.eligibleHotels.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-12 md:gap-space-24">
              {offer.eligibleHotels.map((hotel) => (
                <div
                  key={hotel.name}
                  className="flex items-center gap-[10px] border border-stroke-divider px-space-16 py-[14px]"
                >
                  <MapPinIcon className="h-[18px] w-[18px] shrink-0 text-ink-accent" />
                  <div className="flex flex-col gap-[2px]">
                    <span className="font-secondary text-[16px] leading-[25px] text-ink-primary">
                      {hotel.name}
                    </span>
                    <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                      {hotel.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terms & conditions */}
          <div className="flex flex-col gap-space-12">
            <h4 className="font-primary font-normal text-[25px] leading-[29px] md:text-[28px] md:leading-[32px] text-ink-primary">
              Terms & conditions
            </h4>
            <ul className="flex flex-col gap-space-12">
              {offer.terms.map((term) => (
                <li
                  key={term}
                  className="font-secondary text-[14px] leading-[21px] text-ink-secondary"
                >
                  • {term}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Promo Footer matching Figma 875:3458 / 875:3733 */}
        <div className="flex flex-col md:flex-row md:items-center gap-space-12 md:gap-space-24 border-t border-stroke-divider bg-surface-page px-space-24 py-space-16 md:px-[56px] md:py-space-20">
          <div className="flex flex-1 items-center justify-between gap-space-16 border border-ink-accent px-[14px] py-[10px] md:px-space-16">
            <div className="flex flex-col gap-[2px]">
              <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                Promo code
              </span>
              <span className="font-primary text-[20px] leading-[26px] md:text-[24px] md:leading-[31px] text-ink-primary">
                {offer.promoCode}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyPromo}
              className="inline-flex items-center gap-space-6 font-secondary text-[14px] leading-[21px] text-ink-primary hover:text-ink-accent transition-colors"
            >
              <CopyIcon className="h-[16px] w-[16px] md:h-[18px] md:w-[18px]" />
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <Button
            variant="primary"
            href={`/properties/miros-neral`}
            onClick={onClose}
            className="w-full md:w-[153px] shrink-0"
          >
            Book now
          </Button>
        </div>
      </div>
    </div>
  );
}
