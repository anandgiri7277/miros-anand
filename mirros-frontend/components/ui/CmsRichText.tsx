import { Fragment, type ReactNode } from "react";

interface CmsRichTextProps {
  blocks: string[];
  paragraphClassName?: string;
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  );
}

const INLINE_TOKEN_RE =
  /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|__[^_]+__|~~[^~]+~~|`[^`]+`|\*[^*]+\*|_[^_]+_)/g;

function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (isSafeHref(href)) {
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        return (
          <a
            key={idx}
            href={href.trim()}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="underline underline-offset-4 hover:opacity-80"
          >
            {label}
          </a>
        );
      }
      return <Fragment key={idx}>{label}</Fragment>;
    }

    if (
      (part.startsWith("**") && part.endsWith("**")) ||
      (part.startsWith("__") && part.endsWith("__"))
    ) {
      return (
        <strong key={idx} className="font-semibold text-ink-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (
      (part.startsWith("*") && part.endsWith("*")) ||
      (part.startsWith("_") && part.endsWith("_"))
    ) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }

    if (part.startsWith("~~") && part.endsWith("~~")) {
      return <del key={idx}>{part.slice(2, -2)}</del>;
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <Fragment key={idx}>{part}</Fragment>;
  });
}

const HEADING_CLASSES: Record<number, string> = {
  1: "font-primary font-normal text-[32px] leading-[38px] lg:text-h1 text-ink-primary",
  2: "font-primary font-normal text-[28px] leading-[34px] lg:text-h2 text-ink-primary",
  3: "font-primary font-normal text-[25px] leading-[29px] lg:text-h3 text-ink-primary",
  4: "font-primary font-normal text-[20px] leading-[26px] lg:text-h4 text-ink-primary",
  5: "font-primary font-normal text-[18px] leading-[24px] text-ink-primary",
  6: "font-primary font-normal text-[16px] leading-[22px] text-ink-primary",
};

function renderHeading(level: number, text: string, key: string) {
  const clamped = Math.min(Math.max(level, 1), 6);
  const className = HEADING_CLASSES[clamped];
  const children = renderInlineMarkdown(text);

  switch (clamped) {
    case 1:
      return <h1 key={key} className={className}>{children}</h1>;
    case 2:
      return <h2 key={key} className={className}>{children}</h2>;
    case 3:
      return <h3 key={key} className={className}>{children}</h3>;
    case 4:
      return <h4 key={key} className={className}>{children}</h4>;
    case 5:
      return <h5 key={key} className={className}>{children}</h5>;
    default:
      return <h6 key={key} className={className}>{children}</h6>;
  }
}

export function CmsRichText({ blocks, paragraphClassName }: CmsRichTextProps) {
  return (
    <>
      {blocks.map((block, blockIdx) => {
        const lines = block.split(/\r?\n/);

        // Pure bullet list block
        if (lines.every((l) => /^\s*[-*+]\s+/.test(l))) {
          return (
            <ul key={blockIdx} className="list-disc pl-6 space-y-2">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineMarkdown(line.replace(/^\s*[-*+]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }

        // Pure ordered list block
        if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
          return (
            <ol key={blockIdx} className="list-decimal pl-6 space-y-2">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineMarkdown(line.replace(/^\s*\d+\.\s+/, ""))}</li>
              ))}
            </ol>
          );
        }

        // Blockquote block
        if (lines.every((l) => /^\s*>\s?/.test(l))) {
          const quoteText = lines.map((l) => l.replace(/^\s*>\s?/, "")).join("\n");
          return (
            <blockquote
              key={blockIdx}
              className="border-l-2 border-ink-primary/30 pl-space-16 italic"
            >
              {renderInlineMarkdown(quoteText)}
            </blockquote>
          );
        }

        // Heading on first line (optionally followed by paragraph lines without blank line)
        const headingMatch = lines[0].match(/^(#{1,6})\s+(.+)$/);
        if (headingMatch) {
          const level = headingMatch[1].length;
          const headingText = headingMatch[2];
          const rest = lines.slice(1).join("\n").trim();
          if (!rest) {
            return renderHeading(level, headingText, String(blockIdx));
          }
          return (
            <Fragment key={blockIdx}>
              {renderHeading(level, headingText, `${blockIdx}-h`)}
              <p className={paragraphClassName}>{renderInlineMarkdown(rest)}</p>
            </Fragment>
          );
        }

        return (
          <p key={blockIdx} className={paragraphClassName}>
            {renderInlineMarkdown(block)}
          </p>
        );
      })}
    </>
  );
}

