import { CmsHeading } from "@/components/ui/CmsHeading";
import { CmsRichText } from "@/components/ui/CmsRichText";
import type { LegalPageContent } from "@/types/content";

interface LegalContentSectionProps {
  content: LegalPageContent;
}

export function LegalContentSection({ content }: LegalContentSectionProps) {
  const copyMaxWidth =
    content.desktopCopyMaxWidth === "narrow" ? "lg:max-w-[1228px]" : "lg:max-w-none";

  return (
    <section className="w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 pt-[56px] pb-[56px] lg:pt-space-72 lg:pb-space-120">
      <div className="mx-auto flex w-full max-w-container flex-col">
        <div className="flex flex-col gap-space-16 lg:pb-space-48">
          <CmsHeading
            as={content.headingTag}
            defaultAs="h1"
            className="font-primary font-light text-[44px] leading-[48px] lg:text-display-2 text-ink-primary"
          >
            {content.title}
          </CmsHeading>
          <div aria-hidden="true" className="h-px w-full bg-[#c8beb9] lg:hidden" />
        </div>

        <div aria-hidden="true" className="hidden lg:block h-px w-full bg-[#c7c7c2]" />

        <div
          className={`pt-[30px] lg:pt-[96px] px-[7.5px] lg:px-0 font-secondary font-normal text-[16px] leading-[28px] text-[#666666] lg:text-[22px] lg:leading-[1.6] lg:text-ink-cookie-body space-y-space-24 lg:space-y-space-16 ${copyMaxWidth}`}
        >
          <CmsRichText blocks={content.paragraphs} paragraphClassName="whitespace-pre-line" />
        </div>
      </div>
    </section>
  );
}
