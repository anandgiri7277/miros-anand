import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent } from "@/types/content";

interface PropertyCtaSectionProps {
  ctaBanner: PropertyDetailsPageContent["ctaBanner"];
}

export function PropertyCtaSection({ ctaBanner }: PropertyCtaSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-ink-primary py-[72px] lg:py-space-120 px-space-20 md:px-space-48 xl:px-space-160 lg:min-h-[600px] flex items-center">
      <Image
        src={ctaBanner.backgroundImage.src}
        alt={ctaBanner.backgroundImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#14211c]/[0.69]" />

      <div className="relative z-10 mx-auto flex w-full max-w-container flex-col items-center text-center gap-space-16 lg:gap-[30px]">
        <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-inverse">
          {ctaBanner.eyebrow}
        </p>
        <CmsHeading
          as={ctaBanner.headingTag}
          defaultAs="h2"
          className="font-primary font-light text-[38px] leading-[42px] md:text-[56px] md:leading-[64px] lg:text-display-2 text-ink-inverse"
        >
          {ctaBanner.heading}
        </CmsHeading>
        <p className="max-w-[505px] font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-inverse">
          {ctaBanner.description}
        </p>
        <div className="pt-space-12">
          <Button variant="outline-light" href={ctaBanner.ctaHref} className="w-[210px]">
            {ctaBanner.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
