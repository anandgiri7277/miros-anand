import { siteContent } from "@/content/site";
import type { OurStoryPageContent } from "@/types/content";

export const ourStoryContent: OurStoryPageContent = {
  seo: {
    title: "Our Story",
    description:
      "Miracle + os: small islands of wonder made for the curious traveller by Abhinandan Lodha and Ranvir Bhandari.",
    siteName: siteContent.seo.siteName,
    ogImage: "/assets/our-story/hero-base.jpg",
    keywords: [
      "MIROS Our Story",
      "Abhinandan Lodha",
      "Ranvir Bhandari",
      "MIROS Old Goa",
      "MIROS Neral",
      "MIROS Anjarle",
    ],
  },
  hero: {
    title: "Our Story",
    backgroundImage: {
      src: "/assets/our-story/hero-base.jpg",
      alt: "MIROS sunset pavilion and surrounding valley",
      width: 1584,
      height: 672,
    },
    overlayImage: {
      src: "/assets/our-story/hero-overlay.png",
      alt: "Architectural silhouette overlay",
      width: 736,
      height: 412,
    },
  },
  beginning: {
    eyebrow: "THE BEGINNING",
    headingLines: ["Made for the", "curious traveller."],
    description:
      "A new kind of traveller was emerging: as happy in hiking boots as in handmade loafers, as much at home in a nature reserve as at a dinner party. They wanted to see more, do more and feel more wherever they went. Miros was created for them: a place where every stay is shaped around the moments they seek. In 2025, we opened our doors to our first property in Old Goa.",
  },
  originStory: {
    eyebrow: "WHERE THE NAME COMES FROM",
    headline: "Miracle + os",
    statement:
      "We imagined small islands of wonder in a world that had started to look the same everywhere.",
    body: 'Miros joins "miracle" with "os", the Greek suffix for an island. Every Miros is meant to be just that: an island of wonder, shaped by the place it stands in, where no two stays are ever the same.',
    image: {
      src: "/assets/our-story/origin-blob.jpg",
      alt: "MIROS warm reception lounge with botanical mural and greenery",
      width: 1376,
      height: 768,
    },
  },
  promise: {
    eyebrow: "WHAT WE BELIEVE",
    headingLines: ["Luxury is a moment,", "not a thing."],
    mobileHeading: "Luxury is a moment, not a thing.",
    subtitle: "It was never about designer labels or marble lobbies. It was always the little things.",
    closingLine: "Safe. Respected. Effortlessly looked after.",
    items: [
      {
        id: "promise-01",
        numeral: "01",
        title: "The first sip of coffee as the sun comes up.",
        openImage: {
          src: "/assets/our-story/origin-blob.jpg",
          alt: "Morning sunlight inside a tranquil MIROS lounge",
          width: 1376,
          height: 768,
        },
        closedImage: {
          src: "/assets/our-story/origin-blob.jpg",
          alt: "Morning coffee moment at MIROS",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "promise-02",
        numeral: "02",
        title: "A breakfast order remembered, without being asked twice.",
        openImage: {
          src: "/assets/our-story/promise-02-open.jpg",
          alt: "MIROS chef preparing fresh artisanal breakfast",
          width: 1584,
          height: 672,
        },
        closedImage: {
          src: "/assets/our-story/promise-02-closed.jpg",
          alt: "Culinary detail at MIROS",
          width: 1024,
          height: 1024,
        },
      },
      {
        id: "promise-03",
        numeral: "03",
        title: "Your dog, greeted like a guest.",
        openImage: {
          src: "/assets/our-story/promise-03-open.jpg",
          alt: "Relaxed evening dinner with family and pets at MIROS",
          width: 1584,
          height: 672,
        },
        closedImage: {
          src: "/assets/our-story/promise-03-closed.jpg",
          alt: "Evening courtyard table at MIROS",
          width: 1584,
          height: 672,
        },
      },
      {
        id: "promise-04",
        numeral: "04",
        title: "A room made fresh while you were out.",
        openImage: {
          src: "/assets/our-story/promise-04-open.jpg",
          alt: "Sunlit afternoon reading corner at MIROS",
          width: 1584,
          height: 672,
        },
        closedImage: {
          src: "/assets/our-story/promise-04-closed.jpg",
          alt: "Peaceful afternoon garden nook at MIROS",
          width: 1024,
          height: 1024,
        },
      },
    ],
  },
  founders: {
    eyebrow: "THE PEOPLE BEHIND MIROS",
    heading: "Built by people who believe in moments.",
    founders: [
      {
        id: "abhinandan-lodha",
        name: "Abhinandan Lodha",
        bio: "Chairperson, The House of Abhinandan Lodha — Abhinandan Lodha built The House of Abhinandan Lodha around one idea: that old industries deserve fresh thinking. After changing how India owns land, he turned to hospitality, with a simple belief that the best stays aren't remembered for their rooms but for how they made you feel. Miros is that belief, brought to life.",
        quote:
          "“We're now creating destinations that are rooted in emotion, curated with care, and designed to leave behind memories that last a lifetime.”",
        portrait: {
          src: "/assets/our-story/founder-abhinandan.png",
          alt: "Portrait of Abhinandan Lodha",
          width: 1600,
          height: 1265,
        },
        layout: "text-left",
      },
      {
        id: "ranvir-bhandari",
        name: "Ranvir Bhandari",
        bio: "President, Miros Hotels & Resorts — Ranvir Bhandari has spent more than four decades in luxury hospitality, leading teams at The Oberoi Group, ITC Hotels and Soneva. Known for his people-first leadership and his passion for mentoring young hoteliers, he brings to Miros a lifetime's understanding of what makes service truly memorable: warmth that feels effortless, and care that never feels staged.",
        quote: "“Guests today don't just travel, they explore, seek and discover.”",
        portrait: {
          src: "/assets/our-story/founder-ranvir.png",
          alt: "Portrait of Ranvir Bhandari",
          width: 1600,
          height: 1265,
        },
        layout: "text-right",
      },
    ],
  },
  islands: {
    eyebrow: "Three islands. So far.",
    heading: "Where will you stay?",
    cards: [
      {
        id: "miros-goa",
        city: "Old Goa",
        title: "MIROS Goa",
        description:
          "A boutique retreat steps from Bom Jesus, with heritage walks, poolside breakfasts and Goa beyond its beaches.",
        href: "/properties/miros-goa",
        ctaLabel: "Explore Stay",
        image: {
          src: "/assets/destinations/goa-assagao.jpg",
          alt: "MIROS Goa Old Goa boutique sanctuary",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "miros-neral",
        city: "Neral",
        title: "MIROS Neral",
        description:
          "Garden cottages in the Sahyadri foothills, with starlit dinners and bonfire evenings, just two hours from Mumbai.",
        href: "/properties/miros-neral",
        ctaLabel: "Explore Stay",
        image: {
          src: "/assets/our-story/island-neral.jpg",
          alt: "MIROS Neral hillside retreat",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "miros-anjarle",
        city: "Anjarle",
        title: "MIROS Anjarle",
        description:
          "Amid coconut groves near Anjarle Beach, a hidden Konkan retreat of village trails, sunsets and slow pool days.",
        href: "/properties/miros-anjarle",
        ctaLabel: "Explore Stay",
        image: {
          src: "/assets/our-story/island-anjarle.jpg",
          alt: "MIROS Anjarle coastal retreat",
          width: 1376,
          height: 768,
        },
      },
    ],
  },
  propertyIntro: {
    eyebrow: "THE BEGINNING",
    headingLines: ["Made for the", "curious traveller."],
    mobileHeading: "Made for the curious traveller.",
    description:
      "A new kind of traveller was emerging: as happy in hiking boots as in handmade loafers, as much at home in a nature reserve as at a dinner party. They wanted to see more, do more and feel more wherever they went. Miros was created for them: a place where every stay is shaped around the moments they seek. Safe. Respected. Effortlessly looked after.",
    collageDesktop: {
      src: "/assets/our-story/neral-collage.jpg",
      alt: "MIROS architecture surrounded by greenery and hills",
      width: 4096,
      height: 2731,
    },
    collageMobile: {
      src: "/assets/our-story/neral-collage-mobile.jpg",
      alt: "MIROS hills and waterfalls panorama",
      width: 1152,
      height: 928,
    },
  },
  ctaBanner: {
    eyebrow: "Three islands. So far.",
    headingLines: ["Be part of", "the story."],
    ctaLabel: "Book a Stay",
    ctaHref: "/#booking-search",
    secondaryCtaLabel: "Explore Destinations",
    secondaryCtaHref: "/properties/miros-goa",
    backgroundImage: {
      src: "/assets/cta/your-next-miros.jpg",
      alt: "MIROS serene architectural retreat at dusk",
      width: 1584,
      height: 672,
    },
  },
};
