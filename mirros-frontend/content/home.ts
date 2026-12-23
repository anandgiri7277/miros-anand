import type { HomePageContent } from "@/types/content";
import { siteContent } from "@/content/site";

export const homeContent: HomePageContent = {
  seo: siteContent.seo,
  hero: {
    titleLines: ["Reignite Your Spirit", "of Discovery"],
    isPlaceholderTitle: false,
    backgroundImage: {
      src: "/assets/hero/hero-courtyard.jpg",
      alt: "MIROS courtyard lounge overlooking lush gardens",
      width: 1376,
      height: 768,
    },
    overlayImage: {
      src: "/assets/hero/hero-overlay.jpg",
      alt: "MIROS open-air timber pavilion with woven pendant lanterns and pool",
      width: 4096,
      height: 2731,
    },
    bookingSearch: {
      fields: [
        {
          id: "destination",
          label: "Destination / City",
          placeholder: "Select destination",
          defaultValue: "Goa",
          options: ["Goa", "Dapoli", "Matheran"],
          showChevron: true,
        },
        {
          id: "property",
          label: "Property",
          placeholder: "Properties",
          options: [
            "MIROS Goa · Old Goa",
            "MIROS Anjarle · Dapoli",
            "MIROS Neral · Matheran Foothills",
          ],
          showChevron: false,
        },
        {
          id: "checkIn",
          label: "Check-in",
          placeholder: "Add date",
          showChevron: false,
        },
        {
          id: "checkOut",
          label: "Check-out",
          placeholder: "Add date",
          showChevron: false,
        },
        {
          id: "guests",
          label: "Guests",
          placeholder: "2 guests",
          defaultValue: "2 guests",
          options: ["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"],
          showChevron: true,
        },
      ],
      submitLabel: "Search",
    },
  },
  destinations: {
    eyebrow: "OUR DESTINATIONS",
    heading: "Begin your journey here",
    tabs: ["Featured", "Goa", "Dapoli", "Matheran"],
    properties: [
      {
        id: "miros-goa",
        city: "Goa",
        title: "MIROS Goa · Old Goa",
        description:
          "A boutique retreat steps from Bom Jesus, with heritage walks, poolside breakfasts and Goa beyond its beaches.",
        href: "/properties/miros-goa",
        ctaLabel: "Explore the Stay",
        image: {
          src: "/assets/destinations/goa-assagao.jpg",
          alt: "MIROS Goa Old Goa courtyard and tropical palms",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "miros-anjarle",
        city: "Dapoli",
        title: "MIROS Anjarle · Dapoli, Konkan Coast",
        description:
          "Amid coconut groves near Anjarle Beach, a hidden Konkan retreat of village trails, sunsets and slow pool days.",
        href: "/properties/miros-anjarle",
        ctaLabel: "Explore the Stay",
        image: {
          src: "/assets/our-story/island-anjarle.jpg",
          alt: "MIROS Anjarle Dapoli Konkan coast retreat",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "miros-neral",
        city: "Matheran",
        title: "MIROS Neral · Matheran Foothills",
        description:
          "Garden cottages in the Sahyadri foothills, with starlit dinners and bonfire evenings, just two hours from Mumbai.",
        href: "/properties/miros-neral",
        ctaLabel: "Explore the Stay",
        image: {
          src: "/assets/our-story/island-neral.jpg",
          alt: "MIROS Neral Matheran foothills retreat",
          width: 1376,
          height: 768,
        },
      },
    ],
  },
  stayPillars: {
    eyebrow: "THE MIROS EXPERIENCE",
    headingLines: ["Not just a stay.", "A discovery."],
    lead: "Thoughtful spaces, local soul and experiences that let you know a place, and yourself, a little better.",
    circleVector: {
      src: "/assets/stay/stay-circle.svg",
      alt: "",
      width: 629,
      height: 600,
    },
    pillars: [
      {
        id: "stay",
        title: "Stay",
        description: "Spaces that feel right, the moment you walk in.",
        image: {
          src: "/assets/stay/stay-photo.jpg",
          alt: "MIROS warm reception lounge with botanical mural and brass tables",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "discover",
        title: "Discover",
        description: "Experiences inspired by the place you're in.",
        image: {
          src: "/assets/stay/discover-photo.png",
          alt: "MIROS curated destination discovery amidst palm-fringed pools",
          width: 1408,
          height: 768,
        },
      },
      {
        id: "connect",
        title: "Connect",
        description: "Time together, or time to yourself.",
        image: {
          src: "/assets/stay/connect-photo.png",
          alt: "MIROS gathering and warm courtyard hospitality moments",
          width: 1408,
          height: 768,
        },
      },
    ],
  },
  services: {
    eyebrow: "THOUGHTFUL HOSPITALITY",
    heading: "The MIROS difference",
    cards: [
      {
        id: "thoughtfully-veg",
        numeral: "01",
        title: "Thoughtfully Veg",
        image: {
          src: "/assets/services/01-pure-veg-cuisine.jpg",
          alt: "Thoughtfully vegetarian cuisine served at MIROS",
          width: 896,
          height: 1200,
        },
      },
      {
        id: "paws-welcome",
        numeral: "02",
        title: "Paws Welcome",
        image: {
          src: "/assets/services/02-pet-friendly.jpg",
          alt: "Pet-friendly suites and outdoor lawns at MIROS",
          width: 896,
          height: 1200,
        },
      },
      {
        id: "multi-generational",
        numeral: "03",
        title: "Multi-Generational",
        image: {
          src: "/assets/services/03-family-friendly.jpg",
          alt: "Multi-generational family-friendly stays at MIROS",
          width: 896,
          height: 1200,
        },
      },
      {
        id: "naturally-peaceful",
        numeral: "04",
        title: "Naturally Peaceful",
        image: {
          src: "/assets/services/04-peaceful-getaways.jpg",
          alt: "Naturally peaceful garden getaway at MIROS",
          width: 896,
          height: 1200,
        },
      },
      {
        id: "quietly-attentive",
        numeral: "05",
        title: "Quietly Attentive",
        image: {
          src: "/assets/services/05-personalised-hospitality.jpg",
          alt: "Quietly attentive hospitality at MIROS",
          width: 896,
          height: 1200,
        },
      },
      {
        id: "discreetly-private",
        numeral: "06",
        title: "Discreetly Private",
        image: {
          src: "/assets/services/06-pickup-and-drop.jpg",
          alt: "Discreetly private retreats and bespoke transfers",
          width: 896,
          height: 1200,
        },
      },
    ],
  },
  experiences: {
    eyebrow: "CURATED EXPERIENCES",
    heading: "Make your stay yours.",
    ctaLabel: "Explore Experiences",
    ctaHref: "#reels",
    cards: [
      {
        id: "explore",
        tag: "EXPLORE",
        titleLines: ["Uncover the place and its stories."],
        description:
          "Local landmarks, hidden corners and stories that show you the place beyond the guidebook.",
        href: "#destinations",
        image: {
          src: "/assets/experiences/explore.jpg",
          alt: "Heritage walk and cultural exploration experience",
          width: 1024,
          height: 1024,
        },
      },
      {
        id: "indulge",
        tag: "INDULGE",
        titleLines: ["Flavours worth slowing down for."],
        description: "Thoughtfully crafted menus, served in settings you'll remember.",
        href: "#offers",
        image: {
          src: "/assets/experiences/indulge.jpg",
          alt: "Regional tasting dinner experience",
          width: 1584,
          height: 672,
        },
      },
      {
        id: "unwind",
        tag: "WANDER",
        titleLines: ["Go at your own pace."],
        description: "Trails, cycles and open landscapes, waiting to be explored.",
        href: "#offers",
        image: {
          src: "/assets/experiences/unwind.jpg",
          alt: "Restorative trails and outdoor wellness",
          width: 1024,
          height: 1024,
        },
      },
      {
        id: "connect",
        tag: "GATHER",
        titleLines: ["Evenings made for togetherness."],
        description: "Bonfires, shared tables and stories that stretch into the night.",
        href: "#cta-book",
        image: {
          src: "/assets/experiences/connect.jpg",
          alt: "Bonfires and intimate evening gatherings at MIROS",
          width: 1152,
          height: 928,
        },
      },
    ],
  },
  reels: {
    eyebrow: "REEL WORTHY",
    heading: "A glimpse of what awaits.",
    cards: [
      {
        id: "reel-1",
        title: "Mornings at MIROS Old Goa",
        viewsLabel: "8M Views",
        href: "#reels",
        image: {
          src: "/assets/reels/reel-01.jpg",
          alt: "MIROS Old Goa highlight reel",
          width: 928,
          height: 1152,
        },
      },
      {
        id: "reel-2",
        title: "Konkan trails in Anjarle",
        viewsLabel: "6.4M Views",
        href: "#reels",
        image: {
          src: "/assets/reels/reel-02.jpg",
          alt: "MIROS Anjarle highlight reel",
          width: 928,
          height: 1152,
        },
      },
      {
        id: "reel-3",
        title: "Starlit nights in Neral",
        viewsLabel: "5.2M Views",
        href: "#reels",
        image: {
          src: "/assets/reels/reel-03.jpg",
          alt: "MIROS Neral highlight reel",
          width: 928,
          height: 1152,
        },
      },
      {
        id: "reel-4",
        title: "The MIROS Circle experience",
        viewsLabel: "4.1M Views",
        href: "#reels",
        image: {
          src: "/assets/reels/reel-04.jpg",
          alt: "MIROS Circle highlight reel",
          width: 928,
          height: 1152,
        },
      },
    ],
  },
  offers: {
    eyebrow: "CURATED OFFERS",
    headingLines: ["A Little Extra,", "On Us"],
    description: "Your next escape just got a little sweeter.",
    cards: [
      {
        id: "stay-3-pay-2",
        tag: "STAYS",
        title: "Stay 3, Pay 2",
        description:
          "Stay three nights and pay for just two. More time for heritage walks, slow breakfasts and poolside afternoons.",
        ctaLabel: "View offer",
        href: "/offers",
        image: {
          src: "/assets/offers/offer-long-weekend.jpg",
          alt: "Stay 3, Pay 2 offer at MIROS",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "day-at-neral",
        tag: "DAY OUT",
        title: "A Day at Neral",
        description:
          "Trade the city for a day in the countryside. Long lunch, pool access and curated experiences across 120 acres.",
        ctaLabel: "View offer",
        href: "/offers",
        image: {
          src: "/assets/offers/offer-table-for-two.jpg",
          alt: "A Day at Neral curated experience",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "slow-mornings",
        tag: "WELLNESS",
        title: "Slow Mornings",
        description: "Daily spa credit and late checkout when you stay midweek.",
        ctaLabel: "View offer",
        href: "/offers",
        image: {
          src: "/assets/offers/offer-slow-mornings.jpg",
          alt: "Slow Mornings wellness offer at MIROS",
          width: 1376,
          height: 768,
        },
      },
    ],
  },
  testimonials: {
    items: [
      {
        id: "testimonial-1",
        quote:
          "Thoughtful spaces, unhurried mornings, and a team that remembered how we take our morning coffee without ever being asked twice.",
        author: "Aarav & Meera Nair",
        location: "MIROS Goa · Old Goa",
      },
      {
        id: "testimonial-2",
        quote:
          "Two hours from Mumbai yet worlds away. Our dog had the run of the garden lawns while we lingered by the bonfire under clear stars.",
        author: "Ananya Iyer",
        location: "MIROS Neral · Matheran Foothills",
      },
      {
        id: "testimonial-3",
        quote:
          "Coconut groves, quiet village trails, and pure vegetarian Konkan flavours that made every meal memorable.",
        author: "Rohan Mehta",
        location: "MIROS Anjarle · Dapoli",
      },
    ],
  },
  pressTicker: {
    items: [
      {
        id: "bw-hotelier",
        excerpt:
          "Thoughtful luxury retreats shaped around local character across Old Goa, Neral, and Anjarle.",
        publication: "BW HOTELIER",
        logoStyle: "bw",
        href: "/press-media",
        image: {
          src: "/assets/press/press-01.jpg",
          alt: "BW Hotelier feature on MIROS Hospitality",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "business-standard",
        excerpt:
          "MIROS reimagines boutique hospitality with pet-friendly sanctuaries and unhurried pacing.",
        publication: "Business Standard",
        logoStyle: "business-standard",
        href: "/press-media",
        image: {
          src: "/assets/press/press-02.jpg",
          alt: "Business Standard feature on MIROS Hospitality",
          width: 1024,
          height: 1024,
        },
      },
      {
        id: "financial-express",
        excerpt: "From UNESCO heritage lanes in Old Goa to the Konkan coast of Anjarle.",
        publication: "FINANCIAL EXPRESS",
        logoStyle: "financial-express",
        href: "/press-media",
        image: {
          src: "/assets/press/press-03.jpg",
          alt: "Financial Express feature on MIROS Hospitality",
          width: 928,
          height: 1152,
        },
      },
      {
        id: "forbes-india",
        excerpt: "Small islands of wonder designed for curious, multi-generational travellers.",
        publication: "Forbes",
        logoStyle: "forbes",
        href: "/press-media",
        image: {
          src: "/assets/press/press-04.jpg",
          alt: "Forbes India feature on MIROS Hospitality",
          width: 928,
          height: 1152,
        },
      },
      {
        id: "hotelier-india",
        excerpt: "Warm, effortless hospitality rooted in emotion and curated with care.",
        publication: "hotelier india",
        logoStyle: "hotelier-india",
        href: "/press-media",
        image: {
          src: "/assets/press/press-05.jpg",
          alt: "Hotelier India feature on MIROS Hospitality",
          width: 928,
          height: 1152,
        },
      },
    ],
  },
  ctaBanner: {
    headingLines: ["Your island", "is waiting."],
    ctaLabel: "Find Your Miros",
    ctaHref: "#destinations",
    backgroundImage: {
      src: "/assets/cta/your-next-miros.jpg",
      alt: "MIROS serene architectural retreat at dusk",
      width: 1584,
      height: 672,
    },
  },
};
