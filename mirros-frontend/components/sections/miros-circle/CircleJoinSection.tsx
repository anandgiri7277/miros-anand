"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { getStoredUtmParams } from "@/lib/utm";
import type { MirosCircleJoinContent } from "@/types/content";

interface CircleJoinSectionProps {
  join: MirosCircleJoinContent;
}

export function CircleJoinSection({ join }: CircleJoinSectionProps) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [tierInterest, setTierInterest] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const utmParams = getStoredUtmParams();
    const cmsBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
    if (cmsBaseUrl) {
      try {
        await fetch(`${cmsBaseUrl.replace(/\/$/, "")}/miros-circle-enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            enquiryType: "membership_callback",
            fullName,
            mobile,
            email,
            tierInterest: tierInterest || "Not sure yet",
            ...utmParams,
          }),
        });
      } catch {
        // Fallback silently if CMS endpoint is unreachable
      }
    }

    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "miros-circle-membership",
        fullName,
        mobile,
        email,
        tierInterest: tierInterest || "Not sure yet",
        ...utmParams,
      }),
    }).catch(() => {});
    setSubmitted(true);
    setFullName("");
    setMobile("");
    setEmail("");
    setTierInterest("");
    setConsent(false);
  }

  const inputCls =
    "h-[48px] w-full bg-surface-field px-space-16 font-secondary text-[15px] text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:ring-2 focus:ring-stroke-action-primary";

  return (
    <section
      id="join"
      className="scroll-mt-[130px] w-full bg-surface-page-warm py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col xl:flex-row xl:items-start gap-space-40 xl:gap-space-120">
        {/* Left: How to Join */}
        <div className="flex flex-col gap-space-24 lg:gap-space-32 xl:w-[680px] shrink-0">
          <div className="flex flex-col gap-space-12 lg:gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {join.eyebrow}
            </p>
            <CmsHeading
              as={join.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-primary whitespace-pre-line"
            >
              {join.heading}
            </CmsHeading>
            <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-lead text-ink-secondary">
              {join.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-20 lg:gap-space-24 pt-space-8">
            {join.ways.map((way) => (
              <div
                key={way.title}
                className="flex flex-col gap-space-8 border border-stroke-divider bg-surface-page p-space-24"
              >
                <h3 className="font-primary font-normal text-[22px] leading-[28px] text-ink-primary">
                  {way.title}
                </h3>
                <p className="font-secondary font-normal text-[15px] leading-[23px] text-ink-secondary">
                  {way.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Request a Callback Form */}
        <div className="flex flex-1 flex-col gap-space-24 lg:gap-space-32 bg-surface-page p-space-24 lg:p-[48px] border border-stroke-divider">
          <h3 className="font-primary font-light text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] text-ink-primary">
            {join.formHeading}
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-space-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-16 lg:gap-space-20">
              <input
                type="text"
                required
                aria-label={join.fullNamePlaceholder}
                placeholder={join.fullNamePlaceholder}
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setSubmitted(false);
                }}
                className={inputCls}
              />
              <input
                type="tel"
                required
                aria-label={join.mobilePlaceholder}
                placeholder={join.mobilePlaceholder}
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  setSubmitted(false);
                }}
                className={inputCls}
              />
              <input
                type="email"
                required
                aria-label={join.emailPlaceholder}
                placeholder={join.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                className={inputCls}
              />
              <CustomSelect
                ariaLabel={join.tierPlaceholder}
                value={tierInterest}
                placeholder={join.tierPlaceholder}
                options={join.tierOptions}
                onChange={setTierInterest}
                triggerClassName={`${inputCls} border-b border-stroke-divider`}
                placeholderClassName="text-ink-secondary"
                iconClassName="text-ink-secondary"
              />
            </div>

            <label className="flex items-start gap-space-12 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-[16px] w-[16px] shrink-0 accent-[#844c38]"
              />
              <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                {join.consentLabel}
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-space-16 pt-space-4">
              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                {join.submitLabel}
              </Button>
              {join.callPrompt &&
                (join.callHref ? (
                  <a
                    href={join.callHref}
                    className="font-secondary text-[14px] leading-[21px] text-ink-accent hover:underline"
                  >
                    {join.callPrompt}
                  </a>
                ) : (
                  <span className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
                    {join.callPrompt}
                  </span>
                ))}
            </div>

            {submitted && (
              <p
                role="status"
                aria-live="polite"
                className="border-l-2 border-ink-accent bg-surface-brand-subtle px-space-16 py-space-12 font-secondary text-[14px] leading-[21px] text-ink-primary"
              >
                {join.successMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

