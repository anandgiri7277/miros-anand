import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PropertyIntroContent } from "@/types/content";

interface PropertyIntroSectionProps {
  content: PropertyIntroContent;
}

export function PropertyIntroSection({ content }: PropertyIntroSectionProps) {
  return (
    <section className="w-full bg-surface-page py-[56px] pb-space-24 lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-56">
        <div className="flex flex-col lg:flex-row lg:items-start gap-space-20 lg:gap-space-120">
          <div className="flex flex-col gap-space-12 lg:gap-space-32 lg:w-[676px] shrink-0">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {content.eyebrow}
            </p>
            <CmsHeading
              as={content.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              <span className="lg:hidden">{content.mobileHeading}</span>
              <span className="hidden lg:block">
                {content.headingLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </CmsHeading>
          </div>

          <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary lg:flex-1">
            {content.description}
          </p>
        </div>

        {/* Neral photo collage (647:9122 Desktop / 647:10155 Mobile) */}
        <div className="relative h-[400px] lg:h-[600px] w-full overflow-hidden bg-surface-page-warm">
          <Image
            src={content.collageMobile.src}
            alt={content.collageMobile.alt}
            fill
            sizes="100vw"
            className="object-cover md:hidden"
          />
          <Image
            src={content.collageDesktop.src}
            alt={content.collageDesktop.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1600px"
            className="hidden md:block object-cover"
          />
        </div>
      </div>
    </section>
  );
}
