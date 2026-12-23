import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";

type ButtonVariant =
  "primary" | "secondary" | "outline-light" | "outline-dark" | "text-link" | "text-link-strong";

interface BaseProps {
  variant?: ButtonVariant;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "h-[48px] px-space-24 py-space-12 bg-surface-action-primary text-ink-on-primary font-secondary font-semibold text-button hover:bg-surface-action-primary-hover active:scale-[0.98]",
  secondary:
    "h-[48px] px-space-24 py-space-12 border border-stroke-cookie-deny text-ink-primary font-secondary font-semibold text-button hover:bg-[#f5f8f3] hover:border-[#7f8a72] active:bg-[#dfe2dc] active:scale-[0.98]",
  "outline-light":
    "h-[48px] px-space-24 py-space-12 border-[length:var(--border-width-outline-button)] border-stroke-inverse text-ink-inverse font-secondary font-medium text-button hover:bg-white/15 active:scale-[0.98]",
  "outline-dark":
    "h-[48px] px-space-24 py-space-12 border-[length:var(--border-width-outline-button)] border-stroke-strong text-ink-primary font-secondary font-medium text-button hover:bg-surface-action-dark hover:text-ink-inverse active:scale-[0.98]",
  "text-link": "p-0 text-ink-primary font-secondary font-normal text-body-md hover:text-ink-accent",
  "text-link-strong":
    "p-0 text-ink-primary font-secondary font-semibold text-body-md hover:text-ink-accent",
};

export function Button({
  variant = "primary",
  withArrow = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const shared = `group inline-flex items-center justify-center gap-space-8 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary focus-visible:ring-offset-2 ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRightIcon className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1" />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a href={href} className={shared} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={shared} {...anchorProps}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={shared}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
