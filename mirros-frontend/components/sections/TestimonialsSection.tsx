"use client";

import { useEffect, useState } from "react";
import type { TestimonialsContent } from "@/types/content";

interface TestimonialsSectionProps {
  content: TestimonialsContent;
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Figma 536:2972: Auto-plays every 10s, slides out left / in right (ease-in-out 800ms)
  useEffect(() => {
    if (isPaused || content.items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.items.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [isPaused, content.items.length]);

  return (
    <section
      aria-label="Guest testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-surface-page pt-[56px] pb-[40px] lg:pt-[78px] lg:pb-space-72 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-[899px] flex-col items-center">
        {/* Fixed quotation mark matching Figma 536:2822 / 617:7907 */}
        <span
          aria-hidden="true"
          className="font-primary font-normal text-[84px] leading-[60px] lg:text-[128px] lg:leading-[72px] text-icon-accent select-none"
        >
          ”
        </span>

        {/* Auto-sliding viewport */}
        <div className="relative w-full max-w-[851px] overflow-hidden mt-space-4 lg:mt-space-16">
          <div
            className="flex transition-transform duration-800 ease-in-out"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {content.items.map((item) => (
              <figure
                key={item.id}
                className="w-full shrink-0 flex flex-col items-center px-space-4 lg:px-space-8 pt-[10px]"
              >
                <blockquote className="max-w-[788px] pb-[28px] lg:pb-space-40 font-secondary font-normal text-[19px] leading-[1.4] md:text-[26px] md:leading-[34px] lg:text-quote text-ink-primary text-center">
                  {item.quote}
                </blockquote>
                <figcaption className="flex flex-col items-center gap-space-2 text-center">
                  <span className="font-secondary font-medium lg:font-normal text-[15px] leading-[1.55] lg:text-lead text-ink-primary lg:text-ink-author">
                    {item.author}
                  </span>
                  <span className="font-secondary font-normal text-[12px] leading-[1.55] lg:text-body-md text-ink-secondary lg:text-ink-disabled">
                    {item.location}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
