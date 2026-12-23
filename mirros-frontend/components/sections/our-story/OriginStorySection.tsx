import Image from "next/image";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { OriginStoryContent } from "@/types/content";

interface OriginStorySectionProps {
  content: OriginStoryContent;
}

const ORIGIN_BLOB_PATH =
  "M235.58 0.27 C285.65 -2.49 337.68 16.03 375.96 49.51 C399.45 70.06 418.03 96.17 428.42 126.37 C464.02 229.84 378.37 243.48 381.91 309.12 C384.18 351.44 427.46 374.65 431.77 427.08 C434.68 462.46 419.37 496.77 397.81 523.28 C359.80 570.01 309.87 588.56 252.97 593.50 C252.58 593.53 252.19 593.56 251.79 593.58 C195.36 597.16 138.11 573.02 96.71 534.41 C35.74 477.91 2.43 391.70 0.12 307.18 C-3.82 162.78 87.57 9.24 235.58 0.27 Z";

export function OriginStorySection({ content }: OriginStorySectionProps) {
  return (
    <section className="w-full bg-surface-page-warm py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160">
      <div className="mx-auto flex w-full max-w-container flex-col lg:flex-row lg:items-center gap-space-32 lg:gap-[80px] xl:gap-space-160">
        <div className="flex flex-1 flex-col gap-space-20 lg:gap-space-40 lg:max-w-[765px]">
          <div className="flex flex-col gap-space-8 lg:gap-space-24">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {content.eyebrow}
            </p>
            <CmsHeading
              as={content.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[64px] md:leading-[70px] xl:text-[96px] xl:leading-[102px] text-ink-primary"
            >
              {content.headline}
            </CmsHeading>
          </div>

          <div className="flex flex-col gap-space-12 lg:gap-space-16">
            <p className="font-primary font-normal text-[25px] leading-[29px] lg:text-h3 text-ink-primary">
              {content.statement}
            </p>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary whitespace-pre-line">
              {content.body}
            </p>
          </div>
        </div>

        {/* Circle (#bf846f) + exact Figma Bezier blob-clipped photo */}
        <div className="relative mx-auto lg:mx-0 w-full max-w-[342px] sm:max-w-[440px] lg:max-w-[628px] aspect-[628/600] shrink-0">
          <svg
            viewBox="0 0 628.331 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-full w-full"
          >
            <ellipse cx="314.165" cy="300" rx="314.165" ry="300" fill="#BF846F" />
          </svg>

          <svg width="0" height="0" aria-hidden="true" className="absolute">
            <defs>
              <clipPath id="origin-story-blob-clip" clipPathUnits="objectBoundingBox">
                <path transform="scale(0.0022878, 0.0016837)" d={ORIGIN_BLOB_PATH} />
              </clipPath>
            </defs>
          </svg>

          <div
            style={{ clipPath: "url(#origin-story-blob-clip)" }}
            className="absolute left-[13.04%] top-[1.01%] h-[98.99%] w-[69.56%] overflow-hidden"
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(max-width: 1024px) 240px, 437px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
