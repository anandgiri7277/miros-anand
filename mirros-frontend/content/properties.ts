import type { PropertyDetailsPageContent } from "@/types/content";

const sharedBookingBar: PropertyDetailsPageContent["bookingBar"] = {
  fields: [
    { id: "checkIn", label: "Check-in", placeholder: "Add date" },
    { id: "checkOut", label: "Check-out", placeholder: "Add date" },
    {
      id: "guests",
      label: "Guests",
      placeholder: "2 guests",
      defaultValue: "2 guests",
      options: ["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"],
      showChevron: true,
    },
  ],
  submitLabel: "Reserve Now",
};

const neralProperty: PropertyDetailsPageContent = {
  slug: "miros-neral",
  seo: {
    title: "MIROS Neral — Matheran Foothills",
    description:
      "Just two hours from Mumbai, Miros Neral is a pet-friendly retreat spread across 120 acres at the foothills of Matheran.",
    siteName: "MIROS Hotels & Resorts",
    ogImage: "/assets/properties/hero-neral.jpg",
    keywords: [
      "MIROS Neral",
      "Matheran Foothills retreat",
      "pet friendly resort near Mumbai",
    ],
  },
  hero: {
    propertyName: "Miros Neral",
    locationLabel: "Matheran Foothills",
    primaryImage: {
      src: "/assets/properties/hero-neral.jpg",
      alt: "MIROS Neral architectural facade nestled amidst lush lawns",
      width: 4096,
      height: 2731,
    },
    overlayImage: {
      src: "/assets/properties/hero-courtyard.jpg",
      alt: "Sunlit courtyard gardens at MIROS Neral",
      width: 1376,
      height: 768,
    },
  },
  bookingBar: sharedBookingBar,
  sectionTabs: [
    { id: "overview", label: "Overview" },
    { id: "rooms", label: "Rooms" },
    { id: "experiences", label: "Experiences" },
    { id: "gallery", label: "Gallery" },
    { id: "location", label: "Location" },
    { id: "destination", label: "Neral" },
    { id: "faq", label: "FAQs" },
  ],
  intro: {
    eyebrow: "ABOUT THE PROPERTY",
    heading: "The countryside,\njust a drive away.",
    description:
      "Just two hours from Mumbai, Miros Neral is a pet-friendly retreat spread across 120 acres at the foothills of Matheran, so the whole family comes along, four-legged members included. With only five cottages and a long list of experiences, from estate cycling and horse rides to starlit dinners and bonfire nights, there's always more space, and more to do, than you expect.",
    desktopImage: {
      src: "/assets/our-story/neral-collage.jpg",
      alt: "Panoramic lawns and cottages across MIROS Neral",
      width: 4096,
      height: 2731,
    },
    mobileImage: {
      src: "/assets/our-story/neral-collage-mobile.jpg",
      alt: "Sahyadri hills surrounding MIROS Neral",
      width: 1152,
      height: 928,
    },
  },
  roomsSection: {
    eyebrow: "ACCOMMODATION",
    heading: "Find your space.",
    rooms: [
      {
        id: "garden-view-cottage",
        name: "Garden View Cottage",
        detailsSummary: "2 Guests · 323 sq. ft.",
        specifications: "323 sq. ft. · King Bed · Garden View · Private Balcony",
        price: "₹9,500",
        priceSuffix: "/ night",
        modalRateUnit: "/ night",
        ctaLabel: "Book This Cottage",
        description:
          "Wake up to garden views from your own private balcony, in a cottage with a separate living space and room to slow down.",
        image: {
          src: "/assets/properties/room-garden-cottage.jpg",
          alt: "Garden View Cottage interior overlooking lush greenery",
          width: 1152,
          height: 928,
        },
        galleryImages: [
          {
            src: "/assets/properties/room-garden-cottage.jpg",
            alt: "Garden View Cottage bedroom",
            width: 1152,
            height: 928,
          },
          {
            src: "/assets/properties/room-courtyard-studio.jpg",
            alt: "Garden View Cottage seating lounge",
            width: 1152,
            height: 928,
          },
          {
            src: "/assets/properties/room-garden-suite.jpg",
            alt: "Garden View Cottage veranda view",
            width: 1152,
            height: 928,
          },
          {
            src: "/assets/our-story/promise-04-closed.jpg",
            alt: "Garden View Cottage surrounding gardens",
            width: 1024,
            height: 1024,
          },
        ],
        amenities: [
          { icon: "ac", label: "Air Conditioning" },
          { icon: "balcony", label: "Private Balcony" },
          { icon: "living-room", label: "Living Room" },
          { icon: "workspace", label: "Workspace & Desk" },
          { icon: "wifi", label: "Complimentary Wi-Fi" },
          { icon: "pet-friendly", label: "Pet-Friendly" },
        ],
      },
    ],
  },
  offersSection: {
    eyebrow: "CURATED OFFERS",
    headingLines: ["A Little Extra,", "On Us"],
    description: "Timings: 12 PM to 4 PM · Prior booking required · Subject to availability.",
    ctaLabel: "Explore Offers",
    ctaHref: "/offers",
    cards: [
      {
        id: "a-day-at-neral",
        tag: "DAY OUT",
        title: "A Day at Neral",
        description:
          "Trade the city for a day in the countryside. Enjoy a long, leisurely lunch, time by the pool and curated experiences across 120 acres, all for ₹3,000 per person.",
        inclusionsLine: "Includes: Welcome drink · Long lunch · Pool access · Outdoor games",
        termsLine: "Timings: 12 PM to 4 PM · Prior booking required · Subject to availability · Terms apply.",
        ctaLabel: "View Offer",
        href: "/offers",
        image: {
          src: "/assets/offers/offer-long-weekend.jpg",
          alt: "A Day at Neral curated experience",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "early-bird-neral",
        tag: "EARLY BIRD",
        title: "Early Bird Escape",
        description: "Plan ahead and enjoy 20% savings when you book at least 21 days prior to arrival.",
        ctaLabel: "View Offer",
        href: "/offers",
        image: {
          src: "/assets/destinations/goa-assagao.jpg",
          alt: "Early Bird Escape at MIROS",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "family-neral",
        tag: "FAMILY",
        title: "Family Courtyard Retreat",
        description: "Complimentary stays and meals for children under 12 with guided nature trails.",
        ctaLabel: "View Offer",
        href: "/offers",
        image: {
          src: "/assets/destinations/mumbai-bandra.jpg",
          alt: "Family Courtyard Retreat at MIROS",
          width: 1376,
          height: 768,
        },
      },
    ],
  },
  experiencesSection: {
    eyebrow: "IN YOUR OWN RHYTHM",
    heading: "The countryside, your way.",
    mobileEyebrow: "IN YOUR OWN RHYTHM",
    mobileHeading: "The countryside, your way.",
    cards: [
      {
        id: "celestial-evenings",
        eyebrow: "STARGAZING",
        title: "Celestial Evenings",
        description: "Stargazing by the bonfire, with stories of the night sky.",
        image: {
          src: "/assets/properties/exp-celestial-evenings.jpg",
          alt: "Celestial evenings and stargazing at MIROS Neral",
          width: 1024,
          height: 1024,
        },
      },
      {
        id: "wishing-tree",
        eyebrow: "REFLECT",
        title: "The Wishing Tree",
        description: "Plant a wish for new beginnings.",
        image: {
          src: "/assets/properties/exp-morning-ritual.jpg",
          alt: "Quiet reflection beneath The Wishing Tree",
          width: 1152,
          height: 928,
        },
      },
      {
        id: "starlit-dining",
        eyebrow: "INDULGE",
        title: "Starlit Dining",
        description: "Dinner, with the stars for company.",
        image: {
          src: "/assets/properties/exp-sahyadri-trails.jpg",
          alt: "Outdoor starlit dining experience",
          width: 1152,
          height: 928,
        },
      },
      {
        id: "countryside-picnic",
        eyebrow: "GATHER",
        title: "Countryside Lawn Picnic",
        description: "A gourmet spread on wide green lawns.",
        image: {
          src: "/assets/properties/exp-campfire-gatherings.jpg",
          alt: "Countryside lawn picnic gathering at MIROS Neral",
          width: 1584,
          height: 672,
        },
      },
    ],
    moreExperiencesHeading: "More experiences",
    moreExperiences: [
      { title: "Estate Cycling", description: "Vintage-style bikes, scenic trails, your own pace." },
      { title: "Memory Lantern", description: "Light a lantern for the moments that matter." },
      { title: "Yoga Sessions", description: "Ease into the morning, surrounded by green." },
      { title: "Barbeque Evenings", description: "Freshly grilled, under an open sky." },
      { title: "Bonfire Nights", description: "Gather close as the day winds down." },
    ],
    experiencesNote: "Select experiences are chargeable and need advance booking.",
  },
  gallerySection: {
    eyebrow: "A CLOSER LOOK",
    heading: "See Miros Neral for yourself.",
    ctaLabel: "View Gallery",
    images: {
      main: {
        src: "/assets/our-story/promise-04-closed.jpg",
        alt: "Pool and garden courtyard at MIROS",
        width: 1024,
        height: 1024,
      },
      topLeft: {
        src: "/assets/properties/gallery-room-detail.jpg",
        alt: "Sunlit cottage interior detail",
        width: 1024,
        height: 1024,
      },
      topRight: {
        src: "/assets/our-story/promise-02-closed.jpg",
        alt: "Morning breakfast ritual at the table",
        width: 1024,
        height: 1024,
      },
      bottomWide: {
        src: "/assets/our-story/promise-03-closed.jpg",
        alt: "Evening veranda illuminated at dusk",
        width: 1584,
        height: 672,
      },
    },
  },
  locationSection: {
    eyebrow: "GETTING HERE",
    heading: "How to reach",
    mapImage: {
      src: "/assets/properties/location-map-base.jpg",
      alt: "Illustrative neighbourhood map around MIROS Neral",
      width: 1200,
      height: 896,
    },
    markerLabel: "Miros Neral",
    cityLabel: "MATHERAN FOOTHILLS",
    parkLabel: "120-Acre Retreat",
    roadLabels: ["Mumbai–Pune Expy", "NH-48"],
    scaleLabel: "500 m",
    rows: [
      {
        category: "Airport",
        details: [
          "Chhatrapati Shivaji Maharaj International Airport, Mumbai: Approx. 80 km (2 hrs)",
          "Navi Mumbai International Airport: Approx. 55 km (1 hr 30 mins)",
        ],
      },
      {
        category: "Rail",
        details: [
          "Neral Railway Station: Approx. 5 km (15 mins)",
          "Karjat Railway Station: Approx. 17 km (40 mins)",
        ],
      },
      {
        category: "Road",
        details: [
          "Mumbai: Approx. 80 km (2 hrs)",
          "Navi Mumbai: Approx. 55 km (1 hr 30 mins)",
          "Pune: Approx. 120 km (2.5–3 hrs)",
          "Easily reached via the Mumbai–Pune Expressway and NH-48, then well-connected state roads to Neral.",
        ],
      },
    ],
  },
  destinationStory: {
    eyebrow: "THE DESTINATION",
    heading: "Neral",
    description:
      "At the foot of the Sahyadri ranges, Neral is the gateway to Matheran, India's only automobile-free hill station. Rolling hills, rivers and monsoon waterfalls surround it, along with trekking trails to forts like Peb. It's a true countryside escape, and still close enough to Mumbai and Pune for an easy getaway.",
    connectedLabel: "WELL CONNECTED TO",
    connectedPlaces: "Mumbai · Navi Mumbai · Pune · Karjat · Matheran",
    image: {
      src: "/assets/properties/destination-neral-blob.png",
      alt: "Sahyadri green hills and misty mornings in Neral",
      width: 1398,
      height: 1844,
    },
  },
  faqSection: {
    eyebrow: "GOOD TO KNOW",
    heading: "Frequently asked questions",
    items: [
      {
        id: "check-in-out",
        question: "What are the check-in and check-out times?",
        answer:
          "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive.",
      },
      {
        id: "breakfast",
        question: "Is breakfast included with my stay?",
        answer: "Yes, a complimentary buffet breakfast is included with every stay.",
      },
      {
        id: "day-visit",
        question: "Can I visit for the day without staying overnight?",
        answer:
          "Yes. With A Day at Neral curated package, you can enjoy a long lunch, time by the pool and curated experiences for ₹3,000 per person. Prior booking is required.",
      },
      {
        id: "food-served",
        question: "What kind of food is served?",
        answer:
          "Miros Neral serves pure vegetarian, multi-cuisine dining, with starlit dining, lawn picnics and barbeque evenings available on request. Please share any dietary needs before you arrive.",
      },
      {
        id: "alcohol",
        question: "Do you serve alcohol?",
        answer:
          "We don't serve alcohol at Miros Neral. Here, the evenings are all about bonfires, starry skies and good company.",
      },
      {
        id: "pet-friendly",
        question: "Is the property pet-friendly?",
        answer:
          "Yes. Pets are welcome in designated pet-friendly cottages and areas. Please keep them leashed in common areas and away from the pool.",
      },
      {
        id: "matheran-distance",
        question: "How far is Matheran from the property?",
        answer:
          "Matheran is about 15 km away, making it an easy day trip. Peb Fort, Charlotte Lake and Bhivpuri Waterfalls are also close by.",
      },
      {
        id: "families",
        question: "Is the property suitable for families with children?",
        answer:
          "Yes. There's a pool, a sports court for cricket, badminton, basketball and football, horse riding and a rabbit farm. Children must be supervised by an adult in the pool and recreation areas.",
      },
      {
        id: "wellness",
        question: "What wellness facilities are available?",
        answer:
          "The property has a spa and wellness centre, a fully equipped fitness centre, and morning yoga sessions. Treatments need to be booked in advance.",
      },
      {
        id: "events",
        question: "Can I host an event or celebration here?",
        answer:
          "Absolutely. With 120 acres of open lawns, starlit dining and lantern-lit evenings, Neral is made for celebrations. Get in touch with our team, and we'll share the options and take care of the arrangements.",
      },
      {
        id: "wifi",
        question: "Is Wi-Fi available?",
        answer: "Yes. Complimentary high-speed Wi-Fi is available throughout your stay.",
      },
      {
        id: "wheelchair",
        question: "Is the property wheelchair accessible?",
        answer:
          "We offer limited wheelchair accessibility. Please contact us before booking, and we'll do our best to make your stay comfortable.",
      },
      {
        id: "best-time",
        question: "What's the best time to visit?",
        answer:
          "Neral is lovely all year round. The monsoon brings waterfalls and green hills, while the winter months are ideal for bonfires and clear, starry skies.",
      },
      {
        id: "id-checkin",
        question: "What do I need at check-in?",
        answer: "A valid government-issued photo ID for every guest.",
      },
      {
        id: "visitors",
        question: "Can visitors come to the property?",
        answer:
          "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM.",
      },
      {
        id: "cancellation",
        question: "What is your cancellation policy?",
        answer:
          "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows.",
      },
    ],
  },
  ctaBanner: {
    eyebrow: "MAKE IT YOURS",
    heading: "Your stay starts here.",
    description: "Green by day, starlit by night.",
    ctaLabel: "Book Your Stay",
    ctaHref: "#property-booking",
    backgroundImage: {
      src: "/assets/properties/cta-invitation.jpg",
      alt: "MIROS courtyard gardens at twilight",
      width: 1584,
      height: 672,
    },
  },
};

const goaProperty: PropertyDetailsPageContent = {
  ...neralProperty,
  slug: "miros-goa",
  seo: {
    title: "MIROS Goa — Old Goa",
    description:
      "Just 1 km from the UNESCO-listed Basilica of Bom Jesus, Miros Goa is a pet-friendly boutique hideaway in Old Goa's historic Bainguinim neighbourhood.",
    siteName: "MIROS Hotels & Resorts",
    ogImage: "/assets/destinations/goa-assagao.jpg",
    keywords: ["MIROS Goa", "Old Goa boutique resort", "Bainguinim hotel"],
  },
  hero: {
    ...neralProperty.hero,
    propertyName: "Miros Goa",
    locationLabel: "Old Goa",
    primaryImage: {
      src: "/assets/destinations/goa-assagao.jpg",
      alt: "Miros Goa Old Goa courtyard palms and villas",
      width: 1376,
      height: 768,
    },
  },
  sectionTabs: neralProperty.sectionTabs.map((t) =>
    t.id === "destination" ? { ...t, label: "Old Goa" } : t
  ),
  intro: {
    ...neralProperty.intro,
    heading: "Goa, beyond\nthe coast",
    description:
      "Just 1 km from the UNESCO-listed Basilica of Bom Jesus, Miros Goa is a pet-friendly boutique hideaway in Old Goa's historic Bainguinim neighbourhood, so the whole family comes along, four-legged members included. Centuries-old churches, cobbled lanes and green surroundings set the pace here: slow, personal and refreshingly different from the Goa most travellers know.",
  },
  roomsSection: {
    eyebrow: "ACCOMMODATION",
    heading: "Find your space.",
    rooms: [
      {
        id: "signature-room",
        name: "Signature Room",
        detailsSummary: "2 Guests · 300 sq. ft.",
        specifications: "300 sq. ft. · King Bed · Garden View",
        price: "₹17,000",
        priceSuffix: "/ night",
        modalRateUnit: "/ night",
        ctaLabel: "Book This Room",
        description:
          "Wake up to peaceful views of landscaped gardens in a room made for slow, easy days in the heart of Old Goa.",
        image: {
          src: "/assets/properties/room-garden-cottage.jpg",
          alt: "Signature Room interior at Miros Goa",
          width: 1152,
          height: 928,
        },
        galleryImages: neralProperty.roomsSection.rooms[0].galleryImages,
        amenities: [
          { icon: "ac", label: "Air Conditioning" },
          { icon: "tv", label: "Smart TV" },
          { icon: "minibar", label: "Minibar" },
          { icon: "coffee", label: "Tea & Coffee Maker" },
          { icon: "wardrobe", label: "Wardrobe" },
          { icon: "bath", label: "Private Bathroom with Shower" },
          { icon: "wifi", label: "Complimentary Wi-Fi" },
          { icon: "pet-friendly", label: "Pet-Friendly" },
        ],
      },
      {
        id: "private-deck-room",
        name: "Private Deck Room",
        detailsSummary: "2 Guests · 300 sq. ft.",
        specifications: "300 sq. ft. · King Bed · Pool View · Private Deck",
        price: "₹18,000",
        priceSuffix: "/ night",
        modalRateUnit: "/ night",
        ctaLabel: "Book This Room",
        description:
          "Step out onto your own private deck, with views over the pool. It's the perfect spot for morning chai or a quiet evening outdoors.",
        image: {
          src: "/assets/properties/room-courtyard-studio.jpg",
          alt: "Private Deck Room at Miros Goa",
          width: 1152,
          height: 928,
        },
        galleryImages: neralProperty.roomsSection.rooms[0].galleryImages,
        amenities: [
          { icon: "ac", label: "Air Conditioning" },
          { icon: "living-room", label: "Seating Area" },
          { icon: "tv", label: "Smart TV" },
          { icon: "minibar", label: "Minibar" },
          { icon: "coffee", label: "Tea & Coffee Maker" },
          { icon: "wardrobe", label: "Wardrobe" },
          { icon: "bath", label: "Private Bathroom with Shower" },
          { icon: "wifi", label: "Complimentary Wi-Fi" },
          { icon: "pet-friendly", label: "Pet-Friendly" },
        ],
      },
      {
        id: "the-miros-suite",
        name: "The Miros Suite",
        detailsSummary: "750 sq. ft. · King Bed",
        specifications: "750 sq. ft. · King Bed · Garden & Resort Views",
        price: "₹25,000",
        priceSuffix: "/ night",
        modalRateUnit: "/ night",
        ctaLabel: "Book This Suite",
        description:
          "Room to spread out, celebrate or simply stay longer. The suite has a separate living room, a private dining area and views across the gardens and resort.",
        image: {
          src: "/assets/properties/room-garden-suite.jpg",
          alt: "The Miros Suite at Miros Goa",
          width: 1152,
          height: 928,
        },
        galleryImages: neralProperty.roomsSection.rooms[0].galleryImages,
        amenities: [
          { icon: "living-room", label: "Separate Bedroom & Living Room" },
          { icon: "dining", label: "Private Dining Area" },
          { icon: "bath", label: "Two Bathrooms" },
          { icon: "bath", label: "Bathtub" },
          { icon: "wardrobe", label: "Walk-in Wardrobe" },
          { icon: "tv", label: "Smart TV" },
          { icon: "minibar", label: "Minibar" },
          { icon: "coffee", label: "Tea & Coffee Maker" },
          { icon: "wifi", label: "Complimentary Wi-Fi" },
        ],
      },
    ],
  },
  offersSection: {
    ...neralProperty.offersSection,
    description: "Subject to availability · Terms apply.",
    cards: [
      {
        id: "stay-3-pay-2",
        tag: "STAYS",
        title: "Stay 3, Pay 2",
        description:
          "Stay three nights and pay for just two. More time for heritage walks, slow breakfasts and poolside afternoons.",
        termsLine: "Subject to availability · Terms apply.",
        ctaLabel: "View Offer",
        href: "/offers",
        image: {
          src: "/assets/offers/offer-long-weekend.jpg",
          alt: "Stay 3, Pay 2 offer at Miros Goa",
          width: 1376,
          height: 768,
        },
      },
      ...neralProperty.offersSection.cards.slice(1),
    ],
  },
  experiencesSection: {
    ...neralProperty.experiencesSection,
    heading: "Old Goa, your way.",
    mobileHeading: "Old Goa, your way.",
    cards: [
      {
        id: "heritage-walks",
        eyebrow: "EXPLORE",
        title: "Heritage Walks",
        description: "Centuries of stories, explored at an unhurried pace.",
        image: neralProperty.experiencesSection.cards[0].image,
      },
      {
        id: "poolside-breakfast",
        eyebrow: "INDULGE",
        title: "Poolside Breakfast",
        description: "Mornings, served by the water.",
        image: neralProperty.experiencesSection.cards[1].image,
      },
      {
        id: "bonfire-nights",
        eyebrow: "GATHER",
        title: "Bonfire Nights",
        description: "Gather close as the day winds down.",
        image: neralProperty.experiencesSection.cards[3].image,
      },
      {
        id: "spa-wellness",
        eyebrow: "UNWIND",
        title: "Spa & Wellness",
        description: "Spa, jacuzzi and steam, for a complete reset.",
        image: neralProperty.experiencesSection.cards[2].image,
      },
    ],
    moreExperiencesHeading: "More experiences",
    moreExperiences: [
      { title: "Barbeque Evenings", description: "Freshly grilled, under an open sky." },
      { title: "Yoga Sessions", description: "Ease into the morning, surrounded by green." },
    ],
    experiencesNote: "Select experiences are chargeable and need advance booking.",
  },
  gallerySection: {
    ...neralProperty.gallerySection,
    heading: "See Miros Goa for yourself.",
  },
  locationSection: {
    ...neralProperty.locationSection,
    markerLabel: "Miros Goa",
    cityLabel: "OLD GOA",
    parkLabel: "Bainguinim",
    roadLabels: ["NH-66", "Old Goa Rd"],
    rows: [
      {
        category: "Airport",
        details: [
          "Goa International Airport (Dabolim): Approx. 36 km (45–60 mins)",
          "Manohar International Airport (Mopa): Approx. 42 km (45–50 mins)",
        ],
      },
      {
        category: "Rail",
        details: [
          "Karmali Railway Station: Approx. 2 km (5 mins)",
          "Thivim Railway Station: Approx. 32 km (43 mins)",
          "Madgaon Railway Station: Approx. 43 km (1 hr)",
        ],
      },
      {
        category: "Road",
        details: [
          "Panaji: Approx. 12 km (25 mins)",
          "Well connected via NH-66 and Goa's state highways, by private taxi, self-drive car or state transport bus.",
        ],
      },
    ],
  },
  destinationStory: {
    ...neralProperty.destinationStory,
    heading: "Old Goa",
    description:
      "Once the capital of Portuguese India, Old Goa is the cultural heart of the state. UNESCO-listed churches, Portuguese-era architecture and quiet, tree-lined lanes make it a place for slow exploration, from heritage walks and sacred landmarks to museums and riverside views.",
    connectedPlaces: "Panaji · Fontainhas · Dona Paula · Miramar · Dabolim · Mopa",
  },
  faqSection: {
    ...neralProperty.faqSection,
    items: [
      {
        id: "check-in-out",
        question: "What are the check-in and check-out times?",
        answer:
          "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive.",
      },
      {
        id: "breakfast",
        question: "Is breakfast included with my stay?",
        answer:
          "Yes, breakfast is included with every stay. You can also ask for it to be served by the pool.",
      },
      {
        id: "food-served",
        question: "What kind of food is served?",
        answer:
          "Miros Goa serves pure vegetarian, multi-cuisine dining, with outdoor dining and private dining setups available on request. Please share any dietary needs before you arrive.",
      },
      {
        id: "alcohol",
        question: "Do you serve alcohol?",
        answer:
          "Yes, we serve a curated selection of alcoholic beverages. Our team will be happy to share what's available.",
      },
      {
        id: "pet-friendly",
        question: "Is the property pet-friendly?",
        answer:
          "Yes. Pets are welcome in designated pet-friendly rooms and areas. Please keep them leashed in common areas and away from the pool.",
      },
      {
        id: "airport-transfers",
        question: "Do you offer airport transfers?",
        answer:
          "Yes. Transfers from Dabolim and Mopa airports are available at an additional charge. Please arrange them with us in advance.",
      },
      {
        id: "bom-jesus",
        question: "How far is the property from the Basilica of Bom Jesus?",
        answer:
          "Just 1 km, only a few minutes away. Se Cathedral, the Church of St. Francis of Assisi and the St. Augustine Ruins are all close by.",
      },
      {
        id: "beaches",
        question: "How far are the beaches?",
        answer:
          "Miramar Beach is about 15 km away and Dona Paula about 17 km. The beaches of North and South Goa are easy to reach for a day out.",
      },
      {
        id: "families",
        question: "Is the property suitable for families with children?",
        answer:
          "Yes. There are gardens, a pool, and tennis, basketball and cricket areas to enjoy. Children must be supervised by an adult in the pool and recreation areas.",
      },
      {
        id: "wellness",
        question: "What wellness facilities are available?",
        answer:
          "The property has a spa, a jacuzzi and a steam room. Treatments need to be booked in advance, and the front desk can share the menu and timings.",
      },
      {
        id: "events",
        question: "Can I host an event or celebration here?",
        answer:
          "Absolutely. From intimate dinners to small celebrations, we'd love to help you plan something special. Get in touch with our team, and we'll share the options and take care of the arrangements.",
      },
      {
        id: "wifi",
        question: "Is Wi-Fi available?",
        answer: "Yes. Complimentary Wi-Fi is available throughout your stay.",
      },
      {
        id: "id-checkin",
        question: "What do I need at check-in?",
        answer: "A valid government-issued photo ID for every guest.",
      },
      {
        id: "visitors",
        question: "Can visitors come to the property?",
        answer:
          "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM.",
      },
      {
        id: "cancellation",
        question: "What is your cancellation policy?",
        answer:
          "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows.",
      },
    ],
  },
  ctaBanner: {
    ...neralProperty.ctaBanner,
    description: "Heritage by day, bonfires by night.",
  },
};

const anjarleProperty: PropertyDetailsPageContent = {
  ...neralProperty,
  slug: "miros-anjarle",
  seo: {
    title: "MIROS Anjarle — Dapoli, Konkan Coast",
    description:
      "Just 2 km from Anjarle Beach, Miros Anjarle is a pet-friendly retreat set among coconut groves on the Konkan coast.",
    siteName: "MIROS Hotels & Resorts",
    ogImage: "/assets/our-story/island-anjarle.jpg",
    keywords: ["MIROS Anjarle", "Dapoli resort", "Konkan coast boutique hotel"],
  },
  hero: {
    ...neralProperty.hero,
    propertyName: "Miros Anjarle",
    locationLabel: "Dapoli, Konkan Coast",
    primaryImage: {
      src: "/assets/our-story/island-anjarle.jpg",
      alt: "Miros Anjarle Konkan coast retreat",
      width: 1376,
      height: 768,
    },
  },
  sectionTabs: neralProperty.sectionTabs.map((t) =>
    t.id === "destination" ? { ...t, label: "Anjarle" } : t
  ),
  intro: {
    ...neralProperty.intro,
    heading: "The quieter side\nof the coast.",
    description:
      "Just 2 km from Anjarle Beach, Miros Anjarle is a pet-friendly retreat set among coconut groves on the Konkan coast, so the whole family comes along, four-legged members included. Village lanes, a pristine beach and golden sunsets set the pace here: slow, easy and far from the crowded coastline most travellers know.",
  },
  roomsSection: {
    eyebrow: "ACCOMMODATION",
    heading: "Find your space.",
    rooms: [
      {
        id: "executive-pool-view-room",
        name: "Executive Pool View Room",
        detailsSummary: "2 Guests · 302 sq. ft.",
        specifications: "302 sq. ft. · King Bed · Pool View",
        price: "₹11,000",
        priceSuffix: "/ night",
        modalRateUnit: "/ night",
        ctaLabel: "Book This Room",
        description:
          "Wake up to views of the pool in a spacious room with wide windows, plenty of natural light and a separate living area.",
        image: {
          src: "/assets/properties/room-courtyard-studio.jpg",
          alt: "Executive Pool View Room at Miros Anjarle",
          width: 1152,
          height: 928,
        },
        galleryImages: neralProperty.roomsSection.rooms[0].galleryImages,
        amenities: [
          { icon: "ac", label: "Air Conditioning" },
          { icon: "living-room", label: "Living Room" },
          { icon: "workspace", label: "Workspace & Desk" },
          { icon: "wifi", label: "Complimentary Wi-Fi" },
          { icon: "pet-friendly", label: "Pet-Friendly" },
        ],
      },
    ],
  },
  experiencesSection: {
    ...neralProperty.experiencesSection,
    heading: "The Konkan, your way.",
    mobileHeading: "The Konkan, your way.",
    cards: [
      {
        id: "cycling-konkan",
        eyebrow: "EXPLORE",
        title: "Cycling Through Konkan",
        description: "Coconut groves, coastal roads and village trails, at your own pace.",
        image: neralProperty.experiencesSection.cards[0].image,
      },
      {
        id: "candle-lit-dining",
        eyebrow: "INDULGE",
        title: "Candle-Lit Dining",
        description: "A warm, vegetarian dinner under the stars.",
        image: neralProperty.experiencesSection.cards[2].image,
      },
      {
        id: "yoga-sessions",
        eyebrow: "UNWIND",
        title: "Yoga Sessions",
        description: "Mornings that begin with calm.",
        image: neralProperty.experiencesSection.cards[1].image,
      },
      {
        id: "hammock-corner",
        eyebrow: "RELAX",
        title: "The Hammock Corner",
        description: "Do nothing, beautifully.",
        image: neralProperty.experiencesSection.cards[3].image,
      },
    ],
    moreExperiencesHeading: "More to enjoy",
    moreExperiences: [
      { title: "Open-Air Jacuzzi", description: "Unwind under an open sky." },
      { title: "Spa", description: "Time to switch off completely." },
    ],
    experiencesNote: "Select experiences are chargeable and need advance booking.",
  },
  gallerySection: {
    ...neralProperty.gallerySection,
    heading: "See Miros Anjarle for yourself.",
  },
  locationSection: {
    ...neralProperty.locationSection,
    markerLabel: "Miros Anjarle",
    cityLabel: "DAPOLI · KONKAN COAST",
    parkLabel: "Coconut Groves",
    roadLabels: ["NH-66", "Anjarle Rd"],
    rows: [
      {
        category: "Airport",
        details: [
          "Chhatrapati Shivaji Maharaj International Airport, Mumbai: Approx. 237 km (5–6 hrs)",
          "Pune International Airport: Approx. 210 km (4.5–5 hrs)",
        ],
      },
      {
        category: "Rail",
        details: [
          "Khed Railway Station: Approx. 62 km (2 hrs)",
          "Mangaon Railway Station: Approx. 88 km (2 hrs 30 mins)",
        ],
      },
      {
        category: "Road",
        details: [
          "Mumbai: Approx. 230 km (5–6 hrs)",
          "Pune: Approx. 190 km (4.5–5 hrs)",
          "Dapoli: Approx. 30 km (45 mins)",
          "Via NH-66 (Mumbai–Goa Highway), then scenic state roads through the Konkan countryside.",
        ],
      },
    ],
  },
  destinationStory: {
    ...neralProperty.destinationStory,
    heading: "Anjarle",
    description:
      "An offbeat village on the Konkan coast, Anjarle is known for its clean, quiet beach, coconut groves and the hilltop Kadyavarcha Ganpati Temple overlooking the Arabian Sea. Nearby are the sea fort of Suvarnadurg, the busy fish auctions of Harnai and the red-hued shore of Ladghar. It's the Konkan as it was meant to be: unhurried and uncrowded.",
    connectedPlaces: "Mumbai · Pune · Dapoli · Harnai · Murud",
  },
  faqSection: {
    ...neralProperty.faqSection,
    items: [
      {
        id: "check-in-out",
        question: "What are the check-in and check-out times?",
        answer:
          "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive.",
      },
      {
        id: "breakfast",
        question: "Is breakfast included with my stay?",
        answer: "Yes, a complimentary buffet breakfast is included with every stay.",
      },
      {
        id: "food-served",
        question: "What kind of food is served?",
        answer:
          "Miros Anjarle serves pure vegetarian food at its multi-cuisine restaurant and open-air café, with candle-lit dining available on request. Please share any dietary needs before you arrive.",
      },
      {
        id: "alcohol",
        question: "Do you serve alcohol?",
        answer:
          "We don't serve alcohol at Miros Anjarle. Here, the evenings are all about bonfires, starry skies and good company.",
      },
      {
        id: "beach-distance",
        question: "How far is the beach?",
        answer:
          "Anjarle Beach is about 2 km away, just a few minutes' drive. Murud and Ladghar beaches are also close by.",
      },
      {
        id: "pet-friendly",
        question: "Is the property pet-friendly?",
        answer:
          "Yes. Pets up to 15 kg are welcome for INR 3,000 + taxes per pet per night, with a pet bed, bowls and welcome treats ready on arrival. Pets need to be fully vaccinated, kept on a leash in shared spaces, and aren't allowed in the dining area, pool, spa or fitness centre.",
      },
      {
        id: "breed-restrictions",
        question: "Are there any breed restrictions for pets?",
        answer:
          "We're unable to host Pit Bulls, Rottweilers, German Shepherds, Dobermans and Chow Chows.",
      },
      {
        id: "families",
        question: "Is the property suitable for families with children?",
        answer:
          "Yes. There's a pool, a multipurpose court for cricket, badminton, basketball and football, indoor board games and a hammock corner. Children must be supervised by an adult in the pool and recreation areas.",
      },
      {
        id: "wellness",
        question: "What wellness facilities are available?",
        answer:
          "The property has a spa, a fitness centre, an open-air jacuzzi and guided yoga sessions. Treatments need to be booked in advance.",
      },
      {
        id: "nearby",
        question: "What is there to see nearby?",
        answer:
          "Kadyavarcha Ganpati Temple, Suvarnadurg Fort, Harnai Fishing Harbour and the beaches of Anjarle, Murud and Ladghar are all within easy reach.",
      },
      {
        id: "events",
        question: "Can I host an event or celebration here?",
        answer: "Get in touch with our team, and we'll share the options and take care of the arrangements.",
      },
      {
        id: "wifi",
        question: "Is Wi-Fi available?",
        answer: "Yes. Complimentary Wi-Fi is available throughout your stay.",
      },
      {
        id: "id-checkin",
        question: "What do I need at check-in?",
        answer: "A valid government-issued photo ID for every guest.",
      },
      {
        id: "visitors",
        question: "Can visitors come to the property?",
        answer:
          "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM.",
      },
      {
        id: "cancellation",
        question: "What is your cancellation policy?",
        answer:
          "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows.",
      },
    ],
  },
  ctaBanner: {
    ...neralProperty.ctaBanner,
    description: "Coconut groves by day, golden sunsets by night.",
  },
};

export const propertiesContent: PropertyDetailsPageContent[] = [
  neralProperty,
  goaProperty,
  anjarleProperty,
  { ...goaProperty, slug: "goa-assagao" },
];
