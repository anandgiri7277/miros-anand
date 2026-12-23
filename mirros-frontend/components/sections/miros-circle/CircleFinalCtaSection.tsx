import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { MirosCirclePageContent } from "@/types/content";

interface CircleFinalCtaSectionProps {
  finalInvitation: MirosCirclePageContent["finalInvitation"];
}

export function CircleFinalCtaSection({ finalInvitation }: CircleFinalCtaSectionProps) {
  return (
    <section className="relative flex min-h-[420px] lg:min-h-[600px] w-full items-center overflow-hidden bg-ink-primary py-[72px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <Image
        src={finalInvitation.backgroundImage.src}
        alt={finalInvitation.backgroundImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center text-center gap-space-20 lg:gap-space-24">
        <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-inverse">
          {finalInvitation.eyebrow}
        </p>
        <CmsHeading
          as={finalInvitation.headingTag}
          defaultAs="h2"
          className="font-primary font-light text-[36px] leading-[42px] md:text-[56px] md:leading-[64px] lg:text-display-2 text-ink-inverse"
        >
          {finalInvitation.heading}
        </CmsHeading>
        <div className="pt-space-8">
          <Button variant="outline-light" href="#enquire" className="w-[210px]">
            {finalInvitation.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
