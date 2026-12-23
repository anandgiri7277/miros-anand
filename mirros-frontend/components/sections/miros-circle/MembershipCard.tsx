"use client";

import { useState } from "react";
import type { MirosCircleCardVisual } from "@/types/content";

interface MembershipCardProps {
  card: MirosCircleCardVisual;
  className?: string;
}

const cardStyles: Record<
  MirosCircleCardVisual["id"],
  { bg: string; ink: string; backNote: string }
> = {
  member: {
    bg: "linear-gradient(135deg, #ecedef 0%, #d9dbde 28%, #cdcfd3 50%, #e3e4e6 70%, #c7c9cd 100%)",
    ink: "#1f1f21",
    backNote: "Complimentary access across participating Miros stays with 25% member savings.",
  },
  gold: {
    bg: "linear-gradient(135deg, #f1dca5 0%, #d9b677 22%, #c7a262 40%, #e8cc8f 58%, #cfae6e 78%, #b38a4c 100%)",
    ink: "#2b2013",
    backNote: "7 included nights yearly for 5 years, 24-week resort access, and 15% savings.",
  },
  black: {
    bg: "linear-gradient(135deg, #2c2c2d 0%, #141415 30%, #0f0f10 55%, #1b1b1c 78%, #0c0c0c 100%)",
    ink: "#edeae4",
    backNote: "52-week resort access, 25% savings across dining & stays, early/late privileges.",
  },
};

export function MembershipCard({ card, className = "" }: MembershipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const style = cardStyles[card.id];

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-label={`${card.tierLabel} membership card — tap to flip`}
      className={`group relative block aspect-[480/302.6] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${className}`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front Face */}
        <div
          style={{
            backgroundImage: style.bg,
            color: style.ink,
            backfaceVisibility: "hidden",
          }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[16px] lg:rounded-[18px] border border-white/25 p-[7%] shadow-[0_6px_16px_rgba(0,0,0,0.14)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/5 via-white/20 to-transparent"
          />

          <div className="relative z-10 flex justify-end">
            <span className="font-secondary text-[9px] tracking-[3.6px] uppercase">
              {card.tierLabel}
            </span>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center leading-none">
            <span className="font-bodoni text-[32px] sm:text-[38px] lg:text-[41px] tracking-[-0.01em] uppercase">
              MIROS
            </span>
            <span className="-mt-[6px] font-primary italic text-[24px] sm:text-[28px] lg:text-[32px]">
              Circle
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-[4px]">
            <span className="font-secondary font-medium text-[6px] lg:text-[7px] tracking-[2px] uppercase opacity-80">
              {card.memberNoLabel}
            </span>
            <span className="font-secondary font-light text-[11px] sm:text-[13px] tracking-[3.2px] uppercase">
              {card.cardNumber}
            </span>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backgroundImage: style.bg,
            color: style.ink,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[16px] lg:rounded-[18px] border border-white/25 p-[7%] shadow-[0_6px_16px_rgba(0,0,0,0.14)]"
        >
          <div className="h-[18%] w-full -mx-[8%] self-center bg-black/20" />
          <div className="flex flex-col gap-space-6">
            <span className="font-secondary text-[9px] tracking-[3px] uppercase opacity-80">
              MIROS CIRCLE · {card.tierLabel}
            </span>
            <p className="font-secondary text-[12px] leading-[18px] opacity-90">{style.backNote}</p>
          </div>
          <div className="flex items-center justify-between text-[10px] tracking-[2px] uppercase opacity-75">
            <span>{card.cardNumber}</span>
            <span>Tap to return</span>
          </div>
        </div>
      </div>
    </button>
  );
}
