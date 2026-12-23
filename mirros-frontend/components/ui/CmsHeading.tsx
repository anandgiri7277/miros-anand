import type { ReactNode } from "react";
import type { HeadingTag } from "@/types/content";

interface CmsHeadingProps {
  as?: HeadingTag;
  defaultAs?: HeadingTag;
  id?: string;
  className?: string;
  children: ReactNode;
}

export function CmsHeading({
  as,
  defaultAs = "h2",
  id,
  className,
  children,
}: CmsHeadingProps) {
  const Tag = as ?? defaultAs;
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}

