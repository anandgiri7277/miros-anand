"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CmsHeading } from "@/components/ui/CmsHeading";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
  UsersIcon,
} from "@/components/icons";
import { BlogCard } from "@/components/sections/journal/BlogCard";
import type { BlogSortOption, JournalPageContent } from "@/types/content";

interface JournalListingSectionProps {
  content: JournalPageContent;
}

export function JournalListingSection({ content }: JournalListingSectionProps) {
  const [sortOption, setSortOption] = useState<BlogSortOption>(
    content.sortOptions[0] ?? "Most Recent"
  );
  const [desktopSortOpen, setDesktopSortOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [sheetSearch, setSheetSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const desktopDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopSortOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDesktopSortOpen(false);
        setMobileSheetOpen(false);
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
    document.body.style.overflow = mobileSheetOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileSheetOpen]);

  const sortedPosts = useMemo(() => {
    const copy = [...content.posts];
    if (sortOption === "Oldest First") {
      copy.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
    } else if (sortOption === "Most Popular") {
      copy.sort((a, b) => b.popularityScore - a.popularityScore);
    } else {
      copy.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
    return copy;
  }, [content.posts, sortOption]);

  const visiblePosts = sortedPosts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedPosts.length;

  const filteredSortOptions = useMemo(() => {
    const q = sheetSearch.trim().toLowerCase();
    if (!q) return content.sortOptions;
    return content.sortOptions.filter((opt) => opt.toLowerCase().includes(q));
  }, [content.sortOptions, sheetSearch]);

  const featured = content.featuredPost;

  return (
    <div className="w-full bg-surface-page">
      {/* Mobile Sort Trigger + Featured Latest Release */}
      <section
        aria-label="Latest release"
        className="mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 pt-[56px] lg:pt-space-120 pb-space-32 lg:pb-space-120"
      >
        {/* Mobile Sort Button */}
        <div className="mb-space-32 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={mobileSheetOpen}
            className="flex h-[48px] w-full items-center justify-between bg-surface-input px-space-16 font-secondary font-normal text-input text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
          >
            <span>{sortOption}</span>
            <ChevronDownIcon size={16} className="text-ink-primary" />
          </button>
        </div>

        <div className="flex flex-col gap-space-32 lg:gap-space-56">
          <div className="flex items-center justify-between gap-space-24">
            <CmsHeading
              as={content.latestHeadingTag}
              defaultAs="h2"
              className="font-primary font-light text-[38px] leading-[42px] lg:text-h1 text-ink-primary"
            >
              {content.latestHeading}
            </CmsHeading>

            {/* Desktop Sort Dropdown (Figma 579:6601) */}
            <div ref={desktopDropdownRef} className="relative hidden lg:block w-[250px]">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={desktopSortOpen}
                onClick={() => setDesktopSortOpen((prev) => !prev)}
                className={`flex h-[48px] w-full items-center justify-between bg-surface-input px-space-16 font-secondary font-normal text-input text-ink-primary border transition-colors duration-200 focus-visible:outline-none ${
                  desktopSortOpen
                    ? "bg-surface-page border-stroke-action-primary"
                    : "border-transparent hover:border-[#b0b0b0]"
                }`}
              >
                <span>{sortOption}</span>
                <ChevronDownIcon
                  size={16}
                  className={`text-ink-primary transition-transform duration-200 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                    desktopSortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {desktopSortOpen && (
                <div
                  role="listbox"
                  aria-label="Sort articles"
                  className="absolute right-0 top-[calc(100%+8px)] z-30 w-[360px] border border-stroke-subtle bg-surface-page py-space-8 shadow-dropdown"
                >
                  <p className="px-space-16 pt-space-16 pb-space-8 font-secondary font-semibold text-field uppercase text-ink-label">
                    {content.sortLabel}
                  </p>
                  {content.sortOptions.map((option) => {
                    const isSelected = option === sortOption;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSortOption(option);
                          setDesktopSortOpen(false);
                        }}
                        className={`flex h-[64px] w-full items-center justify-between px-space-16 text-left font-secondary text-input text-ink-primary transition-colors duration-150 ${
                          isSelected ? "bg-[#dfe2dc]" : "hover:bg-[#f5f8f3]"
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && <CheckIcon className="size-5 text-ink-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Featured Release Card */}
          <article className="group grid grid-cols-1 lg:grid-cols-[57.8%_42.2%] items-stretch">
            <Link
              href={`/journal/${featured.slug}`}
              className="relative block h-[358px] lg:h-[590px] w-full overflow-hidden bg-surface-page-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
            >
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 925px"
                className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
              />
              <span className="absolute left-space-8 top-space-8 bg-surface-page px-[14px] py-space-8 font-secondary font-semibold text-tag uppercase text-ink-primary">
                {featured.tag}
              </span>
            </Link>

            <div className="flex flex-col justify-center gap-space-12 lg:gap-space-20 pt-space-12 lg:pt-space-40 lg:pb-space-40 lg:px-space-64">
              <div className="flex items-center gap-[16px] lg:gap-space-20">
                <span className="inline-flex items-center gap-space-4 font-secondary font-semibold uppercase text-[11px] leading-[16px] tracking-[2px] lg:text-meta text-ink-secondary">
                  <UsersIcon className="size-3 lg:size-4 text-ink-primary shrink-0" />
                  <span>{featured.author}</span>
                </span>
                <span className="inline-flex items-center gap-[6px] font-secondary font-semibold uppercase text-[11px] leading-[16px] tracking-[2px] lg:text-meta text-ink-secondary">
                  <CalendarIcon className="size-3 lg:size-4 text-ink-primary shrink-0" />
                  <span>{featured.date}</span>
                </span>
              </div>

              <h3 className="font-primary font-normal text-[25px] leading-[29px] lg:font-light lg:text-h1 text-ink-primary">
                <Link
                  href={`/journal/${featured.slug}`}
                  className="transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:underline"
                >
                  {featured.title}
                </Link>
              </h3>

              <p className="hidden lg:block font-secondary font-normal text-lead text-ink-secondary">
                {featured.excerpt}
              </p>

              <div>
                <Link
                  href={`/journal/${featured.slug}`}
                  className="group/link inline-flex items-center gap-space-8 font-secondary font-normal lg:font-semibold text-body-md text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
                >
                  <span>{featured.ctaLabel}</span>
                  <ArrowRightIcon className="shrink-0 transition-transform duration-150 ease-out group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* All Blogs Grid + Load More */}
      <section
        aria-label="All blogs"
        className="mx-auto w-full max-w-canvas px-space-24 md:px-space-48 xl:px-space-160 pt-0 lg:pt-space-120 pb-space-32 lg:pb-space-120"
      >
        <div className="flex flex-col gap-space-32 lg:gap-space-56">
          <CmsHeading
            as={content.allHeadingTag}
            defaultAs="h2"
            className="font-primary font-light text-[38px] leading-[42px] lg:text-h1 text-ink-primary"
          >
            {content.allHeading}
          </CmsHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-space-40 md:gap-x-space-32 lg:gap-x-space-40 lg:gap-y-space-56">
            {visiblePosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-space-4">
              <button
                type="button"
                onClick={() => setVisibleCount(sortedPosts.length)}
                className="group inline-flex items-center gap-space-8 font-secondary font-semibold text-button text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <span>{content.loadMoreLabel}</span>
                <ArrowRightIcon className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Sort Bottom Sheet (Figma 647:11060) */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sort blog articles"
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/50"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="w-full bg-surface-page pb-space-24 shadow-dropdown"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[20px] items-center justify-center">
              <span aria-hidden="true" className="h-[4px] w-[40px] rounded-[2px] bg-[#cccccc]" />
            </div>

            <div className="flex items-center justify-between px-space-24 pt-space-4 pb-space-16">
              <p className="font-secondary font-semibold text-[20px] leading-[24px] text-ink-primary">
                {content.sortLabel}
              </p>
              <button
                type="button"
                aria-label="Close sort options"
                onClick={() => setMobileSheetOpen(false)}
                className="inline-flex size-space-32 items-center justify-center text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="px-space-24 pb-space-12">
              <div className="flex h-[48px] items-center gap-space-12 bg-surface-input px-space-16">
                <SearchIcon className="size-5 text-ink-primary shrink-0" />
                <input
                  type="search"
                  value={sheetSearch}
                  onChange={(e) => setSheetSearch(e.target.value)}
                  placeholder="Search"
                  aria-label="Filter sort options"
                  className="w-full bg-transparent font-secondary text-input text-ink-primary placeholder:text-ink-label focus:outline-none"
                />
              </div>
            </div>

            <div role="listbox" aria-label="Sort options">
              {filteredSortOptions.map((option) => {
                const isSelected = option === sortOption;
                return (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSortOption(option);
                      setMobileSheetOpen(false);
                    }}
                    className={`flex h-[64px] w-full items-center justify-between px-space-24 text-left font-secondary text-input text-ink-primary ${
                      isSelected ? "bg-[#dfe2dc]" : "hover:bg-[#f5f8f3]"
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <CheckIcon className="size-5 text-ink-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
