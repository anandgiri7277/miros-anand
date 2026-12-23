"use client";

import Image from "next/image";
import { useState } from "react";
import { RoomDetailsModal } from "@/components/sections/property-details/RoomDetailsModal";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent, PropertyRoomItem } from "@/types/content";

interface PropertyRoomsSectionProps {
  roomsSection: PropertyDetailsPageContent["roomsSection"];
}

export function PropertyRoomsSection({ roomsSection }: PropertyRoomsSectionProps) {
  const [selectedRoom, setSelectedRoom] = useState<PropertyRoomItem | null>(null);

  return (
    <section
      id="rooms"
      className="scroll-mt-[130px] w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160 overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-[56px]">
        <div className="flex flex-col gap-space-16 lg:gap-space-24">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {roomsSection.eyebrow}
          </p>
          <CmsHeading
            as={roomsSection.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {roomsSection.heading}
          </CmsHeading>
        </div>

        {/* Desktop 3-column grid / Mobile horizontal carousel */}
        <div className="flex md:grid md:grid-cols-3 gap-space-24 lg:gap-space-40 overflow-x-auto md:overflow-visible no-scrollbar scroll-smooth -mx-space-24 px-space-24 md:mx-0 md:px-0">
          {roomsSection.rooms.map((room) => (
            <article
              key={room.id}
              className="group flex w-[318px] md:w-auto shrink-0 flex-col gap-space-24"
            >
              <button
                type="button"
                onClick={() => setSelectedRoom(room)}
                className="relative h-[260px] lg:h-[420px] w-full overflow-hidden bg-surface-page text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <Image
                  src={room.image.src}
                  alt={room.image.alt}
                  fill
                  sizes="(max-width: 768px) 318px, 507px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                />
              </button>

              <div className="flex flex-col gap-[14px]">
                <h3 className="font-primary font-normal text-[28px] leading-[31px] lg:text-[36px] lg:leading-[40px] text-ink-primary">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="text-left hover:text-ink-accent transition-colors"
                  >
                    {room.name}
                  </button>
                </h3>
                <p className="font-secondary font-normal text-body-md text-ink-secondary">
                  {room.detailsSummary}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between gap-space-12">
                <div className="flex items-baseline gap-[6px]">
                  <span className="font-primary font-normal text-[28px] leading-[34px] lg:text-[32px] lg:leading-[38px] text-ink-primary">
                    {room.price}
                  </span>
                  <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                    {room.priceSuffix}
                  </span>
                </div>

                <Button
                  variant="primary"
                  onClick={() => setSelectedRoom(room)}
                  className="shrink-0"
                >
                  {room.ctaLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <RoomDetailsModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}
