import type { ContactUsPageContent } from "@/types/content";

export const contactUsContent: ContactUsPageContent = {
  seo: {
    title: "Contact Us",
    description:
      "Reach MIROS Hospitality for reservations, partnerships, and press or media inquiries. Visit our Bengaluru registered office or write to our concierge team.",
    siteName: "MIROS Hospitality",
    ogImage: "/assets/our-story/hero-base.jpg",
    keywords: [
      "Contact MIROS Hospitality",
      "MIROS reservations",
      "MIROS partnerships",
      "MIROS Bengaluru office",
      "MIROS Hospitality press",
    ],
  },
  hero: {
    title: "Contact Us",
    backgroundImage: {
      src: "/assets/our-story/hero-base.jpg",
      alt: "Sunlit courtyard pavilion at MIROS Hospitality",
      width: 1920,
      height: 550,
    },
    overlayImage: {
      src: "/assets/our-story/hero-overlay.png",
      alt: "Architectural greenery overlay at MIROS Hospitality",
      width: 1920,
      height: 550,
    },
  },
  form: {
    eyebrow: "Send us a message",
    heading: "Feel free to write",
    fields: [
      {
        id: "name",
        type: "text",
        label: "Name",
        placeholder: "Enter Name",
        required: true,
      },
      {
        id: "email",
        type: "email",
        label: "Email",
        placeholder: "Enter Email",
        required: true,
      },
      {
        id: "subject",
        type: "text",
        label: "Subject",
        placeholder: "Enter Subject",
        required: true,
      },
      {
        id: "phone",
        type: "tel",
        label: "Phone",
        placeholder: "Enter Phone",
        required: false,
      },
      {
        id: "message",
        type: "textarea",
        label: "Message",
        placeholder: "Message",
        required: true,
      },
    ],
    submitLabel: "Send Message",
    resetLabel: "Clear",
    successTitle: "Thank you for writing to us.",
    successMessage:
      "Your inquiry has been noted by our hospitality team. We will get back to you shortly.",
  },
  sidebar: {
    eyebrow: "Need any help?",
    heading: "Get in touch with us",
    office: {
      title: "Registered Office",
      addressLines: [
        "MIROS Hospitality Pvt. Ltd.,",
        "12 Residency Road, Bengaluru, Karnataka 560025",
      ],
    },
    tabs: [
      {
        id: "reservations",
        label: "Reservations",
        channels: [
          {
            id: "reservations-phone",
            type: "phone",
            title: "Have any question?",
            value: "+91 80 4000 1000",
            href: "tel:+918040001000",
          },
          {
            id: "reservations-email",
            type: "email",
            title: "Write email",
            value: "reservations@miros.com",
            href: "mailto:reservations@miros.com",
          },
        ],
      },
      {
        id: "partner",
        label: "Partner With Us",
        channels: [
          {
            id: "partner-email",
            type: "email",
            title: "Write email",
            value: "partnerships@miros.com",
            href: "mailto:partnerships@miros.com",
          },
        ],
      },
      {
        id: "press",
        label: "Press & Media",
        channels: [
          {
            id: "press-email",
            type: "email",
            title: "Write email",
            value: "press@miros.com",
            href: "mailto:press@miros.com",
          },
        ],
      },
    ],
  },
};
