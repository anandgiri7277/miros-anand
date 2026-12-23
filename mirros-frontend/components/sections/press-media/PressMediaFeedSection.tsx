"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon, CalendarIcon, CloseIcon, ShareIcon } from "@/components/icons";
import { CmsRichText } from "@/components/ui/CmsRichText";
import type {
  PressMediaArticleItem,
  PressMediaCategory,
  PressMediaPageContent,
} from "@/types/content";

interface PressMediaFeedSectionProps {
  content: PressMediaPageContent;
}

export function PressMediaFeedSection({ content }: PressMediaFeedSectionProps) {
  const [activeTab, setActiveTab] = useState<PressMediaCategory>(
    content.tabs[0] ?? "Press Release"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<PressMediaArticleItem | null>(null);
  const [underline, setUnderline] = useState({ left: 0, width: 0, ready: false });
  const tabRefs = useRef<Partial<Record<PressMediaCategory, HTMLButtonElement | null>>>({});

  const updateUnderline = useCallback(() => {
    const el = tabRefs.current[activeTab];
    if (el) {
      setUnderline({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [activeTab]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    document.fonts?.ready.then(updateUnderline).catch(() => {});
    return () => window.removeEventListener("resize", updateUnderline);
  }, [updateUnderline]);

  useEffect(() => {
    function handleKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedArticle(null);
      }
    }
    if (selectedArticle) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [selectedArticle]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return content.articles.filter((article) => {
      if (article.category !== activeTab) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.publication.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q)
      );
    });
  }, [activeTab, content.articles, searchQuery]);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (index + 1) % content.tabs.length
        : (index - 1 + content.tabs.length) % content.tabs.length;
    const nextTab = content.tabs[nextIdx];
    if (nextTab) {
      setActiveTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  }

  async function handleShare(article: PressMediaArticleItem) {
    const url = typeof window !== "undefined" ? `${window.location.origin}/press-media` : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: article.title,
          text: `${article.publication}: ${article.title}`,
          url,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Ignore user cancellation or clipboard restrictions
    }
    setCopiedId(article.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === article.id ? null : prev));
    }, 2000);
  }

  return (
    <section
      aria-label="Press coverage and releases"
      className="w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 pt-[30px] lg:pt-space-120 pb-space-48 lg:pb-space-120"
    >
      <div className="mx-auto flex w-full max-w-container flex-col">
        {/* Filter Tabs + Search Row */}
        <div className="flex flex-col-reverse gap-space-24 lg:flex-row lg:items-center lg:justify-between lg:gap-[80px] xl:gap-space-120">
          <div className="flex-1 min-w-0 max-w-[974px] border-b border-[#b0b0b0]">
            <div
              role="tablist"
              aria-label="Filter press coverage"
              className="relative inline-flex max-w-full overflow-x-auto no-scrollbar"
            >
              {content.tabs.map((tab, idx) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    ref={(el) => {
                      tabRefs.current[tab] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative h-[48px] shrink-0 whitespace-nowrap px-space-16 py-space-12 font-secondary font-normal text-[16px] leading-[24px] lg:text-nav transition-colors duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stroke-action-primary ${
                      isActive ? "text-ink-primary" : "text-ink-primary/80"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${underline.left}px, 0, 0)`,
                  width: underline.width,
                  opacity: underline.ready ? 1 : 0,
                }}
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-stroke-action-primary transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]"
              />
            </div>
          </div>

          <div className="w-full lg:w-[235px] shrink-0">
            <label htmlFor="press-search" className="sr-only">
              Search press stories
            </label>
            <input
              id="press-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={content.searchPlaceholderMobile}
              className="w-full h-[48px] bg-surface-input border border-transparent px-space-16 font-secondary font-normal text-input text-ink-primary placeholder:text-ink-placeholder transition-colors duration-150 hover:border-[#b0b0b0] focus:bg-surface-page focus:border-stroke-action-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="pt-[30px] lg:pt-space-120">
          {filteredArticles.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-stroke-subtle bg-surface-page-warm py-space-64 px-space-24 text-center">
              <p className="font-primary text-[28px] leading-[34px] text-ink-primary">
                No matching stories found
              </p>
              <p className="mt-space-8 font-secondary text-body-md text-ink-secondary">
                Try clearing your search or choosing a different media category.
              </p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-space-24 font-secondary font-semibold text-button text-ink-primary underline hover:text-ink-accent"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-space-40 md:gap-x-space-32 lg:gap-x-space-40 lg:gap-y-space-56">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col gap-space-12 lg:gap-space-32"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="relative block h-[240px] lg:h-[420px] w-full overflow-hidden bg-surface-page-warm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                  >
                    <Image
                      src={article.image.src}
                      alt={article.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 507px"
                      className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col gap-space-12 lg:gap-space-16">
                    <div className="flex items-center justify-between gap-space-12">
                      <span className="font-secondary font-semibold uppercase text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow text-ink-accent">
                        {article.publication}
                      </span>
                      <span className="inline-flex items-center gap-[6px] font-secondary font-semibold uppercase text-[11px] leading-[14px] tracking-[1.8px] lg:text-meta text-ink-secondary shrink-0">
                        <CalendarIcon className="size-4 text-ink-primary shrink-0" />
                        <span>{article.date}</span>
                      </span>
                    </div>

                    <h2 className="font-primary font-normal text-[25px] leading-[29px] lg:text-h3 text-ink-primary">
                      {article.title}
                    </h2>

                    <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-body-md text-ink-secondary">
                      {article.excerpt}
                    </p>

                    <div className="mt-auto pt-space-4 flex items-center justify-between gap-space-16">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="group/link inline-flex items-center gap-space-8 font-secondary font-normal text-body-md text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                      >
                        <span>{article.ctaLabel}</span>
                        <ArrowRightIcon className="shrink-0 transition-transform duration-150 ease-out group-hover/link:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShare(article)}
                        aria-label={`Share ${article.title}`}
                        className="inline-flex items-center gap-space-4 font-secondary font-normal text-[13px] leading-[20px] lg:text-body-md text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                      >
                        <span>{copiedId === article.id ? "Copied" : "Share"}</span>
                        <ShareIcon className="size-4 lg:size-5 text-ink-primary shrink-0" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="press-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-space-20 md:p-space-32"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto bg-surface-page p-space-24 md:p-space-48 shadow-dropdown"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-space-16">
              <div className="flex flex-col gap-space-8">
                <p className="font-secondary font-semibold uppercase text-eyebrow text-ink-accent">
                  {selectedArticle.publication} · {selectedArticle.date}
                </p>
                <h2
                  id="press-modal-title"
                  className="font-primary font-light text-[32px] leading-[37px] lg:text-h2 text-ink-primary"
                >
                  {selectedArticle.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close story"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex size-space-40 shrink-0 items-center justify-center text-ink-primary hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="relative mt-space-24 h-[240px] sm:h-[340px] w-full overflow-hidden bg-surface-page-warm">
              <Image
                src={selectedArticle.image.src}
                alt={selectedArticle.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 664px"
                className="object-cover"
              />
            </div>

            <div className="mt-space-24 space-y-space-16 font-secondary text-body-md lg:text-body-lg text-ink-secondary">
              <p className="text-ink-primary">{selectedArticle.excerpt}</p>
              <CmsRichText blocks={selectedArticle.fullStory} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
