import { contactUsContent } from "@/content/contact-us";
import { homeContent } from "@/content/home";
import { journalContent } from "@/content/journal";
import { legalPagesContent } from "@/content/legal";
import { mirosCircleContent } from "@/content/miros-circle";
import { offersPageContent } from "@/content/offers";
import { ourStoryContent } from "@/content/our-story";
import { pressMediaContent } from "@/content/press-media";
import { propertiesContent } from "@/content/properties";
import { siteContent } from "@/content/site";
import type {
  BlogPostItem,
  ContactUsPageContent,
  HomePageContent,
  JournalPageContent,
  LegalPageContent,
  LegalPageSlug,
  MirosCirclePageContent,
  OffersPageContent,
  OurStoryPageContent,
  PressMediaPageContent,
  PropertyDetailsPageContent,
  SeoContent,
  SiteContent,
} from "@/types/content";

const CMS_API_URL = process.env.CMS_API_URL;
const CMS_API_TOKEN = process.env.CMS_API_TOKEN;
const CMS_REVALIDATE_SECONDS = Number(process.env.CMS_REVALIDATE_SECONDS ?? 60);

async function fetchFromCms<T>(endpoint: string): Promise<T | null> {
  if (!CMS_API_URL) return null;

  try {
    const res = await fetch(`${CMS_API_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`, {
      headers: {
        "Content-Type": "application/json",
        ...(CMS_API_TOKEN ? { Authorization: `Bearer ${CMS_API_TOKEN}` } : {}),
      },
      ...(CMS_REVALIDATE_SECONDS <= 0
        ? { cache: "no-store" as const }
        : { next: { revalidate: CMS_REVALIDATE_SECONDS } }),
    });

    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Data-access layer for global site chrome (header, footer, cookie consent, default SEO).
 * Automatically uses an external Node-based CMS (Strapi / Payload / Sanity) when
 * `CMS_API_URL` is configured, falling back to typed local files in `/content/*.ts`.
 */
export async function getSiteContent(): Promise<SiteContent> {
  const remote = await fetchFromCms<SiteContent>("site");
  return remote ?? siteContent;
}

/**
 * Data-access layer for the Homepage (`/`) sections.
 */
export async function getHomePageContent(): Promise<HomePageContent> {
  const remote = await fetchFromCms<HomePageContent>("home");
  return remote ?? homeContent;
}

/**
 * Data-access layer for the Our Story (`/our-story`) page sections.
 */
export async function getOurStoryContent(): Promise<OurStoryPageContent> {
  const remote = await fetchFromCms<OurStoryPageContent>("our-story");
  return remote ?? ourStoryContent;
}

/**
 * Data-access layer for the Contact Us (`/contact-us`) page sections.
 */
export async function getContactUsContent(): Promise<ContactUsPageContent> {
  const remote = await fetchFromCms<ContactUsPageContent>("contact-us");
  return remote ?? contactUsContent;
}

/**
 * Data-access layer for the Press & Media (`/press-media`) page sections.
 */
export async function getPressMediaContent(): Promise<PressMediaPageContent> {
  const remote = await fetchFromCms<PressMediaPageContent>("press-media");
  return remote ?? pressMediaContent;
}

/**
 * Data-access layer for legal policy pages (`/privacy-policy`, `/terms-and-conditions`, `/cancellation-policy`).
 */
export async function getLegalPageContent(slug: LegalPageSlug): Promise<LegalPageContent> {
  const remote = await fetchFromCms<LegalPageContent>(`legal/${slug}`);
  return remote ?? legalPagesContent[slug];
}

/**
 * Data-access layer for the Miros Journal (`/journal` & `/journal/[slug]`) pages.
 */
export async function getJournalContent(): Promise<JournalPageContent> {
  const remote = await fetchFromCms<JournalPageContent>("journal");
  return remote ?? journalContent;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostItem | null> {
  const journal = await getJournalContent();
  const allPosts = [journal.featuredPost, ...journal.posts, ...journal.relatedPosts];
  return allPosts.find((post) => post.slug === slug) ?? null;
}

/**
 * Data-access layer for Property Details (`/properties/[slug]`) pages.
 */
export async function getAllProperties(): Promise<PropertyDetailsPageContent[]> {
  const remote = await fetchFromCms<PropertyDetailsPageContent[]>("properties");
  return remote ?? propertiesContent;
}

export async function getPropertyBySlug(slug: string): Promise<PropertyDetailsPageContent | null> {
  const properties = await getAllProperties();
  return properties.find((item) => item.slug === slug) ?? null;
}

/**
 * Data-access layer for the Offers (`/offers`) page.
 */
export async function getOffersContent(): Promise<OffersPageContent> {
  const remote = await fetchFromCms<OffersPageContent>("offers");
  return remote ?? offersPageContent;
}

/**
 * Data-access layer for the Miros Circle (`/miros-circle`) page.
 */
export async function getMirosCircleContent(): Promise<MirosCirclePageContent> {
  const remote = await fetchFromCms<MirosCirclePageContent>("miros-circle");
  return remote ?? mirosCircleContent;
}

export async function getSeoMetadata(
  page:
    | "home"
    | "our-story"
    | "contact-us"
    | "press-media"
    | "journal"
    | "offers"
    | "miros-circle"
    | LegalPageSlug = "home"
): Promise<SeoContent> {
  if (page === "our-story") {
    const story = await getOurStoryContent();
    return story.seo;
  }
  if (page === "contact-us") {
    const contact = await getContactUsContent();
    return contact.seo;
  }
  if (page === "press-media") {
    const press = await getPressMediaContent();
    return press.seo;
  }
  if (page === "journal") {
    const journal = await getJournalContent();
    return journal.seo;
  }
  if (page === "offers") {
    const offers = await getOffersContent();
    return offers.seo;
  }
  if (page === "miros-circle") {
    const circle = await getMirosCircleContent();
    return circle.seo;
  }
  if (
    page === "privacy-policy" ||
    page === "terms-and-conditions" ||
    page === "cancellation-policy" ||
    page === "cookie-policy"
  ) {
    const legal = await getLegalPageContent(page);
    return legal.seo;
  }
  const home = await getHomePageContent();
  return home.seo;
}
