import type { LegalPageContent, LegalPageSlug } from "@/types/content";

export const legalPagesContent: Record<LegalPageSlug, LegalPageContent> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    desktopCopyMaxWidth: "narrow",
    seo: {
      title: "Privacy Policy",
      description:
        "Learn how MIROS Hospitality collects, uses, and safeguards personal information shared through our website.",
      siteName: "MIROS Hospitality",
      ogImage: "/assets/hero/hero-overlay.jpg",
      keywords: [
        "MIROS Hospitality Privacy Policy",
        "MIROS data privacy",
        "miroshotels.com privacy",
      ],
    },
    paragraphs: [
      "This privacy policy sets out how we use and protect any information that guest(s) give us when they use this website.",
      "We are committed to ensuring that the guest's privacy is protected. Should we ask the visitor/guest to provide certain information by which they can be identified when using this website, then the visitor/guest can be assured that it will only be used in accordance with this privacy strategy.",
      "We at MIROS are committed to the privacy of everyone who accesses our website miroshotels.com. It only collects personal data about the visitor/guest as needed to provide them with outstanding services, and to help process their requests or provide them with information.",
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    desktopCopyMaxWidth: "wide",
    seo: {
      title: "Terms & Conditions",
      description:
        "Review booking, payment, check-in verification, and stay terms for direct reservations at MIROS Hospitality.",
      siteName: "MIROS Hospitality",
      ogImage: "/assets/hero/hero-overlay.jpg",
      keywords: [
        "MIROS Hospitality Terms and Conditions",
        "MIROS booking terms",
        "hotel reservation terms",
      ],
    },
    paragraphs: [
      "You are making a booking with the hotel directly.",
      "Please review the booking and cancellation policies for the bookings. In case you make a change or cancel the booking, the cancellation penalties specified may apply.",
      "You may be asked to furnish the form of payment and identification proofs during check-in.",
      "Other inclusions not listed as a part of this booking may be chargeable.",
    ],
  },
  "cancellation-policy": {
    slug: "cancellation-policy",
    title: "Cancellation & Refund Policy",
    desktopCopyMaxWidth: "wide",
    seo: {
      title: "Cancellation & Refund Policy",
      description:
        "Understand MIROS Hospitality's direct booking cancellation windows, refund eligibility, and no-show policies.",
      siteName: "MIROS Hospitality",
      ogImage: "/assets/hero/hero-overlay.jpg",
      keywords: ["MIROS Cancellation Policy", "MIROS Refund Policy", "hotel cancellation charges"],
    },
    paragraphs: [
      "If cancellation is done 7 or more days prior to arrival, then the full amount will be refunded.",
      "If cancellation is done between 5 - 7 days of arrival, then 50% of the booking amount will be charged.",
      "If cancellation is done within 5 days of arrival, then the full amount will be charged.",
      "If no show, then the full amount will be charged.",
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    desktopCopyMaxWidth: "narrow",
    seo: {
      title: "Cookie Policy",
      description:
        "Learn what cookies are, how MIROS Hospitality uses cookies and similar technologies, and how they support your experience.",
      siteName: "MIROS Hospitality",
      ogImage: "/assets/hero/hero-overlay.jpg",
      keywords: ["MIROS Hospitality Cookie Policy", "MIROS cookies", "website cookie policy"],
    },
    paragraphs: [
      "We use cookies and similar technologies to make our website work effectively, understand how visitors use it, and improve your experience.",
      "What are cookies?\nCookies are small text files stored on your device when you visit a website. They help websites remember your preferences, understand usage, and provide relevant functionality.",
      "How we use cookies\nWe may use cookies to:\nKeep the website secure and functional\nRemember your preferences and settings\nUnderstand how visitors interact with our website\nImprove website performance and user experience\nMeasure the effectiveness of our marketing campaigns",
    ],
  },
};
