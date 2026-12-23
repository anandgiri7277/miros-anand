import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent } from "@/types/content";

interface PropertyIntroSectionProps {
  intro: PropertyDetailsPageContent["intro"];
}

export function PropertyIntroSection({ intro }: PropertyIntroSectionProps) {
  return (
    <section
      id="overview"
      className="scroll-mt-[130px] w-full bg-surface-page pt-[56px] pb-[24px] lg:pt-space-72 lg:pb-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-[56px]">
        <div className="flex flex-col lg:flex-row lg:items-start gap-space-20 lg:gap-space-120">
          <div className="flex flex-col gap-space-20 lg:gap-space-32 lg:w-[676px] shrink-0">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {intro.eyebrow}
            </p>
            <CmsHeading
              as={intro.headingTag}
              defaultAs="h2"
              className="whitespace-pre-line font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {intro.heading}
            </CmsHeading>
          </div>

          <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-secondary">
            {intro.description}
          </p>
        </div>

        <div className="relative h-[400px] lg:h-[600px] w-full overflow-hidden bg-surface-brand-subtle">
          <Image
            src={intro.desktopImage.src}
            alt={intro.desktopImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1600px"
            className="hidden lg:block object-cover"
          />
          <Image
            src={intro.mobileImage.src}
            alt={intro.mobileImage.alt}
            fill
            sizes="100vw"
            className="lg:hidden object-cover"
          />
        </div>
      </div>
    </section>
  );
}
