# Builder Scraper Architecture - Reusable Design

## Overview
The builder scraper frontend is now **completely generic and reusable** across all builders. The same UI components work for Perry Homes, Lennar, Toll Brothers, or any future builder.

## How It Works

### 1. Generic Service Layer
**File**: `src/services/builder-scraper.service.ts`

The service is builder-agnostic and constructs API URLs dynamically:

```typescript
// Create a service for any builder
const service = createBuilderScraperService('perry-homes');
const service = createBuilderScraperService('lennar');
const service = createBuilderScraperService('toll-brothers');

// All methods work the same way
await service.getHierarchy();
await service.syncAll();
await service.syncState('texas');
```

**API Pattern**: `/v1/scrapers/{builder-name}/...`

### 2. Generic UI Components
**Folder**: `src/components/scrapers/builder/`

Components accept the builder name and service as props:

```tsx
<HierarchyTree
  builderName="perry-homes"  // or "lennar", "toll-brothers"
  scraperService={scraperService}
  onSyncAll={handleSyncAll}
  onSyncState={handleSyncState}
  onSyncCity={handleSyncCity}
/>

<SyncModal
  scraperService={scraperService}
  syncRunId={syncRunId}
  syncType="state"
  syncTarget="Texas"
/>
```

### 3. Page Integration
**File**: `src/app/(all_pages)/developer/scrapers/[name]/page.tsx`

The page automatically detects the builder from the URL:

```tsx
// URL: /developer/scrapers/perry-homes
// URL: /developer/scrapers/lennar
// URL: /developer/scrapers/toll-brothers

const scraperName = params.name; // "perry-homes", "lennar", etc.
const scraperService = useMemo(() =>
  createBuilderScraperService(scraperName),
  [scraperName]
);
```

## Adding a New Builder (e.g., Lennar)

### Backend (Python)
1. Create scraper script:
   ```
   src/collection/lennar_sync_scraper.py
   ```

2. Create API routes:
   ```
   routes/scrapers/lennar.py
   ```

3. Register routes in `src/app.py`:
   ```python
   from routes.scrapers.lennar import router as lennar_scraper_router
   app.include_router(lennar_scraper_router, prefix="/v1", tags=["Web Scrapers"])
   ```

4. Ensure routes follow the pattern:
   ```
   GET  /v1/scrapers/lennar/hierarchy
   POST /v1/scrapers/lennar/sync/all
   POST /v1/scrapers/lennar/sync/state/{slug}
   POST /v1/scrapers/lennar/sync/city/{slug}/{city}
   POST /v1/scrapers/lennar/sync/community/{id}
   GET  /v1/scrapers/lennar/sync-runs/{id}/progress
   GET  /v1/scrapers/lennar/communities/{id}/history
   GET  /v1/scrapers/lennar/stats
   ```

### Frontend (Zero Changes Required!)
**No code changes needed** - just navigate to:
```
http://localhost:3000/developer/scrapers/lennar
```

The same components automatically work:
- ✅ Hierarchy tree loads from `/v1/scrapers/lennar/hierarchy`
- ✅ Sync buttons call `/v1/scrapers/lennar/sync/*`
- ✅ Progress tracking works
- ✅ History viewing works

## File Structure

```
Frontend:
├── src/services/builder-scraper.service.ts    (Generic service)
├── src/components/scrapers/builder/
│   ├── HierarchyTree.tsx                      (Generic tree)
│   ├── SyncModal.tsx                          (Generic modal)
│   └── index.ts
└── src/app/(all_pages)/developer/scrapers/[name]/page.tsx

Backend:
├── routes/scrapers/
│   ├── perry_homes.py                         (Perry Homes endpoints)
│   ├── lennar.py                              (Lennar endpoints)
│   └── toll_brothers.py                       (Toll Brothers endpoints)
├── src/collection/
│   ├── perry_homes_sync_scraper.py
│   ├── lennar_sync_scraper.py
│   └── toll_brothers_sync_scraper.py
└── src/app.py                                 (Register all routes)
```

## Supported Builders (Out of the Box)

The service file exports pre-configured instances:

```typescript
import {
  perryHomesScraperService,
  lennarScraperService,
  tollBrothersScraperService
} from '@/services/builder-scraper.service';

// Or create dynamically for any builder
const service = createBuilderScraperService('kb-homes');
```

## Benefits

1. **No Frontend Duplication**: Write once, use for all builders
2. **Consistent UX**: Same interface for all builders
3. **Easy Testing**: Test one builder, confidence in all
4. **Fast Onboarding**: Add new builder in minutes
5. **Maintainability**: Bug fixes apply to all builders

## What's Different Per Builder?

**Backend Only**:
- Scraping logic (website structure differs)
- Data extraction rules
- Field mappings
- Validation logic

**Frontend**: Nothing! Same components, same UX.

## Example URLs

```
Perry Homes:   http://localhost:3000/developer/scrapers/perry-homes
Lennar:        http://localhost:3000/developer/scrapers/lennar
Toll Brothers: http://localhost:3000/developer/scrapers/toll-brothers
KB Homes:      http://localhost:3000/developer/scrapers/kb-homes
```

All automatically work with the same hierarchical tree, sync buttons, progress tracking, and history views.
