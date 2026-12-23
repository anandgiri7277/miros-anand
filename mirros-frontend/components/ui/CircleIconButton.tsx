import type { ButtonHTMLAttributes } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";

interface CircleIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "prev" | "next";
  variant?: "outline" | "filled";
}

export function CircleIconButton({
  direction,
  variant = direction === "next" ? "filled" : "outline",
  disabled,
  className = "",
  ...props
}: CircleIconButtonProps) {
  const base =
    "inline-flex size-[48px] shrink-0 items-center justify-center rounded-full transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stroke-action-primary focus-visible:ring-offset-2";

  const styleByVariant =
    variant === "filled"
      ? disabled
        ? "bg-surface-action-disabled text-ink-disabled cursor-not-allowed"
        : "bg-surface-action-dark text-icon-inverse hover:bg-black/80 active:scale-95 cursor-pointer"
      : disabled
        ? "border border-stroke-disabled text-icon-default cursor-not-allowed"
        : "border border-stroke-strong text-icon-strong hover:bg-surface-action-dark hover:text-icon-inverse active:scale-95 cursor-pointer";

  const Icon = direction === "prev" ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${base} ${styleByVariant} ${className}`}
      {...props}
    >
      <Icon />
    </button>
  );
}
