"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { getStoredUtmParams } from "@/lib/utm";
import type { MirosCirclePageContent } from "@/types/content";

interface CircleHowToBookSectionProps {
  howToBook: MirosCirclePageContent["howToBook"];
  selectedTierNote?: string | null;
}

export function CircleHowToBookSection({
  howToBook,
  selectedTierNote,
}: CircleHowToBookSectionProps) {
  const { form } = howToBook;
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [project, setProject] = useState("");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [circleCode, setCircleCode] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleClear() {
    setFullName("");
    setMobile("");
    setProject("");
    setDestination("");
    setCheckIn("");
    setCheckOut("");
    setGuests("");
    setCircleCode("");
    setSubmitted(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const utmParams = getStoredUtmParams();
    const cmsBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
    if (cmsBaseUrl) {
      try {
        await fetch(`${cmsBaseUrl.replace(/\/$/, "")}/miros-circle-enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            mobile,
            project,
            destination,
            checkIn,
            checkOut,
            guests,
            circleCode,
            tierInterest: selectedTierNote || "",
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
        source: "miros-circle-booking",
        fullName,
        mobile,
        project,
        destination,
        checkIn,
        checkOut,
        guests,
        circleCode,
        tierInterest: selectedTierNote || "",
        ...utmParams,
      }),
    }).catch(() => {});
    setSubmitted(true);
  }

  const inputCls =
    "h-[48px] w-full bg-surface-field px-space-16 font-secondary text-[15px] text-ink-primary placeholder:text-ink-secondary focus:outline-none focus:ring-2 focus:ring-stroke-action-primary";

  return (
    <section
      id="enquire"
      className="scroll-mt-[130px] w-full bg-surface-brand-primary py-[56px] lg:py-space-120 px-space-24 md:px-space-48 xl:px-space-160"
    >
      <div className="mx-auto flex w-full max-w-container flex-col xl:flex-row xl:items-start gap-space-40 xl:gap-space-120">
        {/* Left 4-Step Timeline */}
        <div className="flex flex-col gap-space-32 lg:gap-space-48 xl:w-[696px] shrink-0">
          <div className="flex max-w-[640px] flex-col gap-space-12 lg:gap-space-16">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-inverse">
              {howToBook.eyebrow}
            </p>
            <CmsHeading
              as={howToBook.headingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] md:text-[52px] md:leading-[58px] lg:text-h1 text-ink-inverse"
            >
              {howToBook.heading}
            </CmsHeading>
          </div>

          <div className="flex flex-col">
            {howToBook.steps.map((step, idx) => {
              const isLast = idx === howToBook.steps.length - 1;
              return (
                <div key={step.number} className="flex gap-space-20 lg:gap-space-32">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="flex h-[48px] w-[48px] lg:h-[56px] lg:w-[56px] items-center justify-center rounded-full border border-ink-accent bg-surface-page">
                      <span className="font-primary text-[20px] lg:text-[24px] leading-none text-ink-accent">
                        {step.number}
                      </span>
                    </div>
                    {!isLast && (
                      <span className="w-px flex-1 bg-stroke-brand-subtle min-h-[48px]" />
                    )}
                  </div>

                  <div
                    className={`flex flex-col gap-space-8 pt-space-8 ${isLast ? "" : "pb-space-32 lg:pb-space-48"}`}
                  >
                    <h3 className="font-primary font-normal text-[24px] leading-[28px] lg:text-[28px] lg:leading-[32px] text-ink-inverse">
                      {step.title}
                    </h3>
                    <p className="font-secondary font-normal text-[15px] leading-[23px] lg:text-body-md text-ink-inverse/90">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right White Enquiry Card */}
        <div className="flex flex-1 flex-col gap-space-32 lg:gap-[48px] bg-surface-page p-space-24 lg:p-[56px]">
          <div className="flex flex-col gap-space-12">
            <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
              {form.eyebrow}
            </p>
            <h3 className="font-primary font-light text-[32px] leading-[37px] lg:text-[48px] lg:leading-[55px] text-ink-primary">
              {form.heading}
            </h3>
            <p className="font-secondary text-[15px] leading-[23px] lg:text-body-md text-ink-secondary">
              {form.description}
              {selectedTierNote ? ` Interested in: ${selectedTierNote} Tier.` : ""}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-space-20 lg:gap-space-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-20 lg:gap-space-32">
              <input
                type="text"
                required
                aria-label={form.fullNamePlaceholder}
                placeholder={form.fullNamePlaceholder}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputCls}
              />
              <input
                type="tel"
                required
                aria-label={form.mobilePlaceholder}
                placeholder={form.mobilePlaceholder}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className={inputCls}
              />

              <input
                type="text"
                required
                aria-label={form.projectPlaceholder}
                placeholder={form.projectPlaceholder}
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className={inputCls}
              />

              <CustomSelect
                ariaLabel={form.destinationPlaceholder}
                value={destination}
                placeholder={form.destinationPlaceholder}
                options={form.destinationOptions}
                onChange={setDestination}
                triggerClassName={`${inputCls} border-b border-stroke-divider`}
                placeholderClassName="text-ink-secondary"
                iconClassName="text-ink-secondary"
              />

              <input
                type={checkIn ? "date" : "text"}
                aria-label={form.checkInPlaceholder}
                placeholder={form.checkInPlaceholder}
                value={checkIn}
                onFocus={(e) => (e.currentTarget.type = "date")}
                onBlur={(e) => {
                  if (!e.currentTarget.value) e.currentTarget.type = "text";
                }}
                onChange={(e) => setCheckIn(e.target.value)}
                className={inputCls}
              />

              <input
                type={checkOut ? "date" : "text"}
                aria-label={form.checkOutPlaceholder}
                placeholder={form.checkOutPlaceholder}
                value={checkOut}
                onFocus={(e) => (e.currentTarget.type = "date")}
                onBlur={(e) => {
                  if (!e.currentTarget.value) e.currentTarget.type = "text";
                }}
                onChange={(e) => setCheckOut(e.target.value)}
                className={inputCls}
              />

              <CustomSelect
                ariaLabel={form.guestsPlaceholder}
                value={guests}
                placeholder={form.guestsPlaceholder}
                options={form.guestsOptions}
                onChange={setGuests}
                triggerClassName={`${inputCls} border-b border-stroke-divider`}
                placeholderClassName="text-ink-secondary"
                iconClassName="text-ink-secondary"
              />

              <input
                type="text"
                aria-label={form.codePlaceholder}
                placeholder={form.codePlaceholder}
                value={circleCode}
                onChange={(e) => setCircleCode(e.target.value)}
                className={inputCls}
              />
            </div>

            {submitted && (
              <p
                role="status"
                className="border border-stroke-action-primary bg-surface-brand-subtle px-space-16 py-space-12 font-secondary text-[14px] text-ink-primary"
              >
                {form.successMessage}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-space-16 sm:gap-space-24 pt-space-8">
              <Button type="submit" variant="primary" className="w-full sm:w-[210px]">
                {form.submitLabel}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleClear}
                className="w-full sm:w-[210px]"
              >
                {form.resetLabel}
              </Button>
            </div>
          </form>

          <p className="font-secondary text-[14px] leading-[21px] text-ink-secondary">
            {form.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
