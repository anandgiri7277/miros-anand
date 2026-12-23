"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { MirosLogo } from "@/components/ui/MirosLogo";
import type { HeaderContent } from "@/types/content";

interface SiteHeaderProps {
  content: HeaderContent;
  tone?: "inverse" | "dark";
}

export function SiteHeader({ content, tone = "inverse" }: SiteHeaderProps) {
  const isDark = tone === "dark";
  const navToneClasses = isDark
    ? "text-ink-primary focus-visible:ring-stroke-action-primary"
    : "text-ink-inverse focus-visible:ring-stroke-inverse";
  const pathname = usePathname();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileAccordionId, setMobileAccordionId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuId(null);
        setMobileDrawerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileDrawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileDrawerOpen]);

  const activeDropdownItem = content.navItems.find((item) => item.id === openMenuId);
  const colA = activeDropdownItem?.dropdownItems?.filter((i) => i.column !== "b") ?? [];
  const colB = activeDropdownItem?.dropdownItems?.filter((i) => i.column === "b") ?? [];

  return (
    <header
      ref={headerRef}
      className="relative z-40 w-full h-[76px] lg:h-[112px] flex items-center"
    >
      <div className="mx-auto flex w-full max-w-canvas items-center justify-between gap-space-16 lg:gap-space-40 px-space-20 md:px-space-48 xl:px-space-160">
        <Link
          href="/"
          aria-label="MIROS Hospitality home"
          className={`shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? "focus-visible:ring-stroke-action-primary"
              : "focus-visible:ring-stroke-inverse"
          }`}
        >
          <MirosLogo logo={content.logo} tone={isDark ? "dark" : "inverse"} priority />
        </Link>

        {/* Desktop navigation (matching Figma 594:7429) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex flex-1 items-center justify-center"
        >
          <ul className="flex items-center justify-center gap-space-32 xl:gap-space-64">
            {content.navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdownItems?.length);
              const isOpen = openMenuId === item.id;
              const isActiveRoute =
                item.href && !item.href.startsWith("/#") && pathname === item.href;

              if (hasDropdown) {
                return (
                  <li key={item.id} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                      className={`inline-flex items-center gap-[4px] font-secondary font-normal text-nav hover:opacity-80 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 whitespace-nowrap ${navToneClasses}`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        size={20}
                        className={`transition-transform duration-200 ease-out ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Floating Dropdown Panel matching Figma 594:7459 & 594:7486 */}
                    {isOpen && item.dropdownItems && (
                      <div
                        role="region"
                        aria-label={`${item.label} menu`}
                        className={`hidden lg:flex flex-col gap-space-32 absolute top-[calc(100%+44px)] left-0 bg-surface-page p-space-48 shadow-dropdown transition-all duration-200 ease-out ${
                          item.id === "destinations" ? "w-[696px]" : "w-[338px]"
                        }`}
                      >
                        {item.dropdownTitle && (
                          <p className="font-secondary font-semibold text-eyebrow uppercase text-ink-accent leading-none">
                            {item.dropdownTitle}
                          </p>
                        )}

                        {item.id === "destinations" ? (
                          <div className="grid grid-cols-2 gap-[80px]">
                            <div className="flex flex-col gap-[28px]">
                              {colA.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenMenuId(null)}
                                  className="group flex flex-col gap-space-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                                >
                                  <span className="font-primary font-normal text-[22px] leading-none text-ink-primary group-hover:text-ink-accent transition-colors">
                                    {sub.label}
                                  </span>
                                  {sub.description && (
                                    <span className="font-secondary font-normal text-[16px] leading-none text-ink-secondary">
                                      {sub.description}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                            <div className="flex flex-col gap-[28px]">
                              {colB.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenMenuId(null)}
                                  className="group flex flex-col gap-space-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                                >
                                  <span className="font-primary font-normal text-[22px] leading-none text-ink-primary group-hover:text-ink-accent transition-colors">
                                    {sub.label}
                                  </span>
                                  {sub.description && (
                                    <span className="font-secondary font-normal text-[16px] leading-none text-ink-secondary">
                                      {sub.description}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-[28px]">
                            {item.dropdownItems.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpenMenuId(null)}
                                className="group flex flex-col gap-space-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                              >
                                <span className="font-primary font-normal text-[22px] leading-none text-ink-primary group-hover:text-ink-accent transition-colors">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="font-secondary font-normal text-[16px] leading-none text-ink-secondary">
                                    {sub.description}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href ?? "#"}
                    onClick={() => setOpenMenuId(null)}
                    className={`font-secondary text-nav hover:opacity-80 transition-opacity duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 whitespace-nowrap ${navToneClasses} ${
                      isActiveRoute ? "font-semibold" : "font-normal"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {content.cta.show !== false && (
          <div className="hidden lg:flex shrink-0 w-[210px]">
            <Button
              variant={isDark ? "outline-dark" : "outline-light"}
              href={content.cta.href}
              className="w-full"
            >
              {content.cta.label}
            </Button>
          </div>
        )}

        {/* Mobile & Tablet menu toggle (inferred for <1024px) */}
        <div className="flex lg:hidden items-center gap-space-12">
          {content.cta.show !== false && (
            <Button
              variant={isDark ? "outline-dark" : "outline-light"}
              href={content.cta.href}
              className="!h-[40px] !px-space-16 text-body-sm hidden sm:inline-flex"
            >
              {content.cta.label}
            </Button>
          )}
          <button
            type="button"
            aria-label={mobileDrawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileDrawerOpen}
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            className={`inline-flex size-[40px] items-center justify-center focus-visible:outline-none focus-visible:ring-2 ${
              isDark
                ? "text-icon-strong focus-visible:ring-stroke-action-primary"
                : "text-icon-inverse focus-visible:ring-stroke-inverse"
            }`}
          >
            {mobileDrawerOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile accordion drawer (matching Figma Mobile / Menu interaction) */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 z-50 bg-surface-inverse text-ink-inverse flex flex-col overflow-y-auto"
        >
          <div className="flex items-center justify-between px-space-20 h-[76px] border-b border-stroke-inverse-subtle">
            <Link href="/" onClick={() => setMobileDrawerOpen(false)}>
              <MirosLogo logo={content.logo} tone="inverse" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileDrawerOpen(false)}
              className="inline-flex size-[40px] items-center justify-center text-icon-inverse focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-inverse"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex-1 px-space-20 py-space-32">
            <ul className="flex flex-col divide-y divide-stroke-inverse-subtle">
              {content.navItems.map((item) => {
                const hasDropdown = Boolean(item.dropdownItems?.length);
                const isExpanded = mobileAccordionId === item.id;

                return (
                  <li key={item.id} className="py-space-16">
                    {hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setMobileAccordionId(isExpanded ? null : item.id)}
                          className="flex w-full items-center justify-between font-primary text-h4 text-ink-inverse"
                        >
                          <span>{item.label}</span>
                          <ChevronDownIcon
                            size={20}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isExpanded && item.dropdownItems && (
                          <ul className="mt-space-12 flex flex-col gap-space-12 pl-space-12">
                            {item.dropdownItems.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setMobileDrawerOpen(false)}
                                  className="block font-secondary text-body-md text-ink-inverse-secondary hover:text-ink-inverse"
                                >
                                  {sub.description || sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href ?? "#"}
                        onClick={() => setMobileDrawerOpen(false)}
                        className="block font-primary text-h4 text-ink-inverse"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {content.cta.show !== false && (
            <div className="p-space-20 border-t border-stroke-inverse-subtle">
              <Button
                variant="outline-light"
                href={content.cta.href}
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full"
              >
                {content.cta.label}
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
