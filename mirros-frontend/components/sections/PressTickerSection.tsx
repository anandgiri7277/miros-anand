import Image from "next/image";
import Link from "next/link";
import type { PressItem, PressTickerContent } from "@/types/content";

interface PressTickerSectionProps {
  content: PressTickerContent;
}

function PublicationWordmark({ item }: { item: PressItem }) {
  switch (item.logoStyle) {
    case "bw":
      return (
        <span className="inline-flex items-center gap-[1.5px] font-secondary font-normal text-lead text-ink-label">
          <span>BW</span>
          <span>HOTELIER</span>
        </span>
      );
    case "business-standard":
      return (
        <span className="font-bodoni font-bold text-[18.909px] leading-normal tracking-[-0.7273px] text-ink-label">
          {item.publication}
        </span>
      );
    case "financial-express":
      return (
        <span className="font-secondary font-normal text-lead text-ink-label">
          {item.publication}
        </span>
      );
    case "forbes":
      return (
        <span className="font-playfair font-black text-[26.452px] leading-none tracking-[-1.2024px] text-ink-label">
          {item.publication}
        </span>
      );
    case "hotelier-india":
      return (
        <span className="font-playfair font-normal italic text-[26.323px] leading-none tracking-[-0.7742px] text-ink-label">
          {item.publication}
        </span>
      );
  }
}

export function PressTickerSection({ content }: PressTickerSectionProps) {
  const repeatedItems = [...content.items, ...content.items];

  return (
    <section
      id="press"
      aria-label="In the press"
      className="w-full bg-surface-page py-[56px] lg:py-space-64 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-canvas overflow-hidden">
        {/* Continuous auto-scroll right-to-left (Figma 536:3276: ~125px/s, 20s seamless loop) */}
        <div className="flex w-max animate-press-marquee">
          {repeatedItems.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="flex items-center shrink-0">
              <Link
                href={item.href}
                className="flex w-[300px] sm:w-[360px] lg:w-[420px] h-[96px] lg:h-[128px] shrink-0 items-start gap-space-16 lg:gap-space-24 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <div className="relative size-[96px] lg:size-[128px] shrink-0 overflow-hidden bg-surface-page-warm">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 1024px) 96px, 128px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-[10px] lg:gap-space-16 min-w-0">
                  <p className="font-secondary font-normal text-[14px] leading-[1.5] lg:text-body-lg text-ink-primary line-clamp-3 lg:line-clamp-2">
                    {item.excerpt}
                  </p>
                  <PublicationWordmark item={item} />
                </div>
              </Link>
              <div
                aria-hidden="true"
                className="mx-space-20 lg:mx-space-40 h-[96px] lg:h-[128px] w-px bg-stroke-subtle shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
