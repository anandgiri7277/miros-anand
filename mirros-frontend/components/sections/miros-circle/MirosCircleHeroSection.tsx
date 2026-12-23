import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MembershipCard } from "@/components/sections/miros-circle/MembershipCard";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { HeaderContent, MirosCirclePageContent } from "@/types/content";

interface MirosCircleHeroSectionProps {
  header: HeaderContent;
  hero: MirosCirclePageContent["hero"];
}

export function MirosCircleHeroSection({ header, hero }: MirosCircleHeroSectionProps) {
  const [member, gold, black] = hero.cards;

  return (
    <section className="relative flex flex-col h-[640px] lg:h-[900px] w-full overflow-hidden bg-ink-primary">
      <Image
        src={hero.desktopImage.src}
        alt={hero.desktopImage.alt}
        fill
        priority
        sizes="100vw"
        className="hidden lg:block object-cover"
      />
      <Image
        src={hero.mobileImage.src}
        alt={hero.mobileImage.alt}
        fill
        priority
        sizes="100vw"
        className="lg:hidden object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/40"
      />

      <SiteHeader content={header} />

      <div className="relative z-10 mx-auto flex flex-1 w-full max-w-canvas items-end justify-between px-space-24 md:px-space-48 xl:px-space-160 pb-space-48 lg:pb-[96px]">
        <div className="flex max-w-[588px] flex-col gap-space-12 lg:gap-space-16">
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

        {/* Desktop 3-card diagonal fan matching Figma 875:887 */}
        {member && gold && black && (
          <div className="relative hidden xl:block h-[460px] w-[610px] shrink-0 self-center">
            <div className="absolute left-0 top-[170px] w-[380px] z-10">
              <MembershipCard card={member} />
            </div>
            <div className="absolute left-[110px] top-[90px] w-[380px] z-20">
              <MembershipCard card={gold} />
            </div>
            <div className="absolute left-[230px] top-[20px] w-[380px] z-30">
              <MembershipCard card={black} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
