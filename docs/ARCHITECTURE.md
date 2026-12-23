# Architecture Audit — Azmeel Travels / Flyazmeel

## 1. Current Folder & Module Structure

```text
src/
├── App.tsx                  # Hash-based ScreenId router switching PublicShell vs CmsShell
├── main.tsx                 # React 19 root mount
├── index.css                # Tailwind CSS v4 @import + @theme design tokens
├── types.ts                 # Domain interfaces and CmsState aggregate
├── data/
│   └── seed.ts              # Static IMG URLs + INITIAL_STATE seed data
├── context/
│   └── StoreContext.tsx     # Combined React state, hash router, toast queue, and localStorage I/O
├── components/
│   ├── PublicShell.tsx      # Shared public top bar, CMS-driven nav, and footer
│   ├── CmsShell.tsx         # Collapsible CMS sidebar + mobile drawer
│   ├── MediaLibraryModal.tsx# Image selector modal backed by state.media
│   ├── SmartImage.tsx       # Resilient <img> with referrerPolicy="no-referrer" + gradient fallback
│   └── StatusText.tsx       # StatusLabel indicator + ToastStack
└── screens/
    ├── public/              # HomeScreen, PackagesListingScreen, PackageDetailScreen, ServiceDetailScreen, CustomizedHolidaysScreen, DestinationDetailScreen
    └── cms/                 # CmsDashboardScreen, CmsHomepageManagerScreen, CmsHeroManagerScreen, CmsContentManagerScreen, CmsPackageEditorScreen, CmsPageEditorScreen, CmsSettingsScreen
```

## 2. Layer Separation Assessment

| Concern | Current Location | Assessment |
| --- | --- | --- |
| **Presentation** | `src/screens/**`, `src/components/**` | Clean React functional components with Tailwind v4 classes. Zero direct `localStorage` calls inside any UI component (`grep` verified: all `localStorage` access is isolated to `StoreContext.tsx`). |
| **Business Logic & Routing** | `src/context/StoreContext.tsx` + screen components | **Mixed.** `StoreContext` handles state mutations, hash routing, and notifications together, while filtering/readiness/fallback logic is duplicated inside individual screens (e.g., `p.status !== 'Draft'` repeated across 4 files). |
| **Data Access / Persistence** | `src/context/StoreContext.tsx` (lines 62–75, 108–114, 262–266) | **Tightly coupled.** `StoreContext` calls `window.localStorage` synchronously on init and on every `state` change via `useEffect`, serializing the entire `CmsState` blob under a single key (`azmeel_travels_cms_v1`). |

## 3. Routing Architecture Audit

- **Mechanism**: Hash routing (`window.location.hash`) parsed in `StoreContext.tsx:77-100`.
- **Strengths**:
  - Works reliably in static/iFrame hosting without server rewrite rules.
  - Browser back/forward (`hashchange` listener) and page refresh preserve `screen` and `param`.
- **Gaps Identified**:
  1. **Default Route**: Empty hash resolves to `'packages'` (`A02`) instead of `'home'` (`A01`).
  2. **Transient Module State**: `cmsModule` (`packages`, `cruises`, `services`, `destinations`, `top-cities`, `media`, etc.) lives in `useState`, not in the URL. Reloading `#/cms-content` reverts to `'packages'`.
  3. **Invalid Route Handling**: Unknown `#/foo` hashes silently render `packages`, and unknown slugs in `PackageDetailScreen`, `DestinationDetailScreen`, and `ServiceDetailScreen` silently fall back to `swiss-alpine-explorer`, `london`, and `flights` instead of displaying a clear "Not Found" view.
  4. **Hardcoded Entry Points**: `PublicShell.tsx`, `HomeScreen.tsx`, `CmsShell.tsx`, and `CmsDashboardScreen.tsx` contain hardcoded links to `'london'`, `'swiss-alpine-explorer'`, `'pkg-switzerland'`, and `'srv-visa'`.

## 4. Publication & Visibility Model (Critical Gap)

The required CMS architecture distinguishes:
1. **Editable Draft Content** (work-in-progress inside CMS editors)
2. **Published Snapshot** (what public visitors see on `A01`–`A07`)
3. **Unpublished Changes** (delta between draft and published)
4. **Archived Content** (removed from public listings and active drafts, recoverable)
5. **Independent Visibility Flags** (Campaign `enabled`, Homepage section `visible`, Nav item `visible`, Service `pageActive`)

**Current State in `StoreContext.tsx`**:
- Only a single `CmsState` exists. Every CMS edit immediately updates `state` and `localStorage`, and public screens filter by `p.status !== 'Draft'`, causing `'Unpublished Changes'` edits to appear **immediately** on the public website.
- `publishAllChanges()` only changes `status` strings from `'Unpublished Changes'` to `'Published'`; it does not promote a draft snapshot to a published snapshot.
- `ServiceDetailScreen` does not enforce `service.pageActive === false`.

## 5. Recommended Target Architecture (Future Refactor)

To cleanly support Draft/Published isolation and future Supabase persistence:

```text
UI Screens & Shells
   │  (reads published selectors for A01–A07; draft selectors for C01–C07 + Preview)
   ▼
StoreContext / Domain Selectors
   │  (publishPackage, saveDraft, archivePackage, revertToPublished)
   ▼
ContentRepository Interface (Promise-based)
   ├── LocalStorageRepository  (current browser persistence, versioned envelope)
   └── SupabaseRepository      (future Postgres + Storage + Auth implementation)
```
