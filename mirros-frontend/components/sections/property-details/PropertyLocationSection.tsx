import Image from "next/image";
import { GooglePropertyMap } from "@/components/sections/property-details/GooglePropertyMap";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent } from "@/types/content";

interface PropertyLocationSectionProps {
  locationSection: PropertyDetailsPageContent["locationSection"];
}

export function PropertyLocationSection({ locationSection }: PropertyLocationSectionProps) {
  return (
    <section
      id="location"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-20 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-center gap-space-24 lg:gap-[100px]">
        {/* Mobile Header (shown above map on <lg) */}
        <div className="flex flex-col gap-space-12 lg:hidden">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] uppercase text-ink-accent">
            {locationSection.eyebrow}
          </p>
          <CmsHeading
            as={locationSection.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[32px] leading-[37px] text-ink-primary"
          >
            {locationSection.heading}
          </CmsHeading>
        </div>

        {/* Left Map Canvas (Live Google Map when lat/long set, otherwise illustrative image) */}
        <div className="relative h-[256px] sm:h-[400px] lg:h-[600px] w-full lg:w-[820px] shrink-0 overflow-hidden bg-[#e8e0d0]">
          {locationSection.latitude != null && locationSection.longitude != null ? (
            <GooglePropertyMap
              latitude={locationSection.latitude}
              longitude={locationSection.longitude}
              markerLabel={locationSection.markerLabel}
            />
          ) : (
            <>
              <Image
            src={locationSection.mapImage.src}
            alt={locationSection.mapImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 820px"
            className="object-cover"
          />

          {/* Road & District Overlays matching Figma 647:9268 */}
          <span className="absolute right-[18%] top-[32%] font-secondary font-semibold text-[9px] sm:text-[13px] tracking-[2.5px] text-ink-label uppercase">
            {locationSection.cityLabel}
          </span>
          <span className="absolute left-[14%] top-[37%] font-secondary italic text-[9px] sm:text-[13px] text-[#4a6741]">
            {locationSection.parkLabel}
          </span>
          <span className="absolute left-[55%] top-[26%] font-secondary text-[8px] sm:text-[11px] tracking-[0.5px] text-[#7a7060]">
            {locationSection.roadLabels[0]}
          </span>
          <span className="absolute left-[24%] top-[51%] font-secondary text-[8px] sm:text-[10px] tracking-[0.3px] text-[#7a7060]">
            {locationSection.roadLabels[1]}
          </span>

          {/* Property Marker + Halo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              <span className="absolute h-[76px] w-[76px] lg:h-[120px] lg:w-[120px] rounded-full bg-[#2c5f2e]/10" />
              <span className="absolute h-[54px] w-[54px] lg:h-[88px] lg:w-[88px] rounded-full bg-[#2c5f2e]/5" />
              <div className="relative flex h-[32px] w-[32px] lg:h-[48px] lg:w-[48px] items-center justify-center rounded-full bg-ink-primary text-ink-inverse shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                <span className="font-primary text-[18px] lg:text-[28px] leading-none">M</span>
              </div>
            </div>
            <span className="h-[8px] w-[3px] lg:h-[12px] lg:w-[4px] rounded-full bg-ink-primary -mt-[2px]" />
            <div className="mt-space-4 rounded-[6px] border border-[#d4c9a8] bg-surface-warm px-space-12 py-space-6 lg:px-[18px] lg:py-space-12 shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
              <p className="font-primary text-[14px] lg:text-[24px] lg:leading-[31px] text-ink-primary whitespace-nowrap">
                {locationSection.markerLabel}
              </p>
            </div>
          </div>

          {/* Scale bar */}
          <div className="absolute bottom-[16px] left-[16px] lg:bottom-[28px] lg:left-[28px] flex items-center gap-[6px]">
            <span className="h-[2px] lg:h-[3px] w-[36px] lg:w-[60px] rounded-sm bg-ink-secondary" />
            <span className="font-secondary text-[9px] lg:text-[10px] text-ink-secondary">
              {locationSection.scaleLabel}
            </span>
          </div>

          {/* North indicator */}
          <div className="absolute right-[16px] top-[16px] lg:right-[28px] lg:top-[28px] flex flex-col items-center gap-[4px]">
            <div className="flex h-[24px] w-[24px] lg:h-[32px] lg:w-[32px] items-center justify-center rounded-full border border-[#d4c9a8] bg-surface-warm shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="text-ink-primary"
              >
                <path
                  d="M9 14V4M9 4L4.5 8.5M9 4L13.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-secondary font-bold text-[9px] lg:text-[10px] text-ink-primary">
              N
            </span>
          </div>
            </>
          )}
        </div>

        {/* Right How to Reach Details */}
        <div className="flex flex-1 flex-col gap-space-24 lg:gap-[28px]">
          <div className="hidden lg:flex flex-col gap-[28px]">
            <p className="font-secondary font-semibold text-eyebrow uppercase text-ink-accent">
              {locationSection.eyebrow}
            </p>
            <CmsHeading
              as={locationSection.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-h1 text-ink-primary"
            >
              {locationSection.heading}
            </CmsHeading>
          </div>

          <div className="flex flex-col divide-y divide-stroke-divider border-t border-b border-stroke-divider">
            {locationSection.rows.map((row) => (
              <div
                key={row.category}
                className="flex flex-col lg:flex-row gap-space-6 lg:gap-[28px] py-[18px] lg:py-[22px]"
              >
                <p className="lg:w-[140px] shrink-0 font-secondary font-semibold text-[12px] leading-[18px] lg:text-[14px] tracking-[1.8px] uppercase text-ink-secondary">
                  {row.category}
                </p>
                <div className="flex flex-col gap-space-4 font-secondary font-normal text-[16px] leading-[26px] lg:text-[18px] lg:leading-[32px] text-ink-primary">
                  {row.details.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
