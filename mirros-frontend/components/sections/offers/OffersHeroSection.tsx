import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { HeaderContent, OffersPageContent } from "@/types/content";

interface OffersHeroSectionProps {
  header: HeaderContent;
  hero: OffersPageContent["hero"];
}

export function OffersHeroSection({ header, hero }: OffersHeroSectionProps) {
  return (
    <section className="relative flex flex-col h-[380px] lg:h-[550px] w-full overflow-hidden bg-ink-primary">
      <Image
        src={hero.backgroundImage.src}
        alt={hero.backgroundImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <Image
        src={hero.overlayImage.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" />

      <SiteHeader content={header} />

      <div className="relative z-10 mx-auto flex flex-1 w-full max-w-canvas flex-col justify-end px-space-24 md:px-space-48 xl:px-space-160 pb-space-40 lg:pb-[96px]">
        <div className="flex max-w-[640px] flex-col gap-space-8 lg:gap-space-16">
          <CmsHeading
            as={hero.headingTag}
            defaultAs="h1"
            className="font-primary font-light text-[44px] leading-[48px] lg:text-display-2 text-ink-inverse"
          >
            {hero.title}
          </CmsHeading>
          <p className="font-secondary font-normal text-[15px] leading-[23px] lg:text-[20px] lg:leading-[33px] text-ink-inverse">
            {hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
