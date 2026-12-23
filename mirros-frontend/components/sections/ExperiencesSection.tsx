import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ExperienceCardItem, ExperiencesContent } from "@/types/content";

interface ExperiencesSectionProps {
  content: ExperiencesContent;
}

function ExperienceCard({
  card,
  className = "",
  sizes,
}: {
  card: ExperienceCardItem;
  className?: string;
  sizes: string;
}) {
  return (
    <Link
      href={card.href}
      className={`group relative flex flex-col justify-end overflow-hidden p-space-24 lg:p-space-32 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(23, 32, 22, 0) 0%, rgba(23, 32, 22, 0.03) 45%, rgba(23, 32, 22, 0.75) 100%)",
        }}
      />
      <div className="relative z-10 flex flex-col gap-space-12">
        <span className="font-secondary font-semibold text-tag uppercase text-ink-inverse">
          {card.tag}
        </span>
        <h3 className="font-primary font-normal text-[28px] leading-[34px] lg:text-h3 text-ink-inverse">
          {card.titleLines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </h3>
        {card.description && (
          <p className="font-secondary font-normal text-body-md lg:text-body-lg text-ink-inverse">
            {card.description}
          </p>
        )}
      </div>
    </Link>
  );
}

export function ExperiencesSection({ content }: ExperiencesSectionProps) {
  const explore = content.cards.find((c) => c.id === "explore");
  const indulge = content.cards.find((c) => c.id === "indulge");
  const unwind = content.cards.find((c) => c.id === "unwind");
  const connect = content.cards.find((c) => c.id === "connect");

  return (
    <section
      id="experiences"
      className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-56">
        <SectionHeader
          eyebrow={content.eyebrow}
          heading={content.heading}
          headingAs={content.headingTag}
          eyebrowClassName="text-[12px] leading-[1.3] tracking-[1.8px] lg:text-eyebrow"
          headingClassName="text-[38px] leading-[1.1] md:text-[52px] md:leading-[58px] lg:text-h1"
          rightSlot={
            <Button variant="text-link" withArrow href={content.ctaHref}>
              {content.ctaLabel}
            </Button>
          }
        />

        <div className="flex flex-col lg:flex-row gap-space-24 lg:h-[718px] w-full">
          {explore && (
            <ExperienceCard
              card={explore}
              sizes="(max-width: 1024px) 100vw, 720px"
              className="h-[380px] sm:h-[440px] lg:h-full lg:w-[45%] xl:w-[720px] shrink-0"
            />
          )}

          <div className="flex flex-1 flex-col gap-space-24 min-w-0">
            {indulge && (
              <ExperienceCard
                card={indulge}
                sizes="(max-width: 1024px) 100vw, 856px"
                className="h-[260px] sm:h-[300px] lg:h-[342px] w-full shrink-0"
              />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-24 flex-1">
              {unwind && (
                <ExperienceCard
                  card={unwind}
                  sizes="(max-width: 640px) 100vw, 416px"
                  className="h-[260px] sm:h-[300px] lg:h-full"
                />
              )}
              {connect && (
                <ExperienceCard
                  card={connect}
                  sizes="(max-width: 640px) 100vw, 416px"
                  className="h-[260px] sm:h-[300px] lg:h-full"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
