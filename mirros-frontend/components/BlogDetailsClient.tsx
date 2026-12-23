"use client";

import { useCallback, useState } from "react";
import { CookiePopup } from "@/components/layout/CookiePopup";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BlogDetailsSection } from "@/components/sections/journal/BlogDetailsSection";
import { JournalHeroSection } from "@/components/sections/journal/JournalHeroSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { BlogPostItem, JournalPageContent, SiteContent } from "@/types/content";

const COOKIE_STORAGE_KEY = "miros_cookie_consent";

interface BlogDetailsClientProps {
  site: SiteContent;
  journal: JournalPageContent;
  post: BlogPostItem;
}

export function BlogDetailsClient({ site, journal, post }: BlogDetailsClientProps) {
  const [cookieOpen, setCookieOpen] = useState(false);

  const handleConsent = useCallback((choice: "accepted" | "denied" | "dismissed") => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
    setCookieOpen(false);
  }, []);

  return (
    <div className="min-h-screen w-full bg-surface-page text-ink-primary">
      <main>
        <JournalHeroSection header={site.header} hero={journal.hero} />
        <Breadcrumb
          items={
            post.breadcrumbs?.length
              ? post.breadcrumbs
              : [
                  { label: "Home", href: "/" },
                  { label: "Journal", href: "/journal" },
                  { label: post.title, href: `/journal/${post.slug}` },
                ]
          }
        />
        <BlogDetailsSection
          post={post}
          commentsHeading={journal.commentsHeading}
          commentsHeadingTag={journal.commentsHeadingTag}
          commentForm={journal.commentForm}
          relatedHeading={journal.relatedHeading}
          relatedHeadingTag={journal.relatedHeadingTag}
          relatedPosts={journal.relatedPosts}
        />
      </main>

      <SiteFooter content={site.footer} onOpenCookieSettings={() => setCookieOpen(true)} />
      <CookiePopup content={site.cookiePopup} open={cookieOpen} onConsent={handleConsent} />
    </div>
  );
}
