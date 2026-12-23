import Link from "next/link";
import type { BreadcrumbItem } from "@/types/content";

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  className?: string;
}

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://miroshospitality.com").replace(
  /\/$/,
  ""
);

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  if (!items || items.length < 2) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href.startsWith("http") ? item.href : `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={`w-full bg-surface-page px-space-24 md:px-space-48 xl:px-space-160 py-space-12 border-b border-stroke-divider ${className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="mx-auto flex w-full max-w-container flex-wrap items-center gap-space-8 font-secondary text-[13px] text-ink-secondary">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className="flex items-center gap-space-8">
              {idx > 0 && (
                <span aria-hidden="true" className="text-ink-placeholder">
                  &gt;&gt;
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-ink-primary">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-ink-primary hover:underline underline-offset-4"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

