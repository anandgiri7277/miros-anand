import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { OffersPageContent } from "@/types/content";

interface OffersHelpStripSectionProps {
  helpStrip: OffersPageContent["helpStrip"];
}

export function OffersHelpStripSection({ helpStrip }: OffersHelpStripSectionProps) {
  return (
    <section className="w-full bg-surface-brand-primary py-space-48 lg:py-[96px] px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-center lg:justify-between gap-space-24 lg:gap-space-64">
        <div className="flex max-w-[720px] flex-col gap-space-16">
          <CmsHeading
            as={helpStrip.headingTag}
            defaultAs="h3"
            className="font-primary font-light text-[32px] leading-[37px] lg:text-[48px] lg:leading-[55px] text-ink-inverse"
          >
            {helpStrip.heading}
          </CmsHeading>
          <p className="font-secondary font-normal text-[15px] leading-[23px] lg:text-[20px] lg:leading-[33px] text-ink-inverse">
            {helpStrip.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-12 lg:gap-space-16 shrink-0">
          <Button variant="outline-light" href={helpStrip.phoneHref}>
            {helpStrip.phoneLabel}
          </Button>
          <Button variant="outline-light" href={helpStrip.emailHref}>
            {helpStrip.emailLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
