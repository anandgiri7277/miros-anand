export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavSubLink {
  label: string;
  href: string;
  description?: string;
  column?: "a" | "b";
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  dropdownTitle?: string;
  dropdownItems?: NavSubLink[];
}

export interface HeaderContent {
  logo: MediaAsset;
  navItems: NavItem[];
  cta: {
    label: string;
    href: string;
    show?: boolean;
  };
}

export interface FooterLinkItem {
  label: string;
  href: string;
  icon?: "instagram" | "facebook" | "linkedin" | "twitter" | "youtube";
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLinkItem[];
}

export interface FooterContent {
  logo: MediaAsset;
  tagline?: string;
  columns: FooterColumn[];
  copyright: string;
  poweredBy: string;
}

export interface CookiePopupContent {
  title: string;
  description: string;
  denyLabel: string;
  acceptLabel: string;
  closeAriaLabel: string;
}

export interface SeoContent {
  title: string;
  description: string;
  siteName: string;
  ogImage: string;
  keywords: string[];
  canonicalUrl?: string;
  pageSchema?: Record<string, unknown> | unknown[] | null;
}

export interface SiteContent {
  header: HeaderContent;
  footer: FooterContent;
  cookiePopup: CookiePopupContent;
  seo: SeoContent;
}

export interface BookingFieldConfig {
  id: "destination" | "property" | "checkIn" | "checkOut" | "guests";
  label: string;
  placeholder: string;
  defaultValue?: string;
  options?: string[];
  showChevron?: boolean;
}

export interface HeroContent {
  headingTag?: HeadingTag;
  titleLines: string[];
  isPlaceholderTitle?: boolean;
  backgroundImage: MediaAsset;
  overlayImage: MediaAsset;
  bookingSearch: {
    fields: BookingFieldConfig[];
    propertiesByDestination?: Record<string, string[]>;
    propertySlugMap?: Record<string, string>;
    submitLabel: string;
    showCta?: boolean;
  };
}

export interface PropertyCardItem {
  id: string;
  city: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: MediaAsset;
}

export interface DestinationsSectionContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  tabs: string[];
  properties: PropertyCardItem[];
}

export interface StayPillarItem {
  id: string;
  title: string;
  description: string;
  image: MediaAsset;
}

export interface StayPillarsContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  lead: string;
  circleVector: MediaAsset;
  pillars: StayPillarItem[];
}

export interface ServiceCardItem {
  id: string;
  numeral: string;
  title: string;
  image: MediaAsset;
}

export interface ServicesContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  cards: ServiceCardItem[];
}

export interface ExperienceCardItem {
  id: "explore" | "indulge" | "unwind" | "connect";
  tag: string;
  titleLines: string[];
  description?: string;
  href: string;
  image: MediaAsset;
}

export interface ExperiencesContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  cards: ExperienceCardItem[];
}

export interface ReelCardItem {
  id: string;
  title: string;
  viewsLabel: string;
  image: MediaAsset;
  href: string;
}

export interface ReelsContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  cards: ReelCardItem[];
}

export interface OfferCardItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  inclusionsLine?: string;
  termsLine?: string;
  image: MediaAsset;
}

export interface OffersContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  description: string;
  cards: OfferCardItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
}

export interface TestimonialsContent {
  items: TestimonialItem[];
}

export interface PressItem {
  id: string;
  excerpt: string;
  publication: string;
  logoStyle: "bw" | "business-standard" | "financial-express" | "forbes" | "hotelier-india";
  image: MediaAsset;
  href: string;
}

export interface PressTickerContent {
  items: PressItem[];
}

export interface CtaBannerContent {
  eyebrow?: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  backgroundImage: MediaAsset;
}

export interface HomePageContent {
  seo: SeoContent;
  hero: HeroContent;
  destinations: DestinationsSectionContent;
  stayPillars: StayPillarsContent;
  services: ServicesContent;
  experiences: ExperiencesContent;
  reels: ReelsContent;
  offers: OffersContent;
  testimonials: TestimonialsContent;
  pressTicker: PressTickerContent;
  ctaBanner: CtaBannerContent;
}

export interface OurStoryHeroContent {
  headingTag?: HeadingTag;
  title: string;
  backgroundImage: MediaAsset;
  overlayImage: MediaAsset;
}

export interface OriginStoryContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headline: string;
  statement: string;
  body: string;
  image: MediaAsset;
}

export interface PromiseAccordionItem {
  id: string;
  numeral: string;
  title: string;
  openImage: MediaAsset;
  closedImage: MediaAsset;
}

export interface PromiseSectionContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  mobileHeading: string;
  subtitle?: string;
  closingLine?: string;
  items: PromiseAccordionItem[];
}

export interface FounderItem {
  id: string;
  name: string;
  bio: string;
  quote: string;
  portrait: MediaAsset;
  layout: "text-left" | "text-right";
}

export interface FoundersSectionContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  founders: FounderItem[];
}

export interface IslandsSectionContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  cards: PropertyCardItem[];
}

export interface PropertyIntroContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  mobileHeading: string;
  description: string;
  collageDesktop: MediaAsset;
  collageMobile: MediaAsset;
}

export interface OurStoryBeginningContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  headingLines: string[];
  description: string;
}

export interface OurStoryPageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: OurStoryHeroContent;
  beginning?: OurStoryBeginningContent;
  originStory: OriginStoryContent;
  promise: PromiseSectionContent;
  founders: FoundersSectionContent;
  islands: IslandsSectionContent;
  propertyIntro: PropertyIntroContent;
  ctaBanner: CtaBannerContent;
}

export interface ContactUsHeroContent {
  headingTag?: HeadingTag;
  title: string;
  backgroundImage: MediaAsset;
  overlayImage: MediaAsset;
}

export interface ContactFormFieldConfig {
  id: "name" | "email" | "subject" | "phone" | "message";
  type: "text" | "email" | "tel" | "textarea";
  label: string;
  placeholder: string;
  required?: boolean;
}

export interface ContactFormContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  fields: ContactFormFieldConfig[];
  submitLabel: string;
  resetLabel: string;
  successTitle: string;
  successMessage: string;
}

export interface ContactChannelItem {
  id: string;
  type: "phone" | "email";
  title: string;
  value: string;
  href: string;
}

export interface ContactTabPanel {
  id: "reservations" | "partner" | "press";
  label: string;
  channels: ContactChannelItem[];
}

export interface ContactSidebarContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  office: {
    title: string;
    addressLines: string[];
  };
  tabs: ContactTabPanel[];
}

export interface ContactUsPageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: ContactUsHeroContent;
  form: ContactFormContent;
  sidebar: ContactSidebarContent;
}

export type LegalPageSlug =
  "privacy-policy" | "terms-and-conditions" | "cancellation-policy" | "cookie-policy";

export interface LegalPageContent {
  slug: LegalPageSlug;
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  headingTag?: HeadingTag;
  title: string;
  paragraphs: string[];
  desktopCopyMaxWidth?: "narrow" | "wide";
}

export type PressMediaCategory = "Press Release" | "Print" | "Digital";

export interface PressMediaArticleItem {
  id: string;
  category: PressMediaCategory;
  publication: string;
  date: string;
  title: string;
  excerpt: string;
  fullStory: string[];
  ctaLabel: string;
  image: MediaAsset;
}

export interface PressMediaHeroContent {
  headingTag?: HeadingTag;
  title: string;
  backgroundImage: MediaAsset;
  overlayImage: MediaAsset;
}

export interface PressMediaContactCardContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  phoneLabel: string;
  phoneHref: string;
  email: string;
  emailHref: string;
}

export interface PressMediaPageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: PressMediaHeroContent;
  tabs: PressMediaCategory[];
  searchPlaceholderDesktop: string;
  searchPlaceholderMobile: string;
  articles: PressMediaArticleItem[];
  contactCard: PressMediaContactCardContent;
  ctaBanner: CtaBannerContent;
}

export type BlogSortOption = "Most Recent" | "Oldest First" | "Most Popular";

export interface BlogCommentItem {
  id: string;
  author: string;
  avatar: MediaAsset;
  text: string;
}

export interface BlogPostItem {
  slug: string;
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  excerpt: string;
  tag: string;
  categories: string[];
  author: string;
  date: string;
  publishedAt: string;
  popularityScore: number;
  ctaLabel: string;
  image: MediaAsset;
  introParagraphs: string[];
  sectionHeading: string;
  sectionImage: MediaAsset;
  closingParagraphs: string[];
  comments: BlogCommentItem[];
}

export interface CommentFormContent {
  heading: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  commentPlaceholder: string;
  submitLabel: string;
  resetLabel: string;
  successMessage: string;
}

export interface JournalPageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: PressMediaHeroContent;
  latestHeading: string;
  latestHeadingTag?: HeadingTag;
  allHeading: string;
  allHeadingTag?: HeadingTag;
  sortLabel: string;
  sortOptions: BlogSortOption[];
  loadMoreLabel: string;
  featuredPost: BlogPostItem;
  posts: BlogPostItem[];
  relatedHeading: string;
  relatedHeadingTag?: HeadingTag;
  relatedPosts: BlogPostItem[];
  commentsHeading: string;
  commentsHeadingTag?: HeadingTag;
  commentForm: CommentFormContent;
  ctaBanner: CtaBannerContent;
}

export type RoomAmenityIconType =
  | "balcony"
  | "wifi"
  | "ac"
  | "living-room"
  | "workspace"
  | "pet-friendly"
  | "tv"
  | "minibar"
  | "coffee"
  | "wardrobe"
  | "bath"
  | "dining";

export interface PropertyRoomAmenity {
  icon: RoomAmenityIconType;
  label: string;
}

export interface PropertyRoomItem {
  id: string;
  name: string;
  detailsSummary: string;
  specifications: string;
  price: string;
  priceSuffix: string;
  modalRateUnit: string;
  modalCtaLabel?: string;
  showModalCta?: boolean;
  modalCtaUrl?: string;
  ctaLabel: string;
  description: string;
  image: MediaAsset;
  galleryImages: MediaAsset[];
  amenities: PropertyRoomAmenity[];
}

export interface PropertyExperienceCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: MediaAsset;
}

export interface PropertyLocationRow {
  category: string;
  details: string[];
}

export interface PropertyFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PropertyMoreExperienceItem {
  title: string;
  description: string;
}

export interface PropertySectionTabItem {
  id: string;
  label: string;
}

export interface PropertyDetailsPageContent {
  slug: string;
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: {
    headingTag?: HeadingTag;
    propertyName: string;
    locationLabel: string;
    primaryImage: MediaAsset;
    overlayImage: MediaAsset;
  };
  bookingBar: {
    fields: BookingFieldConfig[];
    submitLabel: string;
    showCta?: boolean;
  };
  sectionTabs: PropertySectionTabItem[];
  intro: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    desktopImage: MediaAsset;
    mobileImage: MediaAsset;
  };
  roomsSection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    rooms: PropertyRoomItem[];
  };
  offersSection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    headingLines: string[];
    description: string;
    ctaLabel: string;
    ctaHref: string;
    cards: OfferCardItem[];
  };
  experiencesSection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    mobileEyebrow: string;
    mobileHeading: string;
    cards: PropertyExperienceCard[];
    moreExperiencesHeading?: string;
    moreExperiences?: PropertyMoreExperienceItem[];
    experiencesNote?: string;
  };
  gallerySection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    ctaLabel: string;
    images: {
      main: MediaAsset;
      topLeft: MediaAsset;
      topRight: MediaAsset;
      bottomWide: MediaAsset;
    };
  };
  locationSection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    mapImage: MediaAsset;
    latitude?: number | null;
    longitude?: number | null;
    markerLabel: string;
    cityLabel: string;
    parkLabel: string;
    roadLabels: [string, string];
    scaleLabel: string;
    rows: PropertyLocationRow[];
  };
  destinationStory: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    connectedLabel: string;
    connectedPlaces: string;
    image: MediaAsset;
  };
  faqSection: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    items: PropertyFaqItem[];
  };
  ctaBanner: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    backgroundImage: MediaAsset;
  };
}

export type OfferCategoryTab =
  "All" | "Long stays" | "Early bird" | "Weekend" | "Celebrations" | "Family" | "Book direct";

export interface OfferEligibleHotel {
  name: string;
  location: string;
}

export interface OfferDetailedItem {
  id: string;
  categoryTab: Exclude<OfferCategoryTab, "All">;
  eyebrow: string;
  title: string;
  summary: string;
  validityLine: string;
  hotelsSummary: string;
  bookBy: string;
  stayDates: string;
  stayTill: string;
  minimumStay: string;
  blackoutDates: string;
  promoCode: string;
  inclusions: string[];
  eligibleHotels: OfferEligibleHotel[];
  terms: string[];
  image: MediaAsset;
}

export interface OffersPageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: {
    headingTag?: HeadingTag;
    title: string;
    subtitle: string;
    backgroundImage: MediaAsset;
    overlayImage: MediaAsset;
  };
  featured: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    items: OfferDetailedItem[];
  };
  allOffers: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    tabs: OfferCategoryTab[];
    hotelFilterLabel: string;
    allHotelsOption: string;
    loadMoreLabel: string;
    items: OfferDetailedItem[];
  };
  helpStrip: {
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    phoneLabel: string;
    phoneHref: string;
    emailLabel: string;
    emailHref: string;
  };
}

export interface MirosCircleCardVisual {
  id: "member" | "gold" | "black";
  tierLabel: string;
  memberNoLabel: string;
  cardNumber: string;
}

export interface MirosCircleTierBenefitRow {
  icon: "nights" | "access" | "savings" | "dining" | "checkin";
  label: string;
  value: string;
}

export interface MirosCircleTierItem {
  id: "gold" | "black" | "member";
  name: string;
  featuredBadge?: string;
  cardVisual: MirosCircleCardVisual;
  rows: MirosCircleTierBenefitRow[];
  ctaLabel: string;
}

export interface MirosCircleStepItem {
  number: string;
  title: string;
  description: string;
}

export interface MirosCircleDestinationCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: MediaAsset;
}

export interface MirosCircleHighlightItem {
  number: string;
  title: string;
  description: string;
}

export interface MirosCircleJoinWay {
  title: string;
  description: string;
}

export interface MirosCircleJoinContent {
  eyebrow: string;
  headingTag?: HeadingTag;
  heading: string;
  description: string;
  ways: MirosCircleJoinWay[];
  formHeading: string;
  fullNamePlaceholder: string;
  mobilePlaceholder: string;
  emailPlaceholder: string;
  tierPlaceholder: string;
  tierOptions: string[];
  consentLabel: string;
  submitLabel: string;
  successMessage: string;
  callPrompt?: string;
  callHref?: string;
}

export interface MirosCirclePageContent {
  seo: SeoContent;
  breadcrumbs?: BreadcrumbItem[];
  hero: {
    headingTag?: HeadingTag;
    title: string;
    subtitle: string;
    desktopImage: MediaAsset;
    mobileImage: MediaAsset;
    cards: MirosCircleCardVisual[];
  };
  stickyNav: {
    tabs: PropertySectionTabItem[];
    ctaLabel: string;
  };
  introduction: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    highlights?: MirosCircleHighlightItem[];
    coBrandLabel: string;
    coBrandLogo: MediaAsset;
    founderQuote: string;
    founderName: string;
    founderRole: string;
    founderImage: MediaAsset;
  };
  benefits: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    tiers: MirosCircleTierItem[];
    footnote: string;
  };
  join?: MirosCircleJoinContent;
  howToBook: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    steps: MirosCircleStepItem[];
    form: {
      eyebrow: string;
      heading: string;
      description: string;
      fullNamePlaceholder: string;
      mobilePlaceholder: string;
      projectPlaceholder: string;
      destinationPlaceholder: string;
      destinationOptions: string[];
      checkInPlaceholder: string;
      checkOutPlaceholder: string;
      guestsPlaceholder: string;
      guestsOptions: string[];
      codePlaceholder: string;
      submitLabel: string;
      resetLabel: string;
      disclaimer: string;
      successMessage: string;
    };
  };
  destinations: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    description: string;
    openingSoon?: string;
    items: MirosCircleDestinationCard[];
  };
  faq: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    items: PropertyFaqItem[];
  };
  finalInvitation: {
    eyebrow: string;
    headingTag?: HeadingTag;
    heading: string;
    ctaLabel: string;
    backgroundImage: MediaAsset;
  };
}
