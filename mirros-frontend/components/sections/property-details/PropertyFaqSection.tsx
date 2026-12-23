"use client";

import { useState } from "react";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { HeadingTag, PropertyFaqItem } from "@/types/content";

interface PropertyFaqSectionProps {
  id?: string;
  eyebrow: string;
  heading: string;
  headingTag?: HeadingTag;
  items: PropertyFaqItem[];
  scrollMarginClass?: string;
}

export function PropertyFaqSection({
  id = "faq",
  eyebrow,
  heading,
  headingTag,
  items,
  scrollMarginClass = "scroll-mt-[130px]",
}: PropertyFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id={id}
      className={`${scrollMarginClass} w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160`}
    >
      <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-start gap-space-32 lg:gap-space-120">
        <div className="flex flex-col gap-space-16 lg:gap-space-24 lg:w-[440px] shrink-0">
          <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
            {eyebrow}
          </p>
          <CmsHeading
            as={headingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] lg:text-[48px] lg:leading-[55px] text-ink-primary"
          >
            {heading}
          </CmsHeading>
        </div>

        <div className="flex flex-1 flex-col divide-y divide-stroke-divider border-t border-b border-stroke-divider">
          {items.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div key={item.id} className="py-space-24 lg:py-space-32">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-space-24 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                >
                  <span className="font-primary font-normal text-[20px] leading-[26px] lg:text-[28px] lg:leading-[32px] text-ink-primary">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative flex h-[24px] w-[24px] lg:h-[28px] lg:w-[28px] shrink-0 items-center justify-center text-ink-primary"
                  >
                    <span className="block h-[1.5px] w-[14px] lg:w-[16px] bg-current" />
                    <span
                      className={`absolute block h-[14px] lg:h-[16px] w-[1.5px] bg-current transition-transform duration-300 ${
                        isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100"
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-space-12 lg:pt-space-16 pl-space-32 lg:pl-space-64 font-secondary font-normal text-[16px] leading-[26px] lg:text-[18px] lg:leading-[32px] text-ink-secondary">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
