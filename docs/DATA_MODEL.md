# Data Model & Canonical Dataset Verification

## 1. Domain Entities (`src/types.ts`)

| Entity | Primary Key | Route Key | Current Fields & Notable Gaps |
| --- | --- | --- | --- |
| `HolidayPackage` | `id` | `slug` | Missing `showPrice: boolean` (for quote-only cards like London), `isArchived: boolean` (currently `PublishStatus` omits `'Archived'`), and `draftSnapshot` vs `publishedSnapshot`. |
| `HeroCampaign` | `id` | `id` | Supports `enabled`, `priority`, `overlayTone`, `ctaTarget`, `ctaParam`. Missing `mode: 'editable' | 'artwork'` and `placement` from `C03`. |
| `HomepageSection` | `id` | `key` | Missing keys for Stitch sections 6–12 (`categories_showcase`, `cruises_spotlight`, `top_cities`, `travel_guides`, `about_azmeel`, `assistance`) and `featuredIds: string[]`. |
| `TravelServicePage` | `id` | `slug` | Includes `pageActive`, `showInHeader`, `showOnHomepage`, `checklistItems`, `processSteps`, `faqs`. `pageActive` is not enforced in `ServiceDetailScreen` routing. |
| `DestinationGuide` | `id` | `slug` | Includes `isTopCity`, `whyVisit`, `neighborhoods`, `attractions`, `experiences`, `seasons`, `practicalInfo`. Missing `topCityOrder?: number` for ordered Top 10 Cities. |
| `NavMenuItem` | `id` | `id` | Includes `order`, `visible`, `targetScreen`, `targetParam`, `isSeasonal`, `seasonalNote`. Works well with `PublicShell`. |
| `MediaAsset` | `id` | — | Stores external Stitch CDN URLs (`lh3.googleusercontent.com/aida/...`), `category`, `dimensions`, `alt`. No upload/delete UI yet. |
| `TravelGuidePost` | `id` | — | 3 articles in seed (`guides`). Rendered only in `C04` Guides tab; not yet rendered on `A01` Section 10. |
| `SiteSettings` | singleton | — | Brand, contact, corporate URL, footer copyright, SEO defaults, social links, `lastPublishedAt`. |
| `InquiryRecord` | `id` | — | Captured by `A03` and `A05` forms and stored in `state.inquiries`, but has no dedicated CMS viewer screen. |

## 2. Canonical Seed Dataset Verification (`src/data/seed.ts`)

Comparing `INITIAL_STATE` in `src/data/seed.ts` against the canonical numbers specified in `design/C01___CMS_Dashboard.html`, `design/A02___Holiday_Packages_Listing.html`, `design/C02___Visual_Homepage_Manager.html`, and `design/C04___Universal_Content_Manager.html`:

| Dataset Category | Expected (Stitch Canonical) | Actual in `src/data/seed.ts` | Status / Discrepancy |
| --- | --- | --- | --- |
| **Published Holiday Packages** | **9** | **7** (`switzerland`, `georgia`, `bali`, `istanbul`, `london`, `maldives`, `dubai`) | **Mismatch (-2):** Missing `Japan Golden Route` (8N/9D) and `AlUla Heritage & Desert Escape` (2N/3D) from `A02`. |
| **Published Cruise Packages** | **2** | **1 Published + 1 Unpublished Changes** (`pkg-red-sea-cruise`, `pkg-med-cruise`) | **Partial:** 2 cruise records exist, but 1 is in `'Unpublished Changes'` state. |
| **Draft Holiday Packages** | **1** | **1** (`pkg-baku`) | **Count matches (1)**; `C04` uses `Baku Winter City Break` (4N/5D Draft), while `C01` Needs Attention also references incomplete drafts. |
| **Total Package Records** | **12** | **10** | **Mismatch (-2)** due to missing Japan and AlUla packages. |
| **Destinations & Top 10 Cities** | **14** (4 Regions + Ordered Top 10 Cities) | **5** (`london`, `paris`, `cairo`, `singapore`, `barcelona`), 4 marked `isTopCity` | **Mismatch (-9):** Missing 6 cities of the Top 10 Cities collection (`Tokyo`, `Maldives`, `Istanbul`, `Dubai`, `Switzerland/Zurich`, `Tbilisi`/`AlUla`) and explicit `topCityOrder`. |
| **Homepage Sections** | **12** (11 visible, 1 Cruise hidden) | **6** | **Mismatch (-6):** Missing sections 6, 7, 9, 10, 11, 12. |
| **Hero Campaigns** | **5 total (3 enabled/active, 1 reusable disabled, 1 draft)** | **5** (`camp-eid`, `camp-cruises`, `camp-asia` enabled; `camp-europe-saved` disabled; `camp-winter` draft) | **Matches.** |
| **Travel Services** | **5** (`Flights`, `Hotels`, `Visas`, `IDP`, `Cruises`) | **5** | **Matches.** |

## 3. Independently Hardcoded / Duplicated Records Found

1. `src/screens/public/HomeScreen.tsx:35-44` — `serviceShortcuts` array is hardcoded locally instead of deriving labels/descriptions/visibility from `state.services`.
2. `src/screens/public/HomeScreen.tsx:228-232` — `promos` (`Special Offers`) array is hardcoded locally instead of referencing `state.packages` / offers collection.
3. `src/screens/public/CustomizedHolidaysScreen.tsx:32-55` — `styles`, `customizableElements`, `inspiration`, and `faqs` are hardcoded inside the component.
4. `src/screens/cms/CmsDashboardScreen.tsx:100-104` — `overviewModules` hardcodes static labels and omits `C01`'s `Homepage Visibility` vs `Dedicated Page` columns.
5. `src/components/PublicShell.tsx:99,214` — Hardcodes `London Guide` and `Switzerland (Lucerne & Interlaken)` shortcuts outside `state.navItems`.
