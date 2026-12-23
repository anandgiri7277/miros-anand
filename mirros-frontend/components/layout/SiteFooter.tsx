"use client";

import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterIcon,
  YouTubeIcon,
} from "@/components/icons";
import { MirosLogo } from "@/components/ui/MirosLogo";
import type { FooterContent, FooterLinkItem } from "@/types/content";

interface SiteFooterProps {
  content: FooterContent;
  onOpenCookieSettings?: () => void;
}

function renderSocialIcon(icon?: FooterLinkItem["icon"]) {
  switch (icon) {
    case "instagram":
      return <InstagramIcon className="shrink-0 text-icon-inverse-secondary" />;
    case "facebook":
      return <FacebookIcon className="shrink-0 text-icon-inverse-secondary" />;
    case "linkedin":
      return <LinkedInIcon className="shrink-0 text-icon-inverse-secondary" />;
    case "twitter":
      return <TwitterIcon className="shrink-0 text-icon-inverse-secondary" />;
    case "youtube":
      return <YouTubeIcon className="shrink-0 text-icon-inverse-secondary" />;
    default:
      return null;
  }
}

export function SiteFooter({ content, onOpenCookieSettings }: SiteFooterProps) {
  return (
    <footer
      id="footer"
      className="w-full bg-surface-inverse text-ink-inverse pt-[56px] pb-space-32 lg:pt-space-72 lg:pb-space-48"
    >
      <div className="mx-auto flex w-full max-w-canvas flex-col gap-space-40 px-space-24 md:px-space-48 xl:px-space-160">
        <div className="flex flex-col gap-space-40 xl:flex-row xl:items-start">
          <div className="shrink-0 xl:w-[358px] flex flex-col gap-space-12">
            <Link
              href="/"
              aria-label="MIROS Hospitality home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-inverse"
            >
              <MirosLogo logo={content.logo} tone="inverse" />
            </Link>
            {content.tagline && (
              <p className="font-primary font-normal text-[18px] leading-[24px] text-ink-inverse-secondary">
                {content.tagline}
              </p>
            )}
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-space-24 gap-y-space-32 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 xl:gap-x-space-32">
            {content.columns.map((column) => (
              <div key={column.id} className="flex flex-col gap-space-24">
                <h3 className="font-secondary font-normal text-footer-heading text-ink-inverse">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-space-16 lg:gap-space-24">
                  {column.links.map((item) => {
                    const isCookieTrigger =
                      item.href === "#cookie-preferences" && Boolean(onOpenCookieSettings);
                    const isExternal =
                      item.href.startsWith("http") || item.href.startsWith("mailto:");
                    const linkClass =
                      "inline-flex items-center gap-[10px] font-secondary font-normal text-footer-link text-ink-inverse-secondary hover:text-ink-inverse transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-inverse";

                    return (
                      <li key={`${column.id}-${item.label}`}>
                        {isCookieTrigger ? (
                          <button
                            type="button"
                            onClick={onOpenCookieSettings}
                            className={linkClass}
                          >
                            {renderSocialIcon(item.icon)}
                            <span>{item.label}</span>
                          </button>
                        ) : isExternal ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={linkClass}
                          >
                            {renderSocialIcon(item.icon)}
                            <span>{item.label}</span>
                          </a>
                        ) : (
                          <Link href={item.href} className={linkClass}>
                            {renderSocialIcon(item.icon)}
                            <span>{item.label}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-stroke-inverse-subtle" />

        <div className="flex flex-col gap-space-12 sm:flex-row sm:items-center sm:justify-between font-secondary font-normal text-caption text-ink-secondary">
          <p>{content.copyright}</p>
          <p>{content.poweredBy}</p>
        </div>
      </div>
    </footer>
  );
}
