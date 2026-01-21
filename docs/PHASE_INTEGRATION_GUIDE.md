# Phase Management Integration Guide

This guide shows how to integrate all the new components into the phase management page.

## Components to Import

Add these imports at the top of `src/app/(all_pages)/homefeed/profiles/community/[id]/admin/phase/page.tsx`:

```typescript
// New component imports
import { PhaseStatistics } from '@/components/phases/PhaseStatistics';
import { FilterPanel, FilterParams } from '@/components/phases/FilterPanel';
import { AutoDetectPanel } from '@/components/phases/AutoDetectPanel';
import { LotsList } from '@/components/phases/LotsList';
import { BatchStatusModal } from '@/components/phases/BatchStatusModal';
import { PhaseExportButton } from '@/components/phases/PhaseExportButton';
import { LotHistoryPanel } from '@/components/phases/LotHistoryPanel';
```

## State to Add

Add these state variables after the existing state declarations:

```typescript
// Multi-select and batch operations
const [selectedLotIds, setSelectedLotIds] = useState<Set<number>>(new Set());
const [showBatchModal, setShowBatchModal] = useState(false);

// Filtering
const [filters, setFilters] = useState<FilterParams>({});

// Filtered and sorted lots
const filteredLots = useMemo(() => {
  let result = [...lots];

  // Apply filters
  if (filters.status) {
    result = result.filter(lot => lot.status === filters.status);
  }
  if (filters.lotNumber) {
    result = result.filter(lot =>
      lot.lotNumber?.toLowerCase().includes(filters.lotNumber!.toLowerCase())
    );
  }
  if (filters.builder) {
    result = result.filter(lot =>
      lot.builder?.toLowerCase().includes(filters.builder!.toLowerCase())
    );
  }
  if (filters.priceMin) {
    result = result.filter(lot => {
      const price = typeof lot.price === 'string'
        ? parseFloat(lot.price.replace(/[^0-9.-]+/g, ''))
        : lot.price_numeric || 0;
      return price >= filters.priceMin!;
    });
  }
  if (filters.priceMax) {
    result = result.filter(lot => {
      const price = typeof lot.price === 'string'
        ? parseFloat(lot.price.replace(/[^0-9.-]+/g, ''))
        : lot.price_numeric || 0;
      return price <= filters.priceMax!;
    });
  }
  if (filters.sqftMin) {
    result = result.filter(lot => (lot.sqft || 0) >= filters.sqftMin!);
  }
  if (filters.sqftMax) {
    result = result.filter(lot => (lot.sqft || 0) <= filters.sqftMax!);
  }
  if (filters.bedrooms) {
    result = result.filter(lot => lot.bedrooms === filters.bedrooms);
  }
  if (filters.bathrooms) {
    result = result.filter(lot => lot.bathrooms === filters.bathrooms);
  }

  return result;
}, [lots, filters]);

// Get unique builders for filter
const uniqueBuilders = useMemo(() => {
  return Array.from(new Set(lots.map(lot => lot.builder).filter(Boolean)));
}, [lots]);
```

## Handlers to Add

Add these handler functions:

```typescript
// Batch operations handlers
const handleBatchStatusUpdate = (lotIds: number[]) => {
  setSelectedLotIds(new Set(lotIds));
  setShowBatchModal(true);
};

const handleBatchDelete = async (lotIds: number[]) => {
  if (!selectedPhaseId) return;

  try {
    // Delete each lot
    await Promise.all(
      lotIds.map(lotId =>
        phasesService.deleteLot(communityId, selectedPhaseId, lotId)
      )
    );

    // Refresh lots
    queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
    setSelectedLotIds(new Set());
  } catch (error) {
    console.error('Error deleting lots:', error);
    alert('Error deleting lots');
  }
};

const handleEditLot = (lot: Lot) => {
  setEditingLot(lot);
  setLotForm({
    builder: lot.builder,
    model: lot.model,
    status: lot.status,
    price: lot.price,
    sqft: lot.sqft,
    bedrooms: lot.bedrooms,
    bathrooms: lot.bathrooms,
    stories: lot.stories,
    garageSpaces: lot.garageSpaces,
    moveInDate: lot.moveInDate,
    notes: lot.notes,
  });
  setShowEditLotModal(true);
};

const handleDeleteLot = async (lotId: number) => {
  if (!selectedPhaseId) return;

  try {
    await phasesService.deleteLot(communityId, selectedPhaseId, lotId);
    queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
  } catch (error) {
    console.error('Error deleting lot:', error);
    alert('Error deleting lot');
  }
};

const handleClearFilters = () => {
  setFilters({});
};
```

## Layout Integration

### 1. Add Statistics After Phase Selector

After the phase selector section (around line 534), add:

```tsx
{/* Phase Statistics */}
{selectedPhase && lots.length > 0 && (
  <div className="mb-6">
    <PhaseStatistics phase={selectedPhase} lots={lots} />
  </div>
)}
```

### 2. Add Filter Panel

After statistics:

```tsx
{/* Filter Panel */}
{selectedPhase && lots.length > 0 && (
  <div className="mb-6">
    <FilterPanel
      filters={filters}
      onFiltersChange={setFilters}
      onClearFilters={handleClearFilters}
      builders={uniqueBuilders}
    />
  </div>
)}
```

### 3. Replace Auto-Detect Button with AutoDetectPanel

Replace the existing "Auto-Detect Lots" button (around line 545) with:

```tsx
{(selectedPhase.sitePlanImage || selectedPhase.sitePlanImageUrl || selectedPhase.site_plan_image_url) && (
  <div className="mb-4">
    <AutoDetectPanel
      communityId={communityId}
      phaseId={selectedPhaseId!}
      onDetectionComplete={() => {
        queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      }}
    />
  </div>
)}
```

### 4. Add Export Button in Toolbar

In the phase header toolbar (around line 598), add:

```tsx
<div className="flex items-center gap-2">
  <PhaseExportButton phase={selectedPhase} lots={filteredLots} />

  {/* Existing buttons */}
  <button
    onClick={() => setShowNewLotModal(true)}
    className="..."
  >
    Add New Lot
  </button>
</div>
```

### 5. Replace Table View with LotsList

Replace the existing table view implementation with a sidebar layout:

```tsx
{viewMode === 'table' && selectedPhase && (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* Main Content - Lots List */}
    <div className="lg:col-span-2">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <LotsList
          lots={filteredLots}
          onEditLot={handleEditLot}
          onDeleteLot={handleDeleteLot}
          onBatchStatusUpdate={handleBatchStatusUpdate}
          onBatchDelete={handleBatchDelete}
          isLoading={lotsLoading}
        />
      </div>
    </div>

    {/* Sidebar - Lot Details or Empty State */}
    <div className="lg:col-span-1">
      {selectedLot && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-6">
          <h3 className="text-lg font-bold mb-4">Lot Details</h3>

          {/* Lot info */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Lot Number</p>
              <p className="font-semibold">{selectedLot.lotNumber || selectedLot.number}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Builder</p>
              <p className="font-semibold">{selectedLot.builder}</p>
            </div>

            {/* Add more lot details as needed */}
          </div>

          {/* Lot History */}
          {selectedLot.id && (
            <div className="mt-6">
              <LotHistoryPanel
                communityId={communityId}
                phaseId={selectedPhaseId!}
                lotId={selectedLot.id}
              />
            </div>
          )}
        </div>
      )}
    </div>
  </div>
)}
```

### 6. Add BatchStatusModal

Add this modal at the end of the component, before the closing tag:

```tsx
{/* Batch Status Update Modal */}
{showBatchModal && selectedPhaseId && (
  <BatchStatusModal
    lotNumbers={Array.from(selectedLotIds)}
    onClose={() => {
      setShowBatchModal(false);
      setSelectedLotIds(new Set());
    }}
    communityId={communityId}
    phaseId={selectedPhaseId}
  />
)}
```

## Summary of Changes

1. ✅ **Statistics Dashboard** - Shows phase metrics at the top
2. ✅ **Advanced Filtering** - Collapsible filter panel with multiple criteria
3. ✅ **Auto-Detect Panel** - Enhanced AI lot detection UI
4. ✅ **Export Functionality** - Download phase data as JSON/CSV
5. ✅ **Lots List with Multi-Select** - Card-based view with bulk operations
6. ✅ **Batch Status Updates** - Update multiple lots at once
7. ✅ **Lot History** - View status change history
8. ✅ **Sidebar Layout** - Better organization with 2/3 + 1/3 grid

All components are now integrated and ready to use!
