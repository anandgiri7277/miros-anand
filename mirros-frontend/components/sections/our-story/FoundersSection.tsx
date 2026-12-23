import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { FoundersSectionContent } from "@/types/content";

interface FoundersSectionProps {
  content: FoundersSectionContent;
}

export function FoundersSection({ content }: FoundersSectionProps) {
  return (
    <section className="w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-56">
        <div className="flex flex-col gap-space-16 lg:gap-space-24">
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

        <div className="flex flex-col gap-space-64 lg:gap-[96px]">
          {content.founders.map((founder) => {
            const portraitFirstDesktop = founder.layout === "text-right";
            return (
              <article
                key={founder.id}
                className="flex flex-col lg:flex-row lg:items-center gap-space-24 lg:gap-[96px]"
              >
                {/* Portrait (always first on mobile per Figma 647:10126 & 647:10134) */}
                <div
                  className={`relative h-[320px] sm:h-[420px] lg:h-[560px] w-full lg:w-[760px] shrink-0 overflow-hidden bg-[#dfe2dc] ${
                    portraitFirstDesktop ? "lg:order-first" : "lg:order-last"
                  }`}
                >
                  <Image
                    src={founder.portrait.src}
                    alt={founder.portrait.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Founder Copy */}
                <div className="flex flex-1 flex-col gap-space-16 lg:gap-[28px] lg:max-w-[744px]">
                  <h3 className="font-primary font-normal text-[28px] leading-[31px] lg:text-h3 text-ink-primary">
                    {founder.name}
                  </h3>
                  <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary">
                    {founder.bio}
                  </p>
                  <blockquote className="border-l-2 border-ink-accent pl-space-16 lg:pl-space-24 py-space-4 font-primary font-normal text-[22px] leading-[28px] lg:text-h4 text-ink-primary">
                    {founder.quote}
                  </blockquote>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
