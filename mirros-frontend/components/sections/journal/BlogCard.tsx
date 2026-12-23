"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CalendarIcon, ShareIcon, UsersIcon } from "@/components/icons";
import type { BlogPostItem } from "@/types/content";

interface BlogCardProps {
  post: BlogPostItem;
}

export function BlogCard({ post }: BlogCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url =
      typeof window !== "undefined" ? `${window.location.origin}/journal/${post.slug}` : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Ignore cancellation or clipboard restrictions
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="group flex flex-col gap-space-12 lg:gap-space-32">
      <Link
        href={`/journal/${post.slug}`}
        className="relative block h-[240px] lg:h-[420px] w-full overflow-hidden bg-surface-page-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
      >
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 507px"
          className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
        />
        <span className="absolute left-space-8 top-space-8 bg-surface-page px-[14px] py-space-8 font-secondary font-semibold text-tag uppercase text-ink-primary">
          {post.tag}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-space-12 lg:gap-space-16">
        <div className="flex items-center justify-between gap-space-12">
          <div className="flex items-center gap-[16px] lg:gap-space-20">
            <span className="inline-flex items-center gap-space-4 font-secondary font-semibold uppercase text-[11px] leading-[14px] tracking-[1.8px] lg:text-meta text-ink-secondary">
              <UsersIcon className="size-3.5 lg:size-4 text-ink-primary shrink-0" />
              <span>{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-[6px] font-secondary font-semibold uppercase text-[11px] leading-[14px] tracking-[1.8px] lg:text-meta text-ink-secondary">
              <CalendarIcon className="size-3.5 lg:size-4 text-ink-primary shrink-0" />
              <span>{post.date}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${post.title}`}
            className="inline-flex items-center gap-space-4 font-secondary font-normal text-[13px] leading-[20px] lg:text-body-md text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary shrink-0"
          >
            <span>{copied ? "Copied" : "Share"}</span>
            <ShareIcon className="size-4 lg:size-5 text-ink-primary shrink-0" />
          </button>
        </div>

        <h3 className="font-primary font-normal text-[25px] leading-[29px] lg:text-h3 text-ink-primary">
          <Link
            href={`/journal/${post.slug}`}
            className="transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:underline"
          >
            {post.title}
          </Link>
        </h3>

        <p className="font-secondary font-normal text-[16px] leading-[26px] lg:text-body-md text-ink-secondary">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-space-4">
          <Link
            href={`/journal/${post.slug}`}
            className="group/link inline-flex items-center gap-space-8 font-secondary font-normal text-body-md text-ink-primary transition-colors duration-150 hover:text-ink-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
          >
            <span>{post.ctaLabel}</span>
            <ArrowRightIcon className="shrink-0 transition-transform duration-150 ease-out group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function BlogCompactCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="group flex items-center gap-space-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary"
    >
      <div className="relative h-[90px] w-[101px] shrink-0 overflow-hidden bg-surface-page-warm">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="101px"
          className="object-cover transition-transform duration-400 ease-out group-hover:scale-[1.08]"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-space-8">
        <h3 className="font-primary font-normal text-[20px] leading-[26px] text-ink-primary group-hover:text-ink-accent transition-colors">
          {post.title}
        </h3>
        <div className="flex flex-wrap items-center gap-space-12">
          <span className="inline-flex items-center gap-space-4 font-secondary font-semibold uppercase text-[11px] leading-[14px] tracking-[1.8px] text-ink-secondary">
            <UsersIcon className="size-3 text-ink-primary shrink-0" />
            <span>{post.author}</span>
          </span>
          <span className="inline-flex items-center gap-[6px] font-secondary font-semibold uppercase text-[11px] leading-[14px] tracking-[1.8px] text-ink-secondary">
            <CalendarIcon className="size-3 text-ink-primary shrink-0" />
            <span>{post.date}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
