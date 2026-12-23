import Image from "next/image";
import type { MediaAsset } from "@/types/content";

interface MirosLogoProps {
  logo: MediaAsset;
  tone?: "inverse" | "dark";
  className?: string;
  priority?: boolean;
}

export function MirosLogo({
  logo,
  tone = "inverse",
  className = "",
  priority = false,
}: MirosLogoProps) {
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={`h-[34px] w-auto lg:h-[44px] object-contain ${
        tone === "inverse" ? "brightness-0 invert" : ""
      } ${className}`}
    />
  );
}
