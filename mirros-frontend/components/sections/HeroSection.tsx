"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarIcon, ChevronDownIcon, MapPinIcon, UsersIcon } from "@/components/icons";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import type { HeaderContent, HeroContent } from "@/types/content";

interface HeroSectionProps {
  header: HeaderContent;
  hero: HeroContent;
}

function formatDateDDMMYY(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year.slice(-2)}`;
}

interface BookingDropdownProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  options: string[];
  includeEmptyOption?: string;
  icon: ReactNode;
  isActive: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelect: (value: string) => void;
  className?: string;
}

function BookingDropdown({
  id,
  label,
  value,
  placeholder,
  options,
  includeEmptyOption,
  icon,
  isActive,
  onToggle,
  onClose,
  onSelect,
  className = "",
}: BookingDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) return;
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isActive, onClose]);

  const displayText = value || placeholder || "";
  const allOptions = includeEmptyOption ? [includeEmptyOption, ...options] : options;

  return (
    <div ref={containerRef} className={`relative flex flex-1 flex-col gap-space-8 min-w-0 ${className}`}>
      <label
        htmlFor={id}
        className={`font-secondary font-semibold text-field uppercase transition-colors ${
          isActive ? "text-ink-primary" : "text-ink-label"
        }`}
      >
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isActive}
        onClick={onToggle}
        className={`relative flex h-[48px] w-full items-center gap-space-12 px-space-16 py-space-12 text-left transition-colors cursor-pointer focus:outline-none ${
          isActive
            ? "bg-surface-page border-b-2 border-stroke-action-primary"
            : "bg-surface-input border-b-2 border-transparent"
        }`}
      >
        {icon}
        <span
          className={`flex-1 truncate font-secondary font-normal text-input pr-space-20 ${
            value ? "text-ink-primary" : "text-ink-placeholder"
          }`}
        >
          {displayText}
        </span>
        <ChevronDownIcon
          size={16}
          className={`pointer-events-none shrink-0 text-icon-default transition-transform duration-200 ${
            isActive ? "rotate-180" : ""
          }`}
        />
      </button>

      {isActive && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 max-h-[240px] overflow-y-auto bg-surface-page border border-stroke-subtle shadow-lg py-1"
        >
          {allOptions.map((opt) => {
            const optValue = includeEmptyOption && opt === includeEmptyOption ? "" : opt;
            const isSelected = value === optValue;
            return (
              <li
                key={opt}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelect(optValue);
                  onClose();
                }}
                className={`px-space-16 py-space-12 font-secondary text-input cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-surface-input font-semibold text-ink-primary"
                    : "text-ink-secondary hover:bg-surface-input hover:text-ink-primary"
                }`}
              >
                {opt}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function HeroSection({ header, hero }: HeroSectionProps) {
  const router = useRouter();
  const defaultDest =
    hero.bookingSearch.fields.find((f) => f.id === "destination")?.defaultValue ?? "Goa";
  const defaultGuests =
    hero.bookingSearch.fields.find((f) => f.id === "guests")?.defaultValue ?? "2 guests";
  const [destination, setDestination] = useState(defaultDest);
  const [property, setProperty] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(defaultGuests);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const today = new Date().toLocaleDateString("en-CA");

  function resolvePropertySlug(selectedName: string): string | null {
    const slugMap = hero.bookingSearch.propertySlugMap;
    if (slugMap) {
      if (slugMap[selectedName]) return slugMap[selectedName];
      const lowerSelected = selectedName.toLowerCase();
      for (const [name, slug] of Object.entries(slugMap)) {
        if (
          name.toLowerCase() === lowerSelected ||
          lowerSelected.includes(name.toLowerCase()) ||
          name.toLowerCase().includes(lowerSelected)
        ) {
          return slug;
        }
      }
    }
    const basePart = selectedName.split("·")[0]?.trim().toLowerCase() ?? "";
    return basePart ? basePart.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : null;
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing: string[] = [];
    if (!destination.trim()) missing.push("Destination / City");
    if (!property.trim()) missing.push("Property");
    if (!checkIn.trim()) missing.push("Check-in");
    if (!checkOut.trim()) missing.push("Check-out");
    if (!guests.trim()) missing.push("Guests");

    if (missing.length > 0) {
      setSearchFeedback(null);
      setSearchError(`Please fill all required fields: ${missing.join(", ")}.`);
      return;
    }

    const slug = resolvePropertySlug(property);
    if (!slug) {
      setSearchError("Could not find the selected property page.");
      return;
    }

    setSearchError(null);
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
    });
    router.push(`/properties/${slug}?${params.toString()}#property-booking`);
  }

  const destOptions = hero.bookingSearch.fields.find((f) => f.id === "destination")?.options ?? [];
  const allPropOptions = hero.bookingSearch.fields.find((f) => f.id === "property")?.options ?? [];
  const cmsMappedProps = destination ? hero.bookingSearch.propertiesByDestination?.[destination] : undefined;
  const matchedPropOptions =
    cmsMappedProps && cmsMappedProps.length > 0
      ? cmsMappedProps
      : destination
        ? allPropOptions.filter((opt) => opt.toLowerCase().includes(destination.toLowerCase()))
        : allPropOptions;
  const propOptions = matchedPropOptions;
  const guestOptions = hero.bookingSearch.fields.find((f) => f.id === "guests")?.options ?? [];

  return (
    <section aria-label="Hero and booking search" className="relative w-full bg-surface-page">
      {/* Hero viewport: 640px mobile (647:9818) / 908px desktop (647:8931) */}
      <div className="relative w-full h-[640px] md:h-[760px] lg:h-[908px] bg-black overflow-hidden flex flex-col justify-between">
        <Image
          src={hero.backgroundImage.src}
          alt={hero.backgroundImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <Image
          src={hero.overlayImage.src}
          alt={hero.overlayImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Mobile readability gradient (647:9820) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0.25) 45%, rgba(0, 0, 0, 0.62) 100%)",
          }}
        />
        {/* Subtle bottom contrast gradient on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-[320px] bg-gradient-to-t from-black/30 to-transparent"
        />

        <SiteHeader content={header} />

        {/* Hero introduction: pb-[204px] mobile (647:9818) / pb-[139px] desktop (647:8931) */}
        <div className="relative z-10 mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 pb-[204px] lg:pb-[139px]">
          <CmsHeading
            as={hero.headingTag}
            defaultAs="h1"
            className="max-w-[1000px] font-primary font-light text-[38px] leading-[1.06] md:text-[56px] md:leading-[62px] lg:text-h1 text-ink-inverse"
          >
            {hero.titleLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </CmsHeading>
        </div>
      </div>

      {/* Overlapping Booking Search Bar: -180px mobile (647:9817) / -95px desktop (647:8936) */}
      <div
        id="booking-search"
        className="relative z-20 mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 -mt-[180px] lg:-mt-[95px]"
      >
        <form
          onSubmit={handleSearch}
          className="w-full bg-surface-page border border-[#e2e2e2] lg:border-stroke-subtle p-space-16 md:p-space-24 lg:p-space-32 grid grid-cols-2 gap-x-space-12 gap-y-space-24 lg:flex lg:flex-row lg:items-end lg:gap-space-16"
        >
          {/* Destination / City */}
          <BookingDropdown
            id="booking-destination"
            label="Destination / City"
            value={destination}
            options={destOptions}
            icon={<MapPinIcon className="shrink-0 text-icon-strong" />}
            isActive={activeField === "destination"}
            onToggle={() =>
              setActiveField((prev) => (prev === "destination" ? null : "destination"))
            }
            onClose={() => setActiveField((prev) => (prev === "destination" ? null : prev))}
            onSelect={(nextDest) => {
              setDestination(nextDest);
              const nextCmsProps = hero.bookingSearch.propertiesByDestination?.[nextDest];
              const isValidInNext = nextCmsProps?.length
                ? nextCmsProps.includes(property)
                : property.toLowerCase().includes(nextDest.toLowerCase());
              if (property && !isValidInNext) {
                setProperty("");
              }
            }}
          />

          {/* Property */}
          <BookingDropdown
            id="booking-property"
            label="Property"
            value={property}
            placeholder="Properties"
            includeEmptyOption="Properties"
            options={propOptions}
            icon={
              <MapPinIcon
                className={`shrink-0 ${property ? "text-icon-strong" : "text-icon-default"}`}
              />
            }
            isActive={activeField === "property"}
            onToggle={() => setActiveField((prev) => (prev === "property" ? null : "property"))}
            onClose={() => setActiveField((prev) => (prev === "property" ? null : prev))}
            onSelect={setProperty}
          />

          {/* Check-in */}
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-checkin"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "checkIn" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Check-in
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "checkIn"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <CalendarIcon
                className={`shrink-0 ${checkIn ? "text-icon-strong" : "text-icon-default"}`}
              />
              <span
                className={`w-full truncate font-secondary font-normal text-input ${
                  checkIn ? "text-ink-primary" : "text-ink-placeholder"
                }`}
              >
                {checkIn ? formatDateDDMMYY(checkIn) : "Add date"}
              </span>
              <input
                id="booking-checkin"
                type="date"
                value={checkIn}
                min={today}
                aria-label="Check-in"
                onFocus={() => setActiveField("checkIn")}
                onBlur={() => setActiveField(null)}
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
          <div className="flex flex-1 flex-col gap-space-8 min-w-0">
            <label
              htmlFor="booking-checkout"
              className={`font-secondary font-semibold text-field uppercase transition-colors ${
                activeField === "checkOut" ? "text-ink-primary" : "text-ink-label"
              }`}
            >
              Check-out
            </label>
            <div
              className={`relative flex h-[48px] items-center gap-space-12 px-space-16 py-space-12 transition-colors ${
                activeField === "checkOut"
                  ? "bg-surface-page border-b-2 border-stroke-action-primary"
                  : "bg-surface-input border-b-2 border-transparent"
              }`}
            >
              <CalendarIcon
                className={`shrink-0 ${checkOut ? "text-icon-strong" : "text-icon-default"}`}
              />
              <span
                className={`w-full truncate font-secondary font-normal text-input ${
                  checkOut ? "text-ink-primary" : "text-ink-placeholder"
                }`}
              >
                {checkOut ? formatDateDDMMYY(checkOut) : "Add date"}
              </span>
              <input
                id="booking-checkout"
                type="date"
                value={checkOut}
                min={checkIn || today}
                aria-label="Check-out"
                onFocus={() => setActiveField("checkOut")}
                onBlur={() => setActiveField(null)}
                onClick={(e) => e.currentTarget.showPicker?.()}
                onChange={(e) => setCheckOut(e.target.value)}
                className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Guests (full-width on mobile 2-col grid per 647:9883) */}
          <BookingDropdown
            id="booking-guests"
            label="Guests"
            value={guests}
            options={guestOptions}
            icon={
              <UsersIcon
                className={`shrink-0 ${guests ? "text-icon-strong" : "text-icon-default"}`}
              />
            }
            isActive={activeField === "guests"}
            onToggle={() => setActiveField((prev) => (prev === "guests" ? null : "guests"))}
            onClose={() => setActiveField((prev) => (prev === "guests" ? null : prev))}
            onSelect={setGuests}
            className="col-span-2"
          />

          {hero.bookingSearch.showCta !== false && (
            <Button
              type="submit"
              variant="primary"
              className="col-span-2 w-full lg:w-[120px] shrink-0"
            >
              {hero.bookingSearch.submitLabel}
            </Button>
          )}
        </form>

        {searchError && (
          <div
            role="alert"
            className="mt-space-12 flex items-center justify-between bg-[#fdf2f2] border border-[#e5b8b8] px-space-20 py-space-12 font-secondary text-body-sm text-[#8a1f1f]"
          >
            <span>{searchError}</span>
            <button
              type="button"
              onClick={() => setSearchError(null)}
              className="ml-space-16 font-semibold hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {searchFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mt-space-12 flex items-center justify-between bg-surface-page-warm border border-stroke-subtle px-space-20 py-space-12 font-secondary text-body-sm text-ink-primary"
          >
            <span>{searchFeedback}</span>
            <button
              type="button"
              onClick={() => setSearchFeedback(null)}
              className="ml-space-16 font-semibold text-ink-accent hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
