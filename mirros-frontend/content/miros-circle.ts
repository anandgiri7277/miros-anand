import type { MirosCircleCardVisual, MirosCirclePageContent } from "@/types/content";

const cardVisuals: Record<MirosCircleCardVisual["id"], MirosCircleCardVisual> = {
  member: {
    id: "member",
    tierLabel: "MEMBER",
    memberNoLabel: "MEMBER N°",
    cardNumber: "MP 0003 2026",
  },
  gold: {
    id: "gold",
    tierLabel: "GOLD",
    memberNoLabel: "MEMBER N°",
    cardNumber: "MP 0002 2026",
  },
  black: {
    id: "black",
    tierLabel: "BLACK",
    memberNoLabel: "MEMBER N°",
    cardNumber: "MP 0001 2026",
  },
};

export const mirosCircleContent: MirosCirclePageContent = {
  seo: {
    title: "Miros Circle",
    description:
      "More stays. More privileges. Year after year. Miros Circle is the membership programme of Miros Hotels & Resorts.",
    siteName: "MIROS Hotels & Resorts",
    ogImage: "/assets/miros-circle/hero-desktop.png",
    keywords: [
      "Miros Circle",
      "Miros membership",
      "Miros Gold",
      "Miros Black",
      "HOABL landowners",
    ],
  },
  hero: {
    title: "Miros Circle",
    subtitle: "More stays. More privileges. Year after year.",
    desktopImage: {
      src: "/assets/miros-circle/hero-desktop.png",
      alt: "MIROS Circle holiday escape with membership cards",
      width: 1536,
      height: 864,
    },
    mobileImage: {
      src: "/assets/miros-circle/hero-mobile.png",
      alt: "MIROS Circle getaway portrait view",
      width: 864,
      height: 1536,
    },
    cards: [cardVisuals.member, cardVisuals.gold, cardVisuals.black],
  },
  stickyNav: {
    tabs: [
      { id: "overview", label: "Overview" },
      { id: "benefits", label: "Benefits" },
      { id: "join", label: "Join" },
      { id: "destinations", label: "Destinations" },
      { id: "enquire", label: "How to Book" },
      { id: "faq", label: "FAQs" },
    ],
    ctaLabel: "Become a Member",
  },
  introduction: {
    eyebrow: "MIROS CIRCLE",
    heading: "Your circle, your privileges.",
    description:
      "Miros Circle is the membership programme of Miros Hotels & Resorts. It opens the door to unhurried weekends, quiet retreats and journeys worth remembering, with complimentary nights, privileged rates and benefits that grow with you, year after year.",
    highlights: [
      {
        number: "01",
        title: "Every Miros, one card",
        description:
          "Access across Old Goa, Vasco, Neral and Anjarle, with more destinations on the way.",
      },
      {
        number: "02",
        title: "Savings on every stay",
        description: "Up to 25% off additional nights, spa, food and beverage, and experiences.",
      },
      {
        number: "03",
        title: "Tomorrow's holidays, today's price",
        description:
          "One membership fee secures five years of complimentary nights, so future holidays are locked in at today's rate.",
      },
    ],
    coBrandLabel: "A privilege for landowners of",
    coBrandLogo: {
      src: "/assets/miros-circle/hoabl-logo.png",
      alt: "The House of Abhinandan Lodha",
      width: 584,
      height: 292,
    },
    founderQuote:
      "“With Miros, we are extending our belief in reimagining legacy industries. We're now creating destinations that are rooted in emotion, curated with care, and designed to leave behind memories that last a lifetime.”",
    founderName: "Abhinandan Lodha",
    founderRole: "Chairperson, The House of Abhinandan Lodha",
    founderImage: {
      src: "/assets/miros-circle/founder-abhinandan-circle.jpg",
      alt: "Abhinandan Lodha, Chairperson, The House of Abhinandan Lodha",
      width: 400,
      height: 400,
    },
  },
  benefits: {
    eyebrow: "THE BENEFITS",
    heading: "Three tiers. A deeper world of privileges.",
    description:
      "Choose the membership that fits the way you travel. Every tier opens the door to the full Miros collection.",
    tiers: [
      {
        id: "gold",
        name: "Gold",
        featuredBadge: "Most popular",
        cardVisual: cardVisuals.gold,
        rows: [
          { icon: "nights", label: "Membership fee", value: "₹1,00,000* (Limited Period) + ₹10,000* AMC a year" },
          { icon: "nights", label: "Complimentary nights", value: "7 nights a year, for 5 years" },
          { icon: "access", label: "Access", value: "24 weeks a year, at all Miros resorts" },
          { icon: "savings", label: "Savings", value: "15% off additional nights, food and beverage, spa and experiences" },
        ],
        ctaLabel: "Enquire About Gold",
      },
      {
        id: "black",
        name: "Black",
        cardVisual: cardVisuals.black,
        rows: [
          { icon: "nights", label: "Membership fee", value: "₹2,10,000* (Limited Period) + ₹10,000* AMC a year" },
          { icon: "nights", label: "Complimentary nights", value: "7 nights a year, for 5 years" },
          { icon: "access", label: "Access", value: "52 weeks a year, at all Miros resorts" },
          { icon: "savings", label: "Savings", value: "25% off additional nights, food and beverage, spa and experiences" },
          { icon: "checkin", label: "Plus", value: "Early check-in · Late check-out" },
        ],
        ctaLabel: "Enquire About Black",
      },
      {
        id: "member",
        name: "Member",
        cardVisual: cardVisuals.member,
        rows: [
          { icon: "nights", label: "Membership", value: "Begins with your first stay" },
          { icon: "access", label: "Access", value: "All Miros resorts, subject to availability" },
          { icon: "savings", label: "Savings", value: "25% off on stays" },
          { icon: "dining", label: "Dining, spa & experiences", value: "—" },
          { icon: "checkin", label: "Early check-in & late check-out", value: "—" },
        ],
        ctaLabel: "Ask About Membership",
      },
    ],
    footnote: "*Taxes extra. Limited-period fees. Benefits subject to availability. T&C apply.",
  },
  join: {
    eyebrow: "JOIN MIROS CIRCLE",
    heading: "Your membership\nawaits.",
    description:
      "Joining is simple. Your Miros Circle journey can begin with your very first stay, or you can unlock Gold or Black today at a limited-period fee.",
    ways: [
      {
        title: "Member",
        description: "Sign up at any Miros property during your stay.",
      },
      {
        title: "Gold & Black",
        description:
          "Share your details below, and our team will call you to complete your membership.",
      },
    ],
    formHeading: "Request a Callback",
    fullNamePlaceholder: "Full Name *",
    mobilePlaceholder: "Mobile Number *",
    emailPlaceholder: "Email Address *",
    tierPlaceholder: "Membership of Interest",
    tierOptions: ["Gold", "Black", "Not sure yet"],
    consentLabel: "I agree to be contacted by Miros Hotels & Resorts about Miros Circle.",
    submitLabel: "Request a Callback",
    successMessage: "Thank you! Our Miros Circle team will be in touch shortly.",
    callPrompt: "Prefer to talk now? Call us on +91 72088 15975",
    callHref: "tel:+917208815975",
  },
  howToBook: {
    eyebrow: "HOW TO BOOK",
    heading: "How can you book your Miros Circle stay?",
    steps: [
      {
        number: "01",
        title: "Reach out",
        description: "Call Miros Central Reservations on +91 72088 15975, or use the form.",
      },
      {
        number: "02",
        title: "Choose your destination",
        description: "Pick a Miros and share your preferred dates.",
      },
      {
        number: "03",
        title: "Confirm your stay",
        description: "We'll check availability and apply your tier's benefits to the booking.",
      },
      {
        number: "04",
        title: "Enjoy your stay",
        description:
          "Your member savings apply to additional nights, spa, food and beverage, and experiences.",
      },
    ],
    form: {
      eyebrow: "MIROS CIRCLE RESERVATIONS",
      heading: "Enquire about your stay",
      description:
        "Share your details and preferred dates, and we'll take care of the rest. Prefer to talk now? Call +91 72088 15975.",
      fullNamePlaceholder: "Enter Full Name *",
      mobilePlaceholder: "Enter Mobile Number *",
      projectPlaceholder: "Enter Membership / HOABL Project *",
      destinationPlaceholder: "Select Destination *",
      destinationOptions: ["Miros Old Goa", "Miros Vasco", "Miros Neral", "Miros Anjarle"],
      checkInPlaceholder: "Check-in Date",
      checkOutPlaceholder: "Check-out Date",
      guestsPlaceholder: "Number of Guests",
      guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5+ Guests"],
      codePlaceholder: "Enter Membership Number",
      submitLabel: "Send Enquiry",
      resetLabel: "Clear",
      disclaimer:
        "I agree to be contacted by Miros Hotels & Resorts about Miros Circle. Call Central Reservations on +91 72088 15975 for immediate assistance.",
      successMessage: "Thank you! Our Miros Circle team will be in touch shortly.",
    },
  },
  destinations: {
    eyebrow: "OUR DESTINATIONS",
    heading: "A collection that keeps growing.",
    description:
      "By FY30, the Miros collection will be 40 hotels and resorts strong across India, and every new destination opens to existing members.",
    openingSoon: "Opening soon: Ayodhya · North Goa · Khopoli",
    items: [
      {
        id: "miros-old-goa",
        title: "Miros Old Goa",
        description: "A quaint stay on the heritage side of Goa, full of old-world charm.",
        ctaLabel: "Explore Property",
        href: "/properties/miros-goa",
        image: {
          src: "/assets/miros-circle/dest-miros-goa.jpg",
          alt: "Miros Old Goa lush palms and courtyard pool",
          width: 1024,
          height: 768,
        },
      },
      {
        id: "miros-vasco",
        title: "Miros Vasco",
        description: "Sculpted dome villas, each opening onto its own lit pool.",
        ctaLabel: "Explore Property",
        href: "/properties/miros-goa",
        image: {
          src: "/assets/destinations/goa-assagao.jpg",
          alt: "Miros Vasco Goa villas",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "miros-neral",
        title: "Miros Neral",
        description: "A refreshing retreat amidst nature, a short drive from Mumbai.",
        ctaLabel: "Explore Property",
        href: "/properties/miros-neral",
        image: {
          src: "/assets/miros-circle/dest-miros-neral.jpg",
          alt: "Miros Neral mountain foothill villas",
          width: 1024,
          height: 682,
        },
      },
      {
        id: "miros-anjarle",
        title: "Miros Anjarle",
        description: "A slower pace of life along the Konkan coast.",
        ctaLabel: "Explore Property",
        href: "/properties/miros-anjarle",
        image: {
          src: "/assets/miros-circle/dest-miros-anjarle.jpg",
          alt: "Miros Anjarle coastal horizon along the Konkan shores",
          width: 1024,
          height: 768,
        },
      },
    ],
  },
  faq: {
    eyebrow: "GOOD TO KNOW",
    heading: "Frequently asked questions",
    items: [
      {
        id: "what-is-circle",
        question: "What is Miros Circle?",
        answer:
          "Miros Circle is the membership programme of Miros Hotels & Resorts, offering complimentary nights, privileged rates and benefits across every Miros resort.",
      },
      {
        id: "who-can-join",
        question: "Who can join?",
        answer:
          "Anyone. The Member tier begins with your first stay, while Gold and Black are available at a limited-period membership fee.",
      },
      {
        id: "become-member",
        question: "How do I become a Member?",
        answer: "Simply sign up at any Miros property during your stay.",
      },
      {
        id: "join-gold-black",
        question: "How do I join Gold or Black?",
        answer:
          "Fill in the enrolment form on this page or call +91 72088 15975, and our team will guide you through the rest.",
      },
      {
        id: "what-is-amc",
        question: "What is the AMC?",
        answer: "Gold and Black memberships carry an annual maintenance charge of ₹10,000 plus taxes.",
      },
      {
        id: "how-long-membership",
        question: "How long does my membership last?",
        answer: "Gold and Black include 7 complimentary nights a year for 5 years.",
      },
      {
        id: "weeks-of-access",
        question: 'What does "weeks of access" mean?',
        answer:
          "It's the number of weeks each year in which you can use your membership. Gold members get 24 weeks of access a year (non-peak period), while Black members can use theirs all year round.",
      },
      {
        id: "which-resorts",
        question: "Which resorts can I use my membership at?",
        answer:
          "All Miros resorts: currently Old Goa, Vasco, Neral and Anjarle, with Ayodhya, North Goa and Khopoli opening soon. Every new destination opens to existing members.",
      },
      {
        id: "how-to-book-stay",
        question: "How do I book my stay?",
        answer:
          "Call Miros Central Reservations on +91 72088 15975, or use the booking form on this page. The team will confirm availability and apply your benefits.",
      },
      {
        id: "taxes-included",
        question: "Are taxes included in the membership fee?",
        answer: "No. Membership fees and AMC are exclusive of taxes.",
      },
      {
        id: "carry-forward",
        question: "Can unused complimentary nights be carried forward?",
        answer:
          "Complimentary nights are valid within each membership year and can't be carried forward. We recommend planning your stays early, and our Central Reservations team will be happy to help you make the most of every night.",
      },
    ],
  },
  finalInvitation: {
    eyebrow: "MIROS CIRCLE",
    heading: "The more you stay, the more you get.",
    ctaLabel: "Become a Member",
    backgroundImage: {
      src: "/assets/miros-circle/dest-miros-goa.jpg",
      alt: "Miros Old Goa sanctuary at sunset",
      width: 1024,
      height: 768,
    },
  },
};
