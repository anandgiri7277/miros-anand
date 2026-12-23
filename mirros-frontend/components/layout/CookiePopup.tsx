"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/icons";
import type { CookiePopupContent } from "@/types/content";

interface CookiePopupProps {
  content: CookiePopupContent;
  open: boolean;
  onConsent: (choice: "accepted" | "denied" | "dismissed") => void;
}

export function CookiePopup({ content, open, onConsent }: CookiePopupProps) {
  const acceptBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    acceptBtnRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onConsent("dismissed");
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onConsent]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-space-20"
    >
      <div className="relative flex w-full max-w-[570px] flex-col gap-space-32 bg-surface-page p-space-32 md:p-space-48 shadow-cookie">
        <button
          type="button"
          aria-label={content.closeAriaLabel}
          onClick={() => onConsent("dismissed")}
          className="absolute right-space-24 top-space-24 inline-flex size-[24px] items-center justify-center text-ink-primary hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
        >
          <CloseIcon />
        </button>

        <div className="flex flex-col gap-space-12 pr-space-24">
          <h2
            id="cookie-popup-title"
            className="font-primary font-normal text-[32px] leading-normal text-black"
          >
            {content.title}
          </h2>
          <p className="font-secondary font-normal text-[16px] leading-[1.5] text-ink-cookie-body">
            {content.description}
          </p>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch gap-space-16 w-full">
          <button
            type="button"
            onClick={() => onConsent("denied")}
            className="flex-1 h-[60px] border border-stroke-cookie-deny flex items-center justify-center py-space-12 font-secondary font-semibold text-button text-ink-cookie-deny hover:bg-surface-page-warm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
          >
            {content.denyLabel}
          </button>
          <button
            ref={acceptBtnRef}
            type="button"
            onClick={() => onConsent("accepted")}
            className="flex-1 h-[60px] border border-stroke-action-primary bg-surface-action-primary flex items-center justify-center py-space-12 font-secondary font-medium text-button text-ink-on-primary hover:bg-surface-action-primary-hover transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary focus-visible:ring-offset-2"
          >
            {content.acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
