# Development Status & Functional CMS Audit

**Verification Run:** `npm run lint` (`tsc --noEmit` — passed) and `npm run build` (`vite build` — passed, 406ms).  
**Browser E2E Tests:** Not executed (no browser/Playwright runtime installed in sandbox).

---

## 1. Functional Action Classification

Each action across `C01`–`C07` and `A01`–`A06` is classified strictly by actual code behavior:
- **Fully functional and persistent**: Mutates `StoreContext` state, persists to `localStorage`, and reflects in target view.
- **Functional but temporary**: React local UI state only (reset on reload/navigation) or bypasses draft/published isolation.
- **Partially implemented**: Works for a subset of fields/screens or lacks Stitch modal/validation behavior.
- **Visual placeholder**: Renders UI without functional effect.
- **Missing**: Present in Stitch design (`design/`) but absent in `src/`.

| Workspace | Action / Control | Classification | Technical Evidence |
| --- | --- | --- | --- |
| **C01** | Publish Changes button | **Partially implemented** | Calls `publishAllChanges()` in `StoreContext.tsx:246`, flipping `'Unpublished Changes'` status tags and updating `lastPublishedAt`, but edits were already visible publicly before clicking Publish. |
| **C01** | Quick Action: Create New Package | **Visual placeholder (broken route)** | Navigates to `#/cms-content/new`, passing `openCreate={true}` to `CmsContentManagerScreen.tsx:110`, where `if (openCreate) {}` does nothing. |
| **C01** | Quick Action: Edit Switzerland Package | **Fully functional and persistent** | Hardcoded to `'pkg-switzerland'`; opens `C05` editor. |
| **C01** | Needs Attention queue links | **Fully functional and persistent** | Links dynamically to `cms-package-editor`, `cms-hero`, and `cms-page-editor`. |
| **C02** | Reorder homepage sections (Up/Down) | **Fully functional and persistent** | Updates `homepageSections` order in `StoreContext` (leaks immediately to `HomeScreen` without Publish). |
| **C02** | Toggle section visibility / edit title / maxItems | **Fully functional and persistent** | Updates `homepageSections` for the 6 implemented sections. |
| **C02** | Searchable Select Packages in right inspector | **Missing** | Omitted from `CmsHomepageManagerScreen.tsx`. |
| **C02** | Validation Bar toggle | **Functional but temporary** | Local `useState(false)` showing static confirmation text; does not run real validation checks. |
| **C03** | Create, edit, enable/disable, delete hero campaign | **Fully functional and persistent** | Mutates `state.campaigns` and persists to `localStorage`. |
| **C03** | Replace Banner Image via Media Library | **Fully functional and persistent** | Opens `MediaLibraryModal` and updates `campaign.image`. |
| **C03** | Mode A / Mode B switcher & Draft Preview Modal | **Missing** | Only Mode A fields exist; no expandable full-width modal or unsaved-changes guard. |
| **C04** | Filter by search, region, status; Table/Grid toggle | **Functional but temporary** | Filters work client-side (`useMemo`); `cmsModule` and filter state reset on browser reload. |
| **C04** | Add Package / Add Cruise button | **Fully functional and persistent** | `handleCreateNewPackage` creates draft and opens `C05`. |
| **C04** | Bulk Publish & Quick Edit Drawer fields | **Fully functional and persistent** | Updates title, price, status, and cover image cleanly. |
| **C04** | Duplicate package, Archive/Restore, Pagination | **Missing** | No duplicate handler, no `'Archived'` status, no row action menu (`more_vert`), no pagination. |
| **C04** | Quick Edit Tabs (Readiness, Usage, Activity) | **Missing** | Only Overview form fields are rendered in drawer. |
| **C05** | Day-wise Itinerary CRUD (add, edit, photo, remove) | **Fully functional and persistent** | Full CRUD on `pkg.itinerary` with live duration match indicator. |
| **C05** | Overview, Media, Pricing, Highlights, Inclusions, SEO | **Fully functional and persistent** | All 7 implemented tabs mutate `pkg` in `StoreContext`. |
| **C05** | Accommodation/Transport, Travel Info, Related, Readiness, Draft Preview Modal | **Missing** | 3 editor sections, Cruise fields, Readiness checklist, and Live Draft Preview Modal are absent. |
| **C06** | Document Checklist CRUD, Hero, Intro, FAQs, SEO | **Fully functional and persistent** | Adds/edits/deletes `checklistItems` and `faqs` and syncs with `A04`. |
| **C06** | Page Overview, Categories, Process, Important Info, Expanded Modal | **Missing** | Omitted from `CmsPageEditorScreen.tsx`. |
| **C07** | Nav order & visibility (`Cruises` seasonal toggle) | **Fully functional and persistent** | Updates `PublicShell` header navigation immediately. |
| **C07** | Service Availability toggles (`pageActive`, `showOnHomepage`) | **Partially implemented** | Persists flags and updates footer/related list, but `ServiceDetailScreen` does not block inactive pages on direct URL access. |
| **C07** | General & SEO settings + Reset Demo Data | **Fully functional and persistent** | Updates `state.settings` and resets `localStorage` cleanly; Footer/Social inputs omitted. |
| **A03 / A05** | Quote & Custom Trip Inquiry Forms | **Fully functional and persistent** | Validates fields and appends `InquiryRecord` to `state.inquiries` (persisted in `localStorage`), though no CMS inbox screen exists to view them. |

---

## 2. Implementation Roadmap (Sequenced for Existing Codebase)

1. **Phase 1 — Repository & Draft/Published Boundary (`P0`)**
   - Extract `localStorage` out of `StoreContext.tsx` into `src/repositories/LocalStorageRepository.ts` implementing a `ContentRepository` interface (`ISS-009`).
   - Split CMS mutations (`draftState`) from public read selectors (`publishedState`) with explicit `publishAllChanges()` snapshot promotion (`ISS-001`).
   - Add isolated Draft Preview modals in `C03`, `C05`, and `C06` (`ISS-007`).
2. **Phase 2 — Canonical Seed & Screen Parity (`P0`)**
   - Complete `seed.ts` to 12 packages (add Japan & AlUla, add `showPrice` flag on London, add `Archived` support), 14 destinations with `topCityOrder`, and 12 homepage sections (`ISS-003`).
   - Build `A07` (`DestinationDiscoveryScreen.tsx`) and complete `A01` sections 6–12 (`ISS-002`, `ISS-004`).
   - Switch default root hash from `'packages'` to `'home'`.
3. **Phase 3 — Routing, `C04`/`C05`/`C06` Completeness & Public Polish (`P1`)**
   - Encode `cmsModule` in `#/cms-content/:module`, fix `openCreate` in `C04`, add Not-Found/Inactive states on detail routes (`ISS-005`, `ISS-006`).
   - Add Duplicate/Archive/Pagination/Drawer Tabs in `C04`, missing editor sections in `C05`/`C06`, `Load More` + quote-only cards in `A02`, and missing sections in `A04`–`A06` (`ISS-007`, `ISS-008`).
4. **Phase 4 — Enhancements & Browser Verification (`P2`)**
   - Add searchable featured package selector in `C02`, social/footer link fields in `C07`, media asset creation in `C04`, and a Customer Inquiries viewer in `C01`/`C04` (`ISS-010`–`ISS-013`).
   - Add Vitest unit tests for repository/publication logic and Playwright E2E checks across public + CMS flows.
