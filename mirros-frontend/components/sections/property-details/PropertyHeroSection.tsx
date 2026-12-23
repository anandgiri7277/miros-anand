"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CalendarIcon, ChevronDownIcon, UsersIcon } from "@/components/icons";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { getStoredUtmParams } from "@/lib/utm";
import type { HeaderContent, PropertyDetailsPageContent } from "@/types/content";

interface PropertyHeroSectionProps {
  header: HeaderContent;
  hero: PropertyDetailsPageContent["hero"];
  bookingBar: PropertyDetailsPageContent["bookingBar"];
}

function formatDateDDMMYY(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year.slice(-2)}`;
}

const COUNTRY_CODES = [
  { code: "+91", iso: "IN", label: "India (+91)", min: 10, max: 10 },
  { code: "+1", iso: "US", label: "United States (+1)", min: 10, max: 10 },
  { code: "+44", iso: "GB", label: "United Kingdom (+44)", min: 10, max: 11 },
  { code: "+971", iso: "AE", label: "UAE (+971)", min: 9, max: 9 },
  { code: "+65", iso: "SG", label: "Singapore (+65)", min: 8, max: 8 },
  { code: "+61", iso: "AU", label: "Australia (+61)", min: 9, max: 9 },
  { code: "+49", iso: "DE", label: "Germany (+49)", min: 7, max: 12 },
  { code: "+33", iso: "FR", label: "France (+33)", min: 9, max: 9 },
  { code: "+966", iso: "SA", label: "Saudi Arabia (+966)", min: 9, max: 9 },
];

export function PropertyHeroSection({ header, hero, bookingBar }: PropertyHeroSectionProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(
    bookingBar.fields.find((f) => f.id === "guests")?.defaultValue ?? "2 guests"
  );
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0].code);
  const [mobile, setMobile] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const countryRef = useRef<HTMLDivElement>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [availabilityNotice, setAvailabilityNotice] = useState<string | null>(null);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const guestsRef = useRef<HTMLDivElement>(null);
  const today = new Date().toLocaleDateString("en-CA");
  const selectedCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCheckIn = params.get("checkIn");
    const paramCheckOut = params.get("checkOut");
    const paramGuests = params.get("guests");
    if (paramCheckIn && paramCheckIn >= today) setCheckIn(paramCheckIn);
    if (paramCheckOut && paramCheckOut >= (paramCheckIn || today)) setCheckOut(paramCheckOut);
    if (paramGuests) setGuests(paramGuests);
  }, [today]);

  useEffect(() => {
    if (!guestsOpen && !countryOpen) return;
    function handleOutside(e: MouseEvent) {
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) {
        setGuestsOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setGuestsOpen(false);
        setCountryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [guestsOpen, countryOpen]);

  const checkInField = bookingBar.fields.find((f) => f.id === "checkIn");
  const checkOutField = bookingBar.fields.find((f) => f.id === "checkOut");
  const guestsField = bookingBar.fields.find((f) => f.id === "guests");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const missing: string[] = [];
    if (!checkIn.trim()) missing.push("Check-in");
    if (!checkOut.trim()) missing.push("Check-out");
    if (!guests.trim()) missing.push("Guests");
    if (!name.trim()) missing.push("Name");
    if (!mobile.trim()) missing.push("Mobile");

    if (missing.length > 0) {
      setAvailabilityNotice(null);
      setFormError(`Please fill all required fields: ${missing.join(", ")}.`);
      return;
    }

    if (name.trim().length < 2) {
      setAvailabilityNotice(null);
      setFormError("Please enter a valid full name.");
      return;
    }

    const digitsOnly = mobile.replace(/\D/g, "");
    if (digitsOnly.length < selectedCountry.min || digitsOnly.length > selectedCountry.max) {
      setAvailabilityNotice(null);
      const expected =
        selectedCountry.min === selectedCountry.max
          ? `${selectedCountry.min} digits`
          : `${selectedCountry.min}–${selectedCountry.max} digits`;
      setFormError(`Please enter a valid mobile number (${expected} for ${selectedCountry.iso}).`);
      return;
    }

    setFormError(null);
    const fullMobile = `${selectedCountry.code} ${digitsOnly}`;
    const dates = `${formatDateDDMMYY(checkIn)} to ${formatDateDDMMYY(checkOut)}`;
    setAvailabilityNotice(
      `Thank you, ${name.trim()}! Your inquiry for ${hero.propertyName} (${dates}, ${guests}) has been saved.`
    );
    const utmParams = getStoredUtmParams();
    const inquiryPayload = {
      source: "property-booking-search",
      property: hero.propertyName,
      name: name.trim(),
      mobile: fullMobile,
      checkIn,
      checkOut,
      guests,
      ...utmParams,
    };

    const cmsBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
    if (cmsBaseUrl) {
      fetch(`${cmsBaseUrl.replace(/\/$/, "")}/booking-inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryPayload),
      }).catch(() => {});
    }

    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiryPayload),
    }).catch(() => {});
    setName("");
    setMobile("");
  }

  return (
    <section id="property-booking" className="relative w-full bg-surface-page">
      {/* Immersive dark hero */}
      <div className="relative h-[640px] lg:h-[950px] w-full overflow-hidden bg-ink-primary flex flex-col">
        <Image
          src={hero.overlayImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <Image
          src={hero.primaryImage.src}
          alt={hero.primaryImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35"
        />

        <SiteHeader content={header} />

        <div className="relative z-10 mx-auto flex flex-1 w-full max-w-canvas flex-col justify-end px-space-24 md:px-space-48 xl:px-space-160 pb-[88px] lg:pb-[180px]">
          <div className="flex max-w-[1000px] flex-col gap-space-8 lg:gap-space-12">
            <CmsHeading
              as={hero.headingTag}
              defaultAs="h1"
              className="font-primary font-light text-[32px] leading-[37px] md:text-[52px] md:leading-[58px] lg:text-[64px] lg:leading-[70px] text-ink-inverse"
            >
              {hero.propertyName}
            </CmsHeading>
            <p className="font-secondary font-semibold text-[11px] leading-[16px] tracking-[1.4px] uppercase text-ink-inverse">
              {hero.locationLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Floating Booking Bar */}
      <div className="relative z-40 mx-auto -mt-[64px] lg:-mt-[61px] w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160">
        <form
          onSubmit={handleSearch}
          noValidate
          className="flex flex-col lg:flex-row lg:items-end gap-space-16 lg:gap-space-16 border border-stroke-divider bg-surface-page p-space-16 lg:p-space-32 shadow-[0_8px_32px_rgba(26,26,26,0.06)]"
        >
          <div className="grid grid-cols-2 lg:flex lg:flex-1 gap-space-12 lg:gap-space-16">
            {/* Check-in */}
            <div className="flex flex-1 flex-col gap-space-8">
              <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
                {checkInField?.label ?? "Check-in"}
              </span>
              <div className="relative flex h-[48px] items-center gap-space-8 bg-surface-field px-space-14">
                <CalendarIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
                <span
                  className={`w-full truncate font-secondary text-[14px] lg:text-body-sm ${
                    checkIn ? "text-ink-primary" : "text-ink-secondary"
                  }`}
                >
                  {checkIn ? formatDateDDMMYY(checkIn) : "Add date"}
                </span>
                <input
                  type="date"
                  aria-label={checkInField?.label ?? "Check-in date"}
                  value={checkIn}
                  min={today}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) => {
                    const next = e.target.value;
                    setCheckIn(next);
                    if (checkOut && next && next > checkOut) {
                      setCheckOut("");
                    }
                  }}
                  className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex flex-1 flex-col gap-space-8">
              <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
                {checkOutField?.label ?? "Check-out"}
              </span>
              <div className="relative flex h-[48px] items-center gap-space-8 bg-surface-field px-space-14">
                <CalendarIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
                <span
                  className={`w-full truncate font-secondary text-[14px] lg:text-body-sm ${
                    checkOut ? "text-ink-primary" : "text-ink-secondary"
                  }`}
                >
                  {checkOut ? formatDateDDMMYY(checkOut) : "Add date"}
                </span>
                <input
                  type="date"
                  aria-label={checkOutField?.label ?? "Check-out date"}
                  value={checkOut}
                  min={checkIn || today}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Guests */}
          <div ref={guestsRef} className="relative flex flex-1 flex-col gap-space-8">
            <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
              {guestsField?.label ?? "Guests"}
            </span>
            <button
              type="button"
              aria-label={guestsField?.label ?? "Guests"}
              aria-haspopup="listbox"
              aria-expanded={guestsOpen}
              onClick={() => setGuestsOpen((prev) => !prev)}
              className="relative flex h-[48px] w-full items-center gap-space-8 bg-surface-field px-space-14 text-left cursor-pointer focus:outline-none"
            >
              <UsersIcon className="h-[18px] w-[18px] shrink-0 text-ink-secondary" />
              <span className="flex-1 truncate pr-space-24 font-secondary text-[14px] lg:text-body-sm text-ink-primary">
                {guests}
              </span>
              <ChevronDownIcon
                className={`pointer-events-none absolute right-space-14 h-[16px] w-[16px] text-ink-secondary transition-transform duration-200 ${
                  guestsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {guestsOpen && (
              <ul
                role="listbox"
                aria-label={guestsField?.label ?? "Guests"}
                className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 max-h-[240px] overflow-y-auto bg-surface-page border border-stroke-divider shadow-lg py-1"
              >
                {(guestsField?.options ?? ["1 guest", "2 guests", "3 guests", "4 guests"]).map(
                  (opt) => {
                    const isSelected = guests === opt;
                    return (
                      <li
                        key={opt}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setGuests(opt);
                          setGuestsOpen(false);
                        }}
                        className={`px-space-14 py-space-12 font-secondary text-[14px] lg:text-body-sm cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-surface-field font-semibold text-ink-primary"
                            : "text-ink-secondary hover:bg-surface-field hover:text-ink-primary"
                        }`}
                      >
                        {opt}
                      </li>
                    );
                  }
                )}
              </ul>
            )}
          </div>

          {/* Name */}
          <label className="flex flex-1 flex-col gap-space-8">
            <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
              Name *
            </span>
            <input
              type="text"
              required
              aria-label="Full Name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-[48px] w-full bg-surface-field px-space-14 font-secondary text-[14px] lg:text-body-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none"
            />
          </label>

          {/* Mobile with Country Code */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-[200px]">
            <span className="font-secondary font-semibold text-[12px] tracking-[1.2px] uppercase text-ink-primary">
              Mobile *
            </span>
            <div className="flex h-[48px] w-full items-center bg-surface-field">
              <div ref={countryRef} className="relative h-full shrink-0 border-r border-stroke-divider">
                <button
                  type="button"
                  aria-label="Country code"
                  aria-haspopup="listbox"
                  aria-expanded={countryOpen}
                  onClick={() => setCountryOpen((prev) => !prev)}
                  className="flex h-full items-center gap-1 px-space-12 font-secondary text-[13px] font-medium text-ink-primary cursor-pointer focus:outline-none whitespace-nowrap"
                >
                  <span>{selectedCountry.iso}</span>
                  <span>{selectedCountry.code}</span>
                  <ChevronDownIcon
                    size={16}
                    className={`h-[12px] w-[12px] text-ink-secondary transition-transform duration-200 ${
                      countryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {countryOpen && (
                  <ul
                    role="listbox"
                    aria-label="Country code"
                    className="absolute left-0 top-[calc(100%+4px)] z-50 max-h-[220px] min-w-[200px] overflow-y-auto bg-surface-page border border-stroke-subtle shadow-lg py-1"
                  >
                    {COUNTRY_CODES.map((c) => {
                      const isSelected = c.code === countryCode;
                      return (
                        <li
                          key={c.code}
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setCountryCode(c.code);
                            setMobile((prev) => prev.replace(/\D/g, "").slice(0, c.max));
                            setCountryOpen(false);
                          }}
                          className={`px-space-14 py-space-8 font-secondary text-[13px] cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-surface-input font-semibold text-ink-primary"
                              : "text-ink-secondary hover:bg-surface-input hover:text-ink-primary"
                          }`}
                        >
                          {c.label}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
              <input
                type="tel"
                inputMode="numeric"
                required
                aria-label="Mobile Number"
                placeholder={`${selectedCountry.max}-digit number`}
                maxLength={selectedCountry.max}
                value={mobile}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, selectedCountry.max);
                  setMobile(digits);
                  if (formError) setFormError(null);
                }}
                className="h-full w-full min-w-0 bg-transparent px-space-12 font-secondary text-[14px] lg:text-body-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none"
              />
            </div>
          </div>

          {bookingBar.showCta !== false && (
            <Button
              type="submit"
              variant="primary"
              className="w-full lg:w-auto lg:min-w-[140px] px-space-24 whitespace-nowrap shrink-0"
            >
              {bookingBar.submitLabel}
            </Button>
          )}
        </form>

        {formError && (
          <div
            role="alert"
            className="mt-space-12 flex items-center justify-between bg-[#fdf2f2] border border-[#e5b8b8] px-space-20 py-space-12 font-secondary text-body-sm text-[#8a1f1f]"
          >
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError(null)}
              className="ml-space-16 font-semibold hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {availabilityNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-space-12 flex items-center justify-between bg-surface-page-warm border border-stroke-subtle px-space-20 py-space-12 font-secondary text-body-sm text-ink-primary"
          >
            <span>{availabilityNotice}</span>
            <button
              type="button"
              onClick={() => setAvailabilityNotice(null)}
              className="ml-space-16 font-semibold text-ink-accent hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
