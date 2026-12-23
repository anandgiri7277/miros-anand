import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { MirosCirclePageContent } from "@/types/content";

interface CircleIntroductionSectionProps {
  introduction: MirosCirclePageContent["introduction"];
}

export function CircleIntroductionSection({ introduction }: CircleIntroductionSectionProps) {
  return (
    <section
      id="overview"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-40 lg:gap-space-64">
        <div className="flex flex-col lg:flex-row lg:items-center gap-space-24 lg:gap-space-120">
          <div className="flex flex-col gap-space-12 lg:gap-space-16 lg:w-[700px] shrink-0">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {introduction.eyebrow}
            </p>
            <CmsHeading
              as={introduction.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {introduction.heading}
            </CmsHeading>
          </div>

          <div className="flex flex-1 flex-col gap-space-16 lg:gap-space-24">
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-primary">
              {introduction.description}
            </p>

            <div className="flex items-center gap-space-16 pt-space-8 lg:pt-space-16">
              <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                {introduction.coBrandLabel}
              </span>
              <div className="relative h-[44px] w-[88px] lg:h-[60px] lg:w-[120px] shrink-0">
                <Image
                  src={introduction.coBrandLogo.src}
                  alt={introduction.coBrandLogo.alt}
                  fill
                  sizes="120px"
                  className="object-contain object-left"
                />
              </div>
            </div>
          </div>
        </div>

        {introduction.highlights && introduction.highlights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-24 lg:gap-space-32 border-t border-stroke-divider pt-space-32 lg:pt-space-40">
            {introduction.highlights.map((item) => (
              <div key={item.number} className="flex flex-col gap-space-12">
                <span className="font-primary font-normal text-[28px] leading-none text-ink-accent">
                  {item.number}
                </span>
                <h3 className="font-primary font-normal text-[22px] leading-[28px] text-ink-primary">
                  {item.title}
                </h3>
                <p className="font-secondary font-normal text-[15px] leading-[23px] text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Terracotta Founder Quote Card matching Figma 875:909 */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-space-24 lg:gap-space-120 bg-surface-brand-primary p-space-24 lg:px-space-24 lg:py-[28px]">
          <div className="relative aspect-square w-full sm:w-[320px] lg:h-[480px] lg:w-[480px] shrink-0 overflow-hidden bg-surface-brand-subtle">
            <Image
              src={introduction.founderImage.src}
              alt={introduction.founderImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-space-24 lg:gap-space-32">
            <blockquote className="font-primary font-normal text-[22px] leading-[30px] lg:text-[28px] lg:leading-[32px] text-ink-inverse">
              {introduction.founderQuote}
            </blockquote>

            <div className="flex flex-col gap-space-4">
              <p className="font-primary font-normal text-[20px] leading-[26px] lg:text-[24px] lg:leading-[31px] text-ink-inverse">
                {introduction.founderName}
              </p>
              <p className="font-secondary font-normal text-[14px] leading-[21px] text-ink-inverse/90">
                {introduction.founderRole}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
