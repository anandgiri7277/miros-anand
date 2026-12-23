"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getStoredUtmParams } from "@/lib/utm";
import {
  AirConditioningIcon,
  BalconyIcon,
  BathIcon,
  CloseIcon,
  CoffeeMakerIcon,
  DiningIcon,
  LivingRoomIcon,
  MinibarIcon,
  PetFriendlyIcon,
  SmartTvIcon,
  WardrobeIcon,
  WifiIcon,
  WorkspaceIcon,
} from "@/components/icons";
import { Button } from "@/components/ui/Button";
import type { PropertyRoomItem, RoomAmenityIconType } from "@/types/content";

interface RoomDetailsModalProps {
  room: PropertyRoomItem | null;
  onClose: () => void;
}

const SLIDE_DURATION_MS = 5000;

function renderAmenityIcon(icon: RoomAmenityIconType) {
  const cls = "h-[18px] w-[18px] lg:h-[24px] lg:w-[24px] shrink-0 text-ink-primary";
  switch (icon) {
    case "balcony":
      return <BalconyIcon className={cls} />;
    case "wifi":
      return <WifiIcon className={cls} />;
    case "ac":
      return <AirConditioningIcon className={cls} />;
    case "living-room":
      return <LivingRoomIcon className={cls} />;
    case "workspace":
      return <WorkspaceIcon className={cls} />;
    case "pet-friendly":
      return <PetFriendlyIcon className={cls} />;
    case "tv":
      return <SmartTvIcon className={cls} />;
    case "minibar":
      return <MinibarIcon className={cls} />;
    case "coffee":
      return <CoffeeMakerIcon className={cls} />;
    case "wardrobe":
      return <WardrobeIcon className={cls} />;
    case "bath":
      return <BathIcon className={cls} />;
    case "dining":
      return <DiningIcon className={cls} />;
  }
}

export function RoomDetailsModal({ room, onClose }: RoomDetailsModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [bookedConfirm, setBookedConfirm] = useState(false);

  const slideCount = room?.galleryImages.length ?? 0;

  useEffect(() => {
    setSlideIndex(0);
    setBookedConfirm(false);
  }, [room?.id]);

  useEffect(() => {
    if (!room || slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [room, slideCount]);

  useEffect(() => {
    if (!room) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-space-16 lg:p-space-40"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[350px] lg:max-w-[1600px] max-h-[92vh] lg:h-[860px] flex-col lg:flex-row overflow-hidden bg-surface-brand-subtle shadow-[0_16px_48px_rgba(0,0,0,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute right-space-12 top-space-12 lg:right-space-24 lg:top-space-24 z-20 flex h-[40px] w-[40px] lg:h-[48px] lg:w-[48px] items-center justify-center rounded-full bg-surface-page text-ink-primary shadow-[0_2px_8px_rgba(0,0,0,0.18)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
        >
          <CloseIcon className="h-[18px] w-[18px] lg:h-[22px] lg:w-[22px]" />
        </button>

        {/* Left photograph slider */}
        <div className="relative h-[280px] lg:h-full w-full lg:w-[873px] shrink-0 overflow-hidden bg-[#e5e0db]">
          {room.galleryImages.map((img, idx) => (
            <div
              key={`${room.id}-slide-${idx}`}
              className={`absolute inset-0 transition-opacity duration-500 ${
                idx === slideIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 350px, 873px"
                className="object-cover"
              />
            </div>
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] lg:h-[140px] bg-gradient-to-t from-black/55 to-transparent"
          />

          {/* Progress Dots matching Figma 639:11129 */}
          <div className="absolute bottom-[20px] left-space-16 lg:bottom-[32px] lg:left-space-32 z-10 flex items-center gap-[8px] lg:gap-[10px]">
            {room.galleryImages.map((_, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View photo ${idx + 1} of ${slideCount}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`relative overflow-hidden rounded-full bg-white/45 transition-all duration-300 ${
                    isActive
                      ? "h-[3px] w-[48px] lg:h-[4px] lg:w-[72px]"
                      : "h-[5px] w-[5px] lg:h-[6px] lg:w-[6px] hover:bg-white/80"
                  }`}
                >
                  {isActive && (
                    <span
                      key={slideIndex}
                      className="block h-full w-full bg-white animate-pillar-progress"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right info column */}
        <div className="flex flex-1 flex-col justify-between gap-space-24 lg:gap-space-40 overflow-y-auto p-space-24 lg:p-space-64">
          <div className="flex flex-col gap-space-32 lg:gap-space-64">
            <div className="flex flex-col gap-space-8 lg:gap-space-24">
              <h3
                id="room-modal-title"
                className="font-primary font-light text-[28px] leading-[31px] lg:text-[48px] lg:leading-[55px] text-ink-primary pr-space-40 lg:pr-space-48"
              >
                {room.name}
              </h3>
              <p className="font-secondary font-normal text-[14px] leading-[21px] lg:text-[18px] lg:leading-[32px] text-ink-secondary">
                {room.description}
              </p>
            </div>

            <div className="flex flex-col gap-space-16 lg:gap-[28px]">
              <div className="flex flex-col gap-space-12 lg:gap-space-16">
                <p className="font-secondary font-semibold text-[12px] leading-[18px] lg:text-[14px] tracking-[1.8px] uppercase text-ink-accent">
                  Room details
                </p>
                <p className="font-secondary font-normal text-[14px] leading-[21px] lg:text-body-md text-ink-primary">
                  {room.specifications}
                </p>
              </div>

              <div className="flex flex-col gap-space-12 lg:gap-space-16">
                <p className="font-secondary font-semibold text-[12px] leading-[18px] lg:text-[14px] tracking-[1.8px] uppercase text-ink-accent">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-x-space-24 gap-y-space-12 lg:gap-x-space-40 lg:gap-y-space-20">
                  {room.amenities.map((item) => (
                    <div key={item.label} className="flex items-center gap-[8px] lg:gap-space-12">
                      {renderAmenityIcon(item.icon)}
                      <span className="font-secondary font-normal text-[14px] leading-[21px] lg:text-[18px] lg:leading-[32px] text-ink-primary">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-space-12">
            {bookedConfirm && (
              <p role="status" className="font-secondary text-[14px] text-ink-accent">
                Reservation request noted for {room.name}. Use the booking search bar above or visit{" "}
                <a href="/contact-us" className="underline">
                  Contact Us
                </a>{" "}
                to finalize your dates.
              </p>
            )}
            <div className="flex items-end justify-between gap-space-12">
              <div className="flex flex-col gap-[2px] lg:gap-[4px]">
                <span className="font-secondary text-[13px] leading-[20px] lg:text-[16px] lg:leading-[24px] text-ink-secondary">
                  From
                </span>
                <div className="flex items-baseline gap-[6px] lg:gap-[8px]">
                  <span className="font-primary font-normal text-[28px] leading-[34px] lg:text-[32px] lg:leading-[38px] text-ink-primary">
                    {room.price}
                  </span>
                  <span className="font-secondary text-[13px] leading-[20px] lg:text-[16px] lg:leading-[24px] text-ink-secondary">
                    {room.modalRateUnit}
                  </span>
                </div>
              </div>

              {room.showModalCta !== false && (
                <Button
                  variant="primary"
                  onClick={() => {
                    fetch("/api/inquiries", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        source: "room-details-modal",
                        room: room.name,
                        price: `${room.price} ${room.modalRateUnit}`,
                        targetUrl: room.modalCtaUrl || "",
                        ...getStoredUtmParams(),
                      }),
                    }).catch(() => {});

                    const externalUrl = room.modalCtaUrl?.trim();
                    if (
                      externalUrl &&
                      (externalUrl.startsWith("https://") ||
                        externalUrl.startsWith("http://") ||
                        externalUrl.startsWith("/"))
                    ) {
                      if (externalUrl.startsWith("/")) {
                        window.location.href = externalUrl;
                      } else {
                        window.open(externalUrl, "_blank", "noopener,noreferrer");
                      }
                      return;
                    }

                    setBookedConfirm(true);
                  }}
                  className="shrink-0"
                >
                  {bookedConfirm ? "Request Noted" : room.modalCtaLabel || "Continue booking"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
