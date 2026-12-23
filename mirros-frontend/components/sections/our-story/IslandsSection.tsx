import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { IslandsSectionContent } from "@/types/content";

interface IslandsSectionProps {
  content: IslandsSectionContent;
}

export function IslandsSection({ content }: IslandsSectionProps) {
  return (
    <section className="w-full bg-surface-brand-subtle py-[56px] lg:py-space-120 overflow-hidden">
      <div className="mx-auto flex w-full max-w-canvas flex-col gap-space-32 lg:gap-space-48 px-space-24 md:px-space-48 xl:px-space-160">
        <div className="flex flex-col gap-[13px] lg:gap-space-14 max-w-[900px]">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {content.eyebrow}
          </p>
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
          >
            {content.heading}
          </CmsHeading>
        </div>

        <div className="flex lg:grid lg:grid-cols-3 gap-space-16 lg:gap-space-32 overflow-x-auto lg:overflow-visible no-scrollbar -mx-space-24 px-space-24 lg:mx-0 lg:px-0">
          {content.cards.map((card) => (
            <article
              key={card.id}
              className="group flex w-[310px] lg:w-auto shrink-0 flex-col gap-[18px] lg:gap-space-24"
            >
              <div className="relative h-[200px] sm:h-[240px] lg:h-[310px] w-full overflow-hidden bg-surface-page">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(max-width: 1024px) 310px, 512px"
                  className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                />
              </div>

              <div className="flex flex-col gap-space-8 lg:gap-space-12">
                <h3 className="font-primary font-normal text-[24px] leading-[30px] lg:text-h4 text-ink-primary">
                  {card.title}
                </h3>
                <p className="font-secondary font-normal text-body-md lg:text-body-lg text-ink-secondary">
                  {card.description}
                </p>
              </div>

              <div className="mt-auto">
                <Button variant="text-link" withArrow href={card.href}>
                  {card.ctaLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
