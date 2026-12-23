"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PropertySectionTabItem } from "@/types/content";

interface PropertyStickyNavProps {
  tabs: PropertySectionTabItem[];
  onBookClick?: () => void;
  ctaLabel?: string;
}

export function PropertyStickyNav({ tabs, onBookClick, ctaLabel }: PropertyStickyNavProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "overview");
  const [underline, setUnderline] = useState({ left: 0, width: 96 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const updateUnderline = useCallback(() => {
    const el = tabRefs.current[activeId];
    if (el) {
      setUnderline({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeId]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    document.fonts?.ready.then(updateUnderline).catch(() => {});
    return () => window.removeEventListener("resize", updateUnderline);
  }, [updateUnderline]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    tabs.forEach((tab) => {
      const target = document.getElementById(tab.id);
      if (target) observer.observe(target);
    });

    return () => observer.disconnect();
  }, [tabs]);

  function handleSelect(id: string) {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="sticky top-0 z-30 w-full border-b border-stroke-divider bg-surface-page">
      <div className="mx-auto flex h-[48px] lg:h-[56px] w-full max-w-canvas items-center justify-between gap-space-24 px-space-24 md:px-space-48 xl:px-space-160">
        <nav
          aria-label="Section navigation"
          className="relative flex flex-1 lg:justify-center items-center overflow-x-auto no-scrollbar"
        >
          <div className="relative flex items-center">
            {tabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`shrink-0 px-space-16 h-[48px] lg:h-[56px] font-secondary text-[14px] lg:text-nav whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary ${
                    isActive
                      ? "font-semibold text-ink-primary"
                      : "font-normal text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              style={{ left: underline.left, width: underline.width }}
              className="pointer-events-none absolute bottom-0 h-[2px] bg-surface-action-primary transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]"
            />
          </div>
        </nav>

        {ctaLabel && onBookClick && (
          <button
            type="button"
            onClick={onBookClick}
            className="hidden lg:inline-flex shrink-0 h-[38px] items-center justify-center bg-surface-action-primary px-space-24 font-secondary font-semibold text-[14px] text-ink-inverse transition-colors duration-200 hover:bg-surface-action-primary-hover"
          >
            {ctaLabel}
          </button>
        )}
      </div>
    </div>
  );
}
