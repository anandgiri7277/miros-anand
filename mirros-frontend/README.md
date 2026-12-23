# MIROS Hospitality — Frontend

Pixel-accurate, responsive Next.js App Router website built from Figma file `NB-__-Miros-_-Client-file.fig` (page `504:732`: `Homepage Desktop / Prototype` `647:8929`, `Our story Desktop / Prototype` `647:9056`, `Our Story Mobile / Prototype` `647:10088`, and `Cookie popup (overlay)` `647:9810`).

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS v3 with Figma variables & typography tokens mapped in `tailwind.config.ts` and `app/globals.css`
- **Fonts**: Adobe Fonts / Typekit (`PF Marlet Display` via `https://use.typekit.net/mao3lwd.css` in `app/layout.tsx`) + `next/font/local` (`Lato` `.ttf` in `public/fonts/lato/`) + `next/font/google` (`Libre Bodoni`, `Playfair Display` for press wordmarks)
- **Images**: `next/image` with AVIF/WebP optimization (`next.config.ts`)
- **Tooling**: ESLint (`eslint-config-next`, `eslint-config-prettier`) + Prettier

## Setup

```bash
npm install
cp .env.example .env.local   # optional: configure NEXT_PUBLIC_SITE_URL or CMS vars
npm run dev                  # http://localhost:3000
```

### Scripts

- `npm run dev` — Start development server (Turbopack)
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npm run format` — Format codebase with Prettier
- `npm run format:check` — Verify formatting

## Folder Structure

```text
├── app/
│   ├── fonts.ts             # next/font definitions for Lato, Libre Bodoni, and Playfair Display
│   ├── globals.css          # CSS custom properties, marquee & progress keyframes
│   ├── layout.tsx           # Root metadata, Open Graph, Twitter cards, font variables
│   ├── page.tsx             # Homepage (`/`) Server Component + generateMetadata
│   ├── our-story/page.tsx   # Our Story (`/our-story`) Server Component + generateMetadata
│   ├── robots.ts            # robots.txt route
│   └── sitemap.ts           # sitemap.xml route
├── components/
│   ├── icons/               # SVG icons exported as currentColor React components
│   ├── layout/              # SiteHeader, SiteFooter, CookiePopup
│   ├── sections/            # Homepage sections + /our-story/ section components
│   ├── ui/                  # Button, CircleIconButton, SectionHeader, MirosLogo
│   ├── HomePageClient.tsx   # Client orchestrator for `/`
│   └── OurStoryClient.tsx   # Client orchestrator for `/our-story`
├── content/
│   ├── home.ts              # Typed homepage content, links, images, and copy
│   ├── our-story.ts         # Typed Our Story content, founders, promise accordion, collage
│   └── site.ts              # Header, footer, cookie popup, and default SEO data
├── lib/
│   └── content.ts           # CMS-ready data-access layer (Strapi / Payload / Sanity or local)
├── types/
│   └── content.ts           # TypeScript schemas for all content modules
└── public/
    ├── assets/              # Downloaded Figma raster/SVG media organized by section
    └── fonts/               # Self-hosted Lato font files (OFL)
```

## How to Add or Edit Content

All text, links, navigation menus, images, and SEO metadata live in `content/site.ts` and `content/home.ts` (typed by `types/content.ts`) rather than inside JSX.

- **Local editing**: Update entries in `content/home.ts` or `content/site.ts` directly.
- **Connecting a Headless CMS (Strapi / Payload / Sanity)**:
  1. Set `CMS_API_URL` and `CMS_API_TOKEN` in `.env.local` (see `.env.example`).
  2. Update `fetchFromCms` endpoint paths in `lib/content.ts` if your CMS routes differ from `/site` and `/home`. Components require zero changes.

## Responsive Layout Inferences (`>=360px` Mobile & `>=768px` Tablet)

Because Figma MCP reached the Starter/View-seat rate limit after extracting `Homepage Desktop / Prototype` (`647:8929`) and `Cookie popup (overlay)` (`647:9810`), and because Figma contains no Tablet frame:

- **Container Padding**: Scales from `20px` (`<768px`) → `48px` (`>=768px`) → `160px` (`>=1280px` within a `1920px` max canvas / `1600px` content container).
- **Header (`SiteHeader.tsx`)**: Collapses desktop nav links & CTA into a `76px` header with a hamburger trigger below `1024px`, opening a full-screen accordion drawer (modeled after Figma `Mobile / Menu (accordion)`).
- **Booking Search Bar (`HeroSection.tsx`)**: Stacks vertically on mobile/tablet (`-48px` overlap) and switches to the single-row 5-field + `Search` button bar at `lg` (`>=1024px`, `-95px` overlap).
- **Carousels (`DestinationsSection`, `ServicesSection`, `ReelsSection`, `ExclusiveOffersSection`)**: Use touch-friendly horizontal scroll tracks (`overflow-x-auto`) on mobile/tablet while keeping desktop `48px` circular prev/next controls (`md` and above).
- **Experiences Bento Grid (`ExperiencesSection.tsx`)**: Stacks `Explore`, `Indulge`, and the 2-column `Unwind`/`Connect` row vertically below `1024px`.
- **More Than a Stay (`StayPillarsSection.tsx`)**: Places the circle + blob composition below the 3 pillar rows on `<1024px`, side-by-side at `>=1024px`.
- **Footer (`SiteFooter.tsx`)**: Uses a `2 → 3 → 4 → 7` column grid across mobile, tablet, and desktop.

## Fonts & Remaining Placeholders

1. **Fonts (`PF Marlet Display` & `Lato`)**:
   - `PF Marlet Display` (`pf-marlet-display`, weights `200`, `300`, `400`, `500`, `700`, `900` normal & italic) is loaded via the client's Adobe Fonts (Typekit) stylesheet (`https://use.typekit.net/mao3lwd.css`) in `app/layout.tsx` and mapped to `--font-family-primary` in `app/globals.css`.
   - `Lato` (`300`, `400`, `700` `.ttf`, licensed under `OFL.txt`) is loaded locally via `next/font/local` in `app/fonts.ts` from `public/fonts/lato/`.
   - **Usage in components**: Use Tailwind utility classes `font-primary` (maps to `--font-family-primary` / `pf-marlet-display`) and `font-secondary` (maps to `--font-family-secondary` / `Lato`), or Figma type-scale tokens like `text-h1`, `text-h3`, `text-h4`, `text-lead`, `text-body-lg`, `text-eyebrow`.
   - **License note**: `PF Marlet Display` must remain hosted via the client's active Adobe Creative Cloud subscription (`mao3lwd.css`) rather than self-hosted locally.
2. **Vector Logo SVG**:
   - Figma uses a raster PNG mask for the MIROS wordmark (`/assets/brand/miros-logo-mask.png`, `336×88`). Provide a clean `miros-logo.svg` if a vector file is available.
3. **Figma Placeholder Copy & Missing Variant Media**:
   - Hero title (`Loremus` / `Ipsum Property`), Reels (`Lorem Ipsum about video` / `8M Views`), Testimonial quotes (`Lorem ipsum...`, `Sed ut perspiciatis...`, `Nemo enim...`, `Ralph Edwards / Miros Resort,City`), and Press Ticker repeated excerpts mirror the literal Figma placeholder text in `content/home.ts`.
   - Service card `06` (`Pickup & Drop`) had numeral `"04"` in Figma (`518:7074`) and was corrected to `"06"` in `content/home.ts`.
   - `More than a stay` `Discover` and `Connect` steps reuse `/assets/stay/stay-blob-image.png` until dedicated images are exported.
   - City filter tabs `Jaipur`, `Hyderabad`, and `Kolkata` currently fall back to the featured collection with a status note until city-specific properties are provided.
   - On `/our-story`, the `Our islands` cards (`MIROS Goa`, `MIROS Neral`, `MIROS Anjarle`) preserve the literal Figma property card description overrides (Bengaluru/Goa/Mumbai copy) in `content/our-story.ts`.
4. **Additional Figma Pages**:
   - `Homepage` (`/`) and `Our Story` (`/our-story`) are implemented. `Property Details`, `Blog Listing`, `Blog Details`, `Contact Us`, `Press & Media`, Legal pages, and `Room details` modal remain unbuilt and can be extracted from the local `.fig` exports when requested.
