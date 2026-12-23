import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { CtaBannerContent } from "@/types/content";

interface CtaBannerSectionProps {
  content: CtaBannerContent;
}

export function CtaBannerSection({ content }: CtaBannerSectionProps) {
  return (
    <section
      id="cta-book"
      className="relative flex h-[460px] lg:h-[600px] w-full items-center overflow-hidden bg-surface-inverse px-space-24 md:px-space-48 xl:px-space-160"
    >
      <Image
        src={content.backgroundImage.src}
        alt={content.backgroundImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(69.987deg, rgba(0, 0, 0, 0.5) 17.097%, rgba(255, 255, 255, 0) 86.825%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-container flex-col items-start gap-[14px] lg:gap-[41px]">
        <div className="flex flex-col gap-space-12">
          {content.eyebrow && (
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-inverse/90">
              {content.eyebrow}
            </p>
          )}
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[1.1] md:text-[58px] md:leading-[64px] lg:text-display-2 text-ink-inverse"
          >
            {content.headingLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </CmsHeading>
        </div>

        <div className="flex flex-wrap items-center gap-space-16 lg:gap-space-24">
          <div className="w-[210px]">
            <Button variant="outline-light" href={content.ctaHref} className="w-full">
              {content.ctaLabel}
            </Button>
          </div>
          {content.secondaryCtaLabel && content.secondaryCtaHref && (
            <Button
              variant="text-link"
              withArrow
              href={content.secondaryCtaHref}
              className="!text-ink-inverse hover:!text-ink-inverse/80"
            >
              {content.secondaryCtaLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
