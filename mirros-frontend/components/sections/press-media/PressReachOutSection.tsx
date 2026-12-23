import { CmsHeading } from "@/components/ui/CmsHeading";
import type { PressMediaContactCardContent } from "@/types/content";

interface PressReachOutSectionProps {
  content: PressMediaContactCardContent;
}

export function PressReachOutSection({ content }: PressReachOutSectionProps) {
  return (
    <section
      aria-label="Press and media contact"
      className="w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 pb-space-48 lg:pb-space-120"
    >
      <div className="mx-auto flex w-full max-w-container flex-col items-center justify-center bg-surface-brand-subtle px-space-24 py-space-48 lg:px-space-64 lg:py-[80px] text-center gap-[28px] lg:gap-space-48">
        <div className="flex flex-col items-center gap-space-12 lg:gap-space-24">
          <p className="font-secondary font-semibold uppercase text-[12px] leading-[18px] tracking-[1.8px] lg:text-meta text-ink-accent">
            {content.eyebrow}
          </p>
          <CmsHeading
            as={content.headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[32px] leading-[37px] lg:text-h2 text-ink-primary"
          >
            {content.heading}
          </CmsHeading>
        </div>

        <div className="flex flex-col items-center gap-space-12 lg:gap-space-20">
          <a
            href={content.phoneHref}
            className="font-secondary font-normal text-[19px] leading-[27px] lg:text-lead text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-none focus-visible:underline"
          >
            {content.phoneLabel}
          </a>
          <a
            href={content.emailHref}
            className="font-secondary font-normal text-[19px] leading-[27px] lg:text-lead text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:underline"
          >
            {content.email}
          </a>
        </div>
      </div>
    </section>
  );
}
