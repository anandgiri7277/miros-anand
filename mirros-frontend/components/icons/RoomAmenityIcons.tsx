import type { SVGProps } from "react";

export function BalconyIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M13 4H18V20M2 20H5M13 20H22M10 12H10.01M13 2.6L5 4.6V21.8L13 19.8V2.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WifiIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M12 20H12.01M2 8.82C7.42725 3.72667 16.5727 3.72667 22 8.82M5 12.859C8.8673 9.4856 15.1327 9.4856 19 12.859M8.5 16.429C10.4337 14.9567 13.5663 14.9567 15.5 16.429"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AirConditioningIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2 12H22M12 2V22M20 16L16 12L20 8M4 8L8 12L4 16M16 4L12 8L8 4M8 20L12 16L16 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LivingRoomIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M20 9V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V9M2 11C2 9.89543 2.89543 9 4 9C5.10457 9 6 9.89543 6 11V14H18V11C18 9.89543 18.8954 9 20 9C21.1046 9 22 9.89543 22 11V17C22 17.5523 21.5523 18 21 18H3C2.44772 18 2 17.5523 2 17V11ZM4 18V20M20 18V20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WorkspaceIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M20 16V7C20 5.89543 19.1046 5 18 5H6C4.89543 5 4 5.89543 4 7V16M2.5 16H21.5L22 19C22 19.5523 21.5523 20 21 20H3C2.44772 20 2 19.5523 2 19L2.5 16Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PetFriendlyIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M12 14C9.5 14 7.5 16 7.5 18.2C7.5 19.7 8.8 20.5 10.2 20.5C11 20.5 11.5 20.2 12 20.2C12.5 20.2 13 20.5 13.8 20.5C15.2 20.5 16.5 19.7 16.5 18.2C16.5 16 14.5 14 12 14Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="6.5" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9.8" cy="7.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14.2" cy="7.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SmartTvIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="5" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 20H16M12 17V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MinibarIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 10H19M9 6.5V7.5M9 13.5V15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CoffeeMakerIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M5 9H16V15C16 17.7614 13.7614 20 11 20H10C7.23858 20 5 17.7614 5 15V9Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 10H18C19.1046 10 20 10.8954 20 12C20 13.1046 19.1046 14 18 14H16M8 4V6M12 4V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function WardrobeIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="4" y="3" width="16" height="18" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 3V21M9 11V13M15 11V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BathIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3 12H21V14C21 16.7614 18.7614 19 16 19H8C5.23858 19 3 16.7614 3 14V12Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 12V6C6 4.89543 6.89543 4 8 4C9.10457 4 10 4.89543 10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 19V21M17 19V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DiningIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M4 11H20M6 11V20M18 11V20M12 11V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 7H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
