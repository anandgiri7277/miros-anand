"use client";

import { useState } from "react";
import {
  ChevronDownIcon,
  ClockIcon,
  MapPinIcon,
  MoonIcon,
  PercentIcon,
  UtensilsIcon,
} from "@/components/icons";
import { MembershipCard } from "@/components/sections/miros-circle/MembershipCard";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type {
  MirosCirclePageContent,
  MirosCircleTierBenefitRow,
  MirosCircleTierItem,
} from "@/types/content";

interface CircleBenefitsSectionProps {
  benefits: MirosCirclePageContent["benefits"];
  onSelectTier?: (tierName: string) => void;
}

function renderBenefitIcon(icon: MirosCircleTierBenefitRow["icon"]) {
  const cls = "h-[20px] w-[20px] shrink-0 text-ink-primary";
  switch (icon) {
    case "nights":
      return <MoonIcon className={cls} />;
    case "access":
      return <MapPinIcon className={cls} />;
    case "savings":
      return <PercentIcon className={cls} />;
    case "dining":
      return <UtensilsIcon className={cls} />;
    case "checkin":
      return <ClockIcon className={cls} />;
  }
}

function TierDetailRows({
  tier,
  onSelectTier,
}: {
  tier: MirosCircleTierItem;
  onSelectTier?: (name: string) => void;
}) {
  const isGold = tier.id === "gold";

  return (
    <>
      <div className="mb-space-24">
        <MembershipCard card={tier.cardVisual} />
      </div>

      <div className="border-b border-stroke-divider pb-space-12">
        <h3 className="font-primary font-normal text-[28px] leading-[32px] text-ink-primary">
          {tier.name}
        </h3>
      </div>

      <div className="flex flex-col divide-y divide-stroke-divider">
        {tier.rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-space-16 py-[14px]">
            <div className="flex items-center gap-space-12">
              {renderBenefitIcon(row.icon)}
              <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                {row.label}
              </span>
            </div>
            <span
              className={`font-secondary text-[15px] lg:text-body-md text-right ${
                row.value === "—" ? "text-ink-secondary" : "text-ink-primary"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-space-24">
        <Button
          variant={isGold ? "primary" : "secondary"}
          onClick={() => {
            onSelectTier?.(tier.name);
            document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="w-full h-[56px]"
        >
          {tier.ctaLabel}
        </Button>
      </div>
    </>
  );
}

export function CircleBenefitsSection({ benefits, onSelectTier }: CircleBenefitsSectionProps) {
  const [mobileOpenTier, setMobileOpenTier] = useState<MirosCircleTierItem["id"]>("gold");

  return (
    <section
      id="benefits"
      className="scroll-mt-[130px] w-full bg-surface-page py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col gap-space-32 lg:gap-space-64">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-20 lg:gap-space-120">
          <div className="flex max-w-[820px] flex-col gap-space-12 lg:gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {benefits.eyebrow}
            </p>
            <CmsHeading
              as={benefits.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary"
            >
              {benefits.heading}
            </CmsHeading>
          </div>

          <p className="max-w-[600px] font-secondary font-normal text-[16px] leading-[26px] lg:text-[20px] lg:leading-[33px] text-ink-secondary">
            {benefits.description}
          </p>
        </div>

        {/* Desktop 3-column tier comparison matching Figma 875:923 */}
        <div className="hidden lg:grid grid-cols-3 gap-space-32 pt-space-20">
          {benefits.tiers.map((tier) => {
            const isGold = tier.id === "gold";
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col bg-surface-page pt-space-40 pb-space-32 px-space-32 ${
                  isGold ? "border-2 border-surface-brand-primary" : "border border-stroke-divider"
                }`}
              >
                {tier.featuredBadge && (
                  <span className="absolute -top-[20px] left-1/2 -translate-x-1/2 bg-surface-brand-primary px-space-16 py-space-8 font-secondary font-semibold text-eyebrow uppercase text-ink-inverse whitespace-nowrap">
                    {tier.featuredBadge}
                  </span>
                )}
                <TierDetailRows tier={tier} onSelectTier={onSelectTier} />
              </div>
            );
          })}
        </div>

        {/* Mobile Tier Accordion matching Figma Note 875:2558 (Gold open by default) */}
        <div className="flex flex-col gap-space-16 lg:hidden">
          {benefits.tiers.map((tier) => {
            const isOpen = mobileOpenTier === tier.id;
            const summaryBenefit = tier.rows.find((r) => r.value !== "—")?.value ?? tier.name;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col bg-surface-page ${
                  tier.id === "gold"
                    ? "border-2 border-surface-brand-primary"
                    : "border border-stroke-divider"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenTier(tier.id)}
                  className="flex w-full items-center justify-between gap-space-12 p-space-20 text-left"
                >
                  <div className="flex flex-col gap-space-4">
                    <div className="flex items-center gap-space-8">
                      <span className="font-primary text-[24px] leading-[28px] text-ink-primary">
                        {tier.name}
                      </span>
                      {tier.featuredBadge && (
                        <span className="bg-surface-brand-primary px-space-8 py-[2px] font-secondary font-semibold text-[10px] tracking-[1.4px] uppercase text-ink-inverse">
                          {tier.featuredBadge}
                        </span>
                      )}
                    </div>
                    {!isOpen && (
                      <span className="font-secondary text-[13px] text-ink-secondary">
                        {summaryBenefit}
                      </span>
                    )}
                  </div>
                  <ChevronDownIcon
                    className={`h-[18px] w-[18px] text-ink-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="flex flex-col px-space-20 pb-space-24">
                    <TierDetailRows tier={tier} onSelectTier={onSelectTier} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="max-w-[1000px] font-secondary font-normal text-[14px] leading-[21px] text-ink-secondary">
          {benefits.footnote}
        </p>
      </div>
    </section>
  );
}
