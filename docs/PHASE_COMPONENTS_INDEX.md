# Phase Management - New Components Index

All new components for enhanced phase and lot management functionality.

## 📦 Component Files

### 1. AutoDetectPanel
**Location:** `src/components/phases/AutoDetectPanel.tsx`

**Purpose:** AI-powered lot boundary detection from site plan images

**Features:**
- Detection method selection (YOLO vs line detection)
- Confidence threshold control (50-95%)
- OCR for lot number extraction
- Boundary detection toggle
- Grid mode for uniform lots
- Minimum area threshold
- Auto-save option
- Progress tracking (idle → detecting → review → complete)
- Detection statistics display

**Props:**
```typescript
interface AutoDetectPanelProps {
  communityId: string | number;
  phaseId: string | number;
  onDetectionComplete?: () => void;
}
```

**Usage:**
```tsx
<AutoDetectPanel
  communityId={communityId}
  phaseId={phaseId}
  onDetectionComplete={() => queryClient.invalidateQueries(['lots'])}
/>
```

---

### 2. LotsList
**Location:** `src/components/phases/LotsList.tsx`

**Purpose:** Sidebar lot management with multi-select and bulk operations

**Features:**
- Multi-select with checkboxes
- Select all / deselect all
- Bulk actions toolbar (visible when items selected)
- Lot cards with full details
- Status badges (color-coded)
- Individual edit/delete buttons
- Empty state handling
- Click cards to view details

**Props:**
```typescript
interface LotsListProps {
  lots: Lot[];
  onEditLot: (lot: Lot) => void;
  onDeleteLot: (lotId: number) => void;
  onBatchStatusUpdate: (lotIds: number[]) => void;
  onBatchDelete: (lotIds: number[]) => void;
  isLoading?: boolean;
}
```

**Usage:**
```tsx
<LotsList
  lots={lots}
  onEditLot={(lot) => handleEdit(lot)}
  onDeleteLot={(id) => handleDelete(id)}
  onBatchStatusUpdate={(ids) => setShowBatchModal(true)}
  onBatchDelete={(ids) => handleBatchDelete(ids)}
/>
```

---

### 3. BatchStatusModal
**Location:** `src/components/phases/BatchStatusModal.tsx`

**Purpose:** Bulk status updates for multiple lots

**Features:**
- Radio button status selection
- All 5 statuses supported (available, reserved, sold, unavailable, on_hold)
- Conditional customer name field (for reserved/sold)
- Notes field
- Error handling
- Loading states
- Automatic query invalidation

**Props:**
```typescript
interface BatchStatusModalProps {
  lotNumbers: number[];
  onClose: () => void;
  communityId: string | number;
  phaseId: string | number;
}
```

**Usage:**
```tsx
{showBatchModal && (
  <BatchStatusModal
    lotNumbers={selectedLotIds}
    onClose={() => setShowBatchModal(false)}
    communityId={communityId}
    phaseId={phaseId}
  />
)}
```

---

### 4. FilterPanel
**Location:** `src/components/phases/FilterPanel.tsx`

**Purpose:** Advanced multi-criteria filtering for lots

**Features:**
- Collapsible panel
- Active filter count badge
- 9 filter criteria:
  - Status (dropdown)
  - Lot number (text search)
  - Builder (dropdown or text)
  - Price range (min/max)
  - Square footage range (min/max)
  - Bedrooms (dropdown)
  - Bathrooms (dropdown)
- Clear all filters button
- Responsive 3-column grid

**Props:**
```typescript
interface FilterPanelProps {
  filters: FilterParams;
  onFiltersChange: (filters: FilterParams) => void;
  onClearFilters: () => void;
  builders?: string[];
}
```

**Usage:**
```tsx
<FilterPanel
  filters={filters}
  onFiltersChange={setFilters}
  onClearFilters={() => setFilters({})}
  builders={uniqueBuilders}
/>
```

---

### 5. LotHistoryPanel
**Location:** `src/components/phases/LotHistoryPanel.tsx`

**Purpose:** Display lot status change history

**Features:**
- Automatic data fetching with React Query
- Chronological list (newest first)
- Shows status transitions with arrows
- Changed by (user/admin name)
- Change reason/notes
- Formatted timestamps
- Color-coded statuses
- Loading and empty states

**Props:**
```typescript
interface LotHistoryPanelProps {
  communityId: string | number;
  phaseId: string | number;
  lotId: number;
}
```

**Usage:**
```tsx
<LotHistoryPanel
  communityId={communityId}
  phaseId={phaseId}
  lotId={selectedLot.id}
/>
```

---

### 6. PhaseExportButton
**Location:** `src/components/phases/PhaseExportButton.tsx`

**Purpose:** Export phase and lot data

**Features:**
- Dropdown menu with format options
- JSON export (full phase + lots data)
- CSV export (lots table with all fields)
- Client-side export (no backend required)
- Automatic file download
- Proper escaping for CSV

**Props:**
```typescript
interface PhaseExportButtonProps {
  phase: Phase;
  lots: Lot[];
}
```

**Usage:**
```tsx
<PhaseExportButton phase={selectedPhase} lots={lots} />
```

---

### 7. PhaseStatistics
**Location:** `src/components/phases/PhaseStatistics.tsx`

**Purpose:** Visual dashboard of phase metrics

**Features:**
- 6-8 metric cards (depending on data)
- Total lots
- Available (green) with percentage
- Reserved (yellow) with percentage
- Sold (blue) with percentage
- Average price (purple)
- Total value (gold) with sold value
- Unavailable (gray) - if any
- On hold (orange) - if any
- Responsive grid (2-6 columns)
- Icons for each metric

**Props:**
```typescript
interface PhaseStatisticsProps {
  phase: Phase;
  lots: Lot[];
}
```

**Usage:**
```tsx
<PhaseStatistics phase={selectedPhase} lots={lots} />
```

---

## 🔧 Supporting Types & Services

### Types Added (`src/types/phases.ts`)
```typescript
export interface LotHistory {
  id: number;
  lot_id: number;
  old_status?: LotStatus;
  new_status: LotStatus;
  changed_by?: string;
  change_reason?: string;
  changed_at: string;
}

export interface FilterParams {
  status?: LotStatus;
  lotNumber?: string;
  builder?: string;
  priceMin?: number;
  priceMax?: number;
  sqftMin?: number;
  sqftMax?: number;
  bedrooms?: number;
  bathrooms?: number;
}
```

### Service Methods Added (`src/services/api/phases.service.ts`)
```typescript
// Get lot status history
async getLotHistory(
  communityId: string | number,
  phaseId: string | number,
  lotId: number
): Promise<LotHistory[]>

// Existing methods used:
bulkUpdateLotStatus(communityId, phaseId, updates)
bulkCreateLots(communityId, phaseId, lots)
autoDetectLots(communityId, phaseId, params)
uploadPhaseMap(communityId, phaseId, file)
```

---

## 📋 Backend Endpoints Used

These components use the following backend API endpoints:

### Lot History
- `GET /communities/{id}/phases/{id}/lots/{id}/history`
  - Returns: `LotStatusHistoryOut[]`
  - Automatically tracked on all status changes

### Bulk Operations
- `PATCH /communities/{id}/phases/{id}/lots/bulk-status`
  - Body: `{ updates: Array<{ lotNumber, status }> }`
  - Returns: Updated lots

### Auto-Detection
- `POST /communities/{id}/phases/{id}/upload-map`
  - Body: FormData with file
  - Returns: Upload confirmation with URL

- `POST /communities/{id}/phases/{id}/detect-lots`
  - Body: `{ detection_method, min_confidence, auto_save }`
  - Returns: Detected lots with boundaries

---

## 🎨 Design System

All components use the Artitec design system:

**Colors:**
- Primary: `artitec-gold` (#D4AF37)
- Text: `artitec-bronze` (dark gold)
- Success: `green-500`
- Warning: `yellow-500`
- Info: `blue-500`
- Error: `red-500`

**Status Colors:**
- Available: Green
- Reserved: Yellow
- Sold: Blue
- Unavailable: Gray
- On Hold: Orange

**Spacing:** Tailwind default scale
**Typography:** Inter font family
**Icons:** Lucide React

---

## 🚀 Quick Start

1. Import components you need
2. Add required state variables
3. Add handlers for callbacks
4. Place components in your layout
5. Test functionality

See `PHASE_INTEGRATION_GUIDE.md` for detailed integration steps!
