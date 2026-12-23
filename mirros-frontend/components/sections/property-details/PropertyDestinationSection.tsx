import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent } from "@/types/content";

interface PropertyDestinationSectionProps {
  destinationStory: PropertyDetailsPageContent["destinationStory"];
}

export function PropertyDestinationSection({ destinationStory }: PropertyDestinationSectionProps) {
  return (
    <section
      id="destination"
      className="scroll-mt-[130px] w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160 overflow-hidden"
    >
      <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-center lg:justify-between gap-space-32 lg:gap-[100px]">
        <div className="flex flex-col gap-space-20 lg:gap-space-32 lg:max-w-[712px]">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {destinationStory.eyebrow}
          </p>
          <CmsHeading
            as={destinationStory.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {destinationStory.heading}
          </CmsHeading>
          <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-secondary">
            {destinationStory.description}
          </p>

          <div className="flex flex-col gap-space-12 pt-space-20">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] lg:text-eyebrow tracking-[1.8px] uppercase text-ink-accent">
              {destinationStory.connectedLabel}
            </p>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-primary">
              {destinationStory.connectedPlaces}
            </p>
          </div>
        </div>

        {/* Terracotta Circle + Blob Visual matching Figma 647:9315 */}
        <div className="relative mx-auto lg:mx-0 flex h-[325px] w-[340px] sm:h-[440px] sm:w-[460px] lg:h-[600px] lg:w-[628px] shrink-0 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-surface-brand-primary"
          />
          <div className="relative z-10 h-[321px] w-[236px] sm:h-[435px] sm:w-[320px] lg:h-[594px] lg:w-[437px] overflow-hidden rounded-[220px]">
            <Image
              src={destinationStory.image.src}
              alt={destinationStory.image.alt}
              fill
              sizes="(max-width: 1024px) 236px, 437px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
