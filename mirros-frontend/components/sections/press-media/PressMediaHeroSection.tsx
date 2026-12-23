import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { HeaderContent, PressMediaHeroContent } from "@/types/content";

interface PressMediaHeroSectionProps {
  header: HeaderContent;
  hero: PressMediaHeroContent;
}

export function PressMediaHeroSection({ header, hero }: PressMediaHeroSectionProps) {
  return (
    <section
      aria-label="Press and Media hero"
      className="relative flex h-[380px] lg:h-[550px] w-full flex-col justify-between overflow-hidden bg-black"
    >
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
        alt={hero.overlayImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/25" />

      <SiteHeader content={header} />

      <div className="relative z-10 mx-auto w-full max-w-canvas px-space-16 md:px-space-48 xl:px-space-160 pb-space-16 lg:pb-[80px]">
        <CmsHeading
          as={hero.headingTag}
          defaultAs="h1"
          className="font-primary font-light text-[44px] leading-[48px] lg:text-display-2 text-ink-inverse"
        >
          {hero.title}
        </CmsHeading>
      </div>
    </section>
  );
}
