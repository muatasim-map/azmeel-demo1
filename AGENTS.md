# AGENTS.md — Azmeel Travels / Flyazmeel Engineering Guide

This repository contains the **Azmeel Travels / Flyazmeel** public travel website and its integrated **Azmeel CMS** administrative workspace, built with React 19, TypeScript, Vite 8, and Tailwind CSS v4.

## 1. Authoritative Design Reference

- All Stitch HTML design artifacts live in `design/` (12 exported HTML screens: `A02`–`A06` and `C01`–`C07`, plus `design/prompt.txt`).
- **A01 (Commercial Homepage)** is embedded inside `design/C02___Visual_Homepage_Manager.html` (12 sections).
- **A07 (Destination Discovery & Top 10 Cities)** is referenced by `A06`, `C01`, `C02`, and `C04` (`DestinationDiscovery.html`) and must be implemented using the shared V3 public shell and design tokens.
- Keep the existing palette (`#1A438B` brand navy, `#0E2247` dark navy, `#F58A27` brand orange, `#0E7490` teal, `#F4F6FA` light surface) and typography (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`) defined in `src/index.css`.

## 2. Repository Layout

- `src/App.tsx`: Top-level router switching between `PublicShell` (`home`, `packages`, `package-detail`, `service`, `customized`, `destination`) and `CmsShell` (`cms-*`).
- `src/types.ts`: Domain TypeScript interfaces (`HolidayPackage`, `HeroCampaign`, `HomepageSection`, `TravelServicePage`, `DestinationGuide`, `NavMenuItem`, `MediaAsset`, `SiteSettings`, `InquiryRecord`, `CmsState`).
- `src/data/seed.ts`: Initial canonical seed dataset (`INITIAL_STATE`) and image constants (`IMG`).
- `src/context/StoreContext.tsx`: Client state provider, hash router, toast queue, and `localStorage` persistence (`azmeel_travels_cms_v1`).
- `src/components/`: Shared shells (`PublicShell.tsx`, `CmsShell.tsx`), `SmartImage.tsx`, `StatusText.tsx`, `MediaLibraryModal.tsx`.
- `src/screens/public/`: Public storefront screens (`A01`–`A06`).
- `src/screens/cms/`: CMS admin workspaces (`C01`–`C07`).
- `public/`: Extracted SVG wordmarks (`azmeel-logo.svg`, `azmeel-logo-white.svg`, `azmeel-logo-light.svg`).

## 3. Architectural Rules & Guardrails

1. **No Direct Storage in UI Components**: Components in `src/screens/` and `src/components/` must never read or write `localStorage` directly; all persistence must flow through repository/store abstractions so `localStorage` can be swapped for Supabase cleanly.
2. **Draft vs. Published Separation (Target Architecture)**:
   - Editing or saving a draft in CMS (`C02`–`C07`) must **not** overwrite the live public website state until an explicit **Publish Changes** action occurs.
   - Public screens must read only published snapshots (`status === 'Published'` and active visibility flags), while CMS Preview modals must inspect draft snapshots.
3. **Single Source of Truth**: All public listings, homepage featured cards, special offers, Top 10 Cities, service shortcuts, and CMS dashboard KPIs must derive from the shared store rather than component-local arrays.
4. **Stable Identity & Routing**: Use stable record `id` and `slug` identifiers for all navigation; avoid hardcoded fallback redirects to `swiss-alpine-explorer` or `london` when an explicit route is requested—render a proper not-found state instead.
5. **Authentication Disclaimer**: Any local admin toggle or profile displayed in the CMS (`Tariq Al-Mansour`) is demonstration-only and must never be represented as production authentication.

## 4. Verification Commands

Run before concluding any engineering change:

```bash
npm run lint   # TypeScript type-checking (tsc --noEmit)
npm run build  # Production bundle verification (vite build)
```

## 5. Documentation Map

- `docs/IMPLEMENTATION_AUDIT.md` — Full codebase vs. Stitch audit and prioritized issue register (`P0`/`P1`/`P2`).
- `docs/SCREEN_MAP.md` — Screen-by-screen mapping for `A01`–`A07` and `C01`–`C07`.
- `docs/ARCHITECTURE.md` — Current architecture, coupling points, and target repository boundary.
- `docs/DATA_MODEL.md` — Domain entities, canonical counts, and draft/published lifecycle gaps.
- `docs/DEVELOPMENT_STATUS.md` — Feature matrix, action classifications, and roadmap.
- `docs/SUPABASE_MIGRATION.md` — Provider-independent repository plan and Supabase migration blueprint.
