import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyDetailsPageContent } from "@/types/content";

interface PropertyOffersSectionProps {
  offersSection: PropertyDetailsPageContent["offersSection"];
}

export function PropertyOffersSection({ offersSection }: PropertyOffersSectionProps) {
  return (
    <section className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160 overflow-hidden">
      <div className="mx-auto flex w-full max-w-container flex-col xl:flex-row xl:items-center gap-space-32 xl:gap-space-120">
        {/* Left intro column */}
        <div className="flex flex-col gap-space-16 lg:gap-space-40 xl:w-[440px] shrink-0">
          <div className="flex flex-col gap-space-8 lg:gap-space-24">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {offersSection.eyebrow}
            </p>
            <CmsHeading
              as={offersSection.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {offersSection.headingLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </CmsHeading>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[18px] lg:leading-[32px] text-ink-secondary">
              {offersSection.description}
            </p>
          </div>

          <div className="hidden xl:block">
            <Button variant="primary" href={offersSection.ctaHref}>
              {offersSection.ctaLabel}
            </Button>
          </div>
        </div>

        {/* Right 3 offer cards (mobile carousel -> desktop 3 cols) */}
        <div className="flex md:grid md:grid-cols-3 flex-1 gap-space-24 lg:gap-space-32 overflow-x-auto md:overflow-visible no-scrollbar scroll-smooth -mx-space-24 px-space-24 md:mx-0 md:px-0 min-w-0">
          {offersSection.cards.map((card) => (
            <article
              key={card.id}
              className="group flex w-[290px] md:w-auto shrink-0 flex-col gap-space-20"
            >
              <div className="relative h-[340px] lg:h-[460px] w-full overflow-hidden bg-surface-brand-subtle">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(max-width: 768px) 290px, 325px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                />
                <span className="absolute left-space-8 top-space-8 z-10 bg-surface-page px-space-14 py-space-8 font-secondary font-semibold text-tag uppercase text-ink-primary">
                  {card.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-space-12 lg:gap-space-20">
                <h3 className="font-primary font-normal text-[25px] leading-[29px] lg:text-h4 text-ink-primary">
                  {card.title}
                </h3>
                <p className="font-secondary font-normal text-body-md text-ink-secondary">
                  {card.description}
                </p>
                {card.inclusionsLine && (
                  <p className="font-secondary font-normal text-[13px] leading-[20px] text-ink-primary">
                    {card.inclusionsLine}
                  </p>
                )}
                {card.termsLine && (
                  <p className="font-secondary font-normal text-[12px] leading-[18px] text-ink-secondary">
                    {card.termsLine}
                  </p>
                )}
                <div className="mt-auto">
                  <Button variant="text-link-strong" withArrow href={card.href}>
                    {card.ctaLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="xl:hidden">
          <Button variant="primary" href={offersSection.ctaHref} className="w-full sm:w-auto">
            {offersSection.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
