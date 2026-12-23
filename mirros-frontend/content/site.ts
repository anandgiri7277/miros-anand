import type { SiteContent } from "@/types/content";

export const siteContent: SiteContent = {
  header: {
    logo: {
      src: "/assets/brand/miros-logo-mask.png",
      alt: "MIROS Hotels & Resorts",
      width: 168,
      height: 44,
    },
    navItems: [
      {
        id: "destinations",
        label: "Destinations",
        dropdownTitle: "OUR DESTINATIONS",
        dropdownItems: [
          {
            label: "Goa",
            href: "/properties/miros-goa",
            description: "MIROS Goa — Old Goa",
            column: "a",
          },
          {
            label: "Anjarle",
            href: "/properties/miros-anjarle",
            description: "MIROS Anjarle — Dapoli, Konkan Coast",
            column: "a",
          },
          {
            label: "Neral",
            href: "/properties/miros-neral",
            description: "MIROS Neral — Matheran Foothills",
            column: "a",
          },
          {
            label: "Mumbai",
            href: "/properties/mumbai-bandra",
            description: "MIROS Mumbai — Bandra",
            column: "b",
          },
          {
            label: "Bengaluru",
            href: "/properties/bengaluru-indiranagar",
            description: "MIROS Bengaluru — Indiranagar",
            column: "b",
          },
          {
            label: "Delhi",
            href: "/properties/delhi-hauz-khas",
            description: "MIROS Delhi",
            column: "b",
          },
        ],
      },
      { id: "experiences", label: "Experiences", href: "/#experiences" },
      { id: "offers", label: "Offers", href: "/offers" },
      { id: "our-story", label: "Our Story", href: "/our-story" },
      {
        id: "more",
        label: "More",
        dropdownTitle: "MORE",
        dropdownItems: [
          {
            label: "Miros Club",
            href: "/miros-circle",
            description: "More stays. More privileges. Year after year.",
          },
        ],
      },
    ],
    cta: {
      label: "Book a Stay",
      href: "/#booking-search",
    },
  },
  footer: {
    logo: {
      src: "/assets/brand/miros-logo-mask.png",
      alt: "MIROS Hotels & Resorts",
      width: 168,
      height: 44,
    },
    tagline: "The Spirit of Discovery",
    columns: [
      {
        id: "destinations",
        title: "Destinations",
        links: [
          { label: "MIROS Goa", href: "/properties/miros-goa" },
          { label: "MIROS Anjarle", href: "/properties/miros-anjarle" },
          { label: "MIROS Neral", href: "/properties/miros-neral" },
        ],
      },
      {
        id: "explore",
        title: "Explore",
        links: [
          { label: "Offers", href: "/offers" },
          { label: "Our Story", href: "/our-story" },
          { label: "Miros Club", href: "/miros-circle" },
          { label: "Partner with Us", href: "/contact-us" },
        ],
      },
      {
        id: "about",
        title: "About",
        links: [
          { label: "Journal", href: "/journal" },
          { label: "Press & Media", href: "/press-media" },
        ],
      },
      {
        id: "help",
        title: "Help",
        links: [
          { label: "Contact Us", href: "/contact-us" },
          { label: "FAQs", href: "/properties/miros-neral#faq" },
          { label: "Pet Policy", href: "/properties/miros-anjarle#faq" },
          { label: "Careers", href: "#footer" },
        ],
      },
      {
        id: "reservations",
        title: "Reservations",
        links: [
          { label: "+91 72088 15975", href: "tel:+917208815975" },
          { label: "reservations@miros.co", href: "mailto:reservations@miros.co" },
        ],
      },
      {
        id: "legal",
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms & Conditions", href: "/terms-and-conditions" },
          { label: "Cancellation Policy", href: "/cancellation-policy" },
          { label: "Cookie Policy", href: "/cookie-policy" },
        ],
      },
      {
        id: "follow",
        title: "Follow Us",
        links: [
          { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
          { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
        ],
      },
    ],
    copyright: "© 2026 MIROS Hotels & Resorts. All rights reserved.",
    poweredBy: "The Spirit of Discovery",
  },
  cookiePopup: {
    title: "Cookie Policy",
    description:
      "We use cookies and similar technologies to make our website work effectively, understand how visitors use it, and improve your experience.",
    denyLabel: "Deny",
    acceptLabel: "Accept All",
    closeAriaLabel: "Close cookie policy notice",
  },
  seo: {
    title: "MIROS Hotels & Resorts | Reignite Your Spirit of Discovery",
    description:
      "Thoughtful spaces, local soul and experiences across Old Goa, Anjarle, and Neral that let you know a place, and yourself, a little better.",
    siteName: "MIROS Hotels & Resorts",
    ogImage: "/assets/hero/hero-overlay.jpg",
    keywords: [
      "MIROS Hotels & Resorts",
      "MIROS Goa",
      "MIROS Old Goa",
      "MIROS Anjarle",
      "MIROS Neral",
      "luxury boutique resorts India",
    ],
  },
};
