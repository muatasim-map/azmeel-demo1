# Storage Audit & Supabase Migration Blueprint

**Note:** Per audit rules, Supabase has **not** been introduced into the codebase. This document evaluates current persistence and defines the provider-independent migration path.

---

## 1. Current Persistence Audit

- **Mechanism**: Browser `localStorage` under a single key `azmeel_travels_cms_v1` (`src/context/StoreContext.tsx:18`).
- **Serialization**: Full-tree `JSON.stringify(state)` on every React `state` change via `useEffect` (`StoreContext.tsx:108-114`).
- **Schema Versioning & Recovery**:
  - No explicit `schemaVersion` field inside the stored JSON payload.
  - Recovery checks only `parsed && Array.isArray(parsed.packages) && parsed.packages.length > 0 && parsed.settings` (`StoreContext.tsx:67`). Adding new required top-level properties (e.g., `inquiries`, `guides`, or new `HomepageSection` entries) to `INITIAL_STATE` will **fail silently** for returning browsers with older cached `localStorage` payloads unless merged/migrated.
- **Media Storage**: All images are static HTTPS strings (`lh3.googleusercontent.com/aida/...`) in `seed.ts`. There is no binary upload pipeline yet.
- **Authentication**: `CmsShell.tsx:167` displays a static demonstration user (`Tariq Al-Mansour — Content Administrator`) with no authentication gate. This is strictly a local UI demonstration and **must not** be represented as secure production authentication.

## 2. Migration Blockers in Current Codebase

1. **Synchronous `StoreContext` Coupling**: Mutators (`updatePackage`, `updateCampaign`, etc.) are synchronous `setState` wrappers backed by a single JSON blob, whereas Supabase operations are asynchronous, per-table, and row-level.
2. **Missing Draft/Published Schema Separation**: A single `status` string cannot represent a live published record alongside an edited draft in Postgres without either `draft_data` / `published_data` JSONB columns or a `package_revisions` table.
3. **Hardcoded String Keys & Missing Foreign Keys**: `HomeScreen` promos and `CustomizedHolidaysScreen` inspiration link by hardcoded slug strings without referential integrity.

## 3. Recommended Provider-Independent Repository Architecture

Before connecting Supabase, refactor `StoreContext` to depend on an async `ContentRepository` interface:

```typescript
export interface ContentRepository {
  loadSnapshot(): Promise<CmsState>;
  savePackageDraft(pkg: HolidayPackage): Promise<void>;
  publishPackage(id: string): Promise<void>;
  archivePackage(id: string): Promise<void>;
  saveCampaignDraft(camp: HeroCampaign): Promise<void>;
  saveHomepageLayout(sections: HomepageSection[]): Promise<void>;
  saveServicePage(srv: TravelServicePage): Promise<void>;
  saveNavigation(items: NavMenuItem[]): Promise<void>;
  saveSettings(settings: SiteSettings): Promise<void>;
  submitInquiry(inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>): Promise<InquiryRecord>;
}
```

- **Phase A (Local)**: `LocalStorageRepository` implements `ContentRepository` with `schemaVersion: 2`, deep-merge seed hydration, and dual `draft` / `published` maps.
- **Phase B (Supabase)**: `SupabaseRepository` implements the exact same interface with zero changes to React screen components.

## 4. Target Supabase Schema Mapping

| App Entity | Supabase Table | Key Columns & Notes |
| --- | --- | --- |
| `HolidayPackage` | `holiday_packages` | `id (uuid)`, `slug (unique)`, `status`, `is_cruise`, `is_archived`, `show_price`, `draft_payload (jsonb)`, `published_payload (jsonb)`, `updated_at` |
| `HeroCampaign` | `hero_campaigns` | `id`, `name`, `enabled`, `priority`, `start_date`, `end_date`, `status`, `draft_payload (jsonb)`, `published_payload (jsonb)` |
| `HomepageSection` | `homepage_sections` | `id`, `section_key`, `sort_order`, `visible`, `max_items`, `draft_payload (jsonb)`, `published_payload (jsonb)` |
| `TravelServicePage` | `service_pages` | `id`, `slug (unique)`, `page_active`, `show_in_header`, `show_on_homepage`, `draft_payload (jsonb)`, `published_payload (jsonb)` |
| `DestinationGuide` | `destinations` | `id`, `slug (unique)`, `region`, `is_top_city`, `top_city_order`, `status`, `draft_payload (jsonb)`, `published_payload (jsonb)` |
| `NavMenuItem` | `navigation_items` | `id`, `sort_order`, `label`, `path`, `visible`, `is_seasonal` |
| `MediaAsset` | `media_assets` + Storage bucket `travel-media` | `id`, `title`, `storage_path`, `public_url`, `category`, `dimensions`, `alt_text` |
| `SiteSettings` | `site_settings` | `id = 'default'`, `draft_payload (jsonb)`, `published_payload (jsonb)`, `last_published_at` |
| `InquiryRecord` | `customer_inquiries` | `id`, `type`, `subject`, `full_name`, `email`, `phone`, `travelers`, `travel_date`, `notes`, `created_at` |

### Row-Level Security (RLS) & Auth Plan

- **Public Visitors (`anon`)**: `SELECT` only on `published_payload` views/columns where `status = 'Published'` and `is_archived = false`; `INSERT` only on `customer_inquiries`.
- **CMS Administrators (`authenticated` + `admin` role claim / `cms_admins` table)**: Full `SELECT` / `INSERT` / `UPDATE` / `DELETE` across draft tables and `travel-media` Storage bucket, replacing the current demo-only sidebar profile.
