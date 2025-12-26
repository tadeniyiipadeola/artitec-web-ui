# Missing Features Implementation Plan

Based on comprehensive comparison with phase-map-digitizer, here are all missing features that need to be implemented.

---

## PRIORITY 1: Critical Backend ML Services

### 1. OCR Service (Tesseract Integration)
**File:** `services/ocr_service.py`
**Purpose:** Extract lot numbers from images using Tesseract OCR
**Dependencies:** `pytesseract`, `Pillow`
**Features:**
- Image preprocessing (bilateral filter, adaptive thresholding)
- Confidence-based filtering
- Pattern matching for lot numbers (LOT-xx, A-12, etc.)
- Bounding box tracking

### 2. Line-Based Detector
**File:** `services/line_lot_detector.py`
**Purpose:** Detect lot boundaries using line detection (fallback when YOLO unavailable)
**Dependencies:** `opencv-python`, `scipy`
**Features:**
- Hough Line Transform
- Polygon formation from intersecting lines
- 4-8 sided polygon filtering
- Text region filtering

### 3. Boundary Detection Service
**File:** `services/boundary_detection.py`
**Purpose:** Detect lot boundaries using edge detection
**Dependencies:** `opencv-python`, `scikit-image`
**Features:**
- Canny edge detection
- Contour extraction
- Area filtering
- Polygon approximation
- Grid-based detection option

### 4. Auto Detection Service
**File:** `services/auto_detect.py`
**Purpose:** Combine OCR + boundary detection
**Features:**
- OCR lot number extraction
- Boundary detection
- Match lot numbers to boundaries
- Handle unmatched boundaries

### 5. YOLOv8 Detector (Optional - High Priority)
**File:** `services/yolo_lot_detector.py`
**Purpose:** High-accuracy lot detection (95%+)
**Dependencies:** `ultralytics`, `torch`, `PyMuPDF`
**Features:**
- YOLOv8 segmentation model
- PDF support (300 DPI conversion)
- Confidence filtering
- Apple Silicon (MPS) support
- Custom model training

### 6. ML Supervised Learning Detector
**File:** `services/ml_lot_detector.py`
**Purpose:** Learn from user corrections
**Dependencies:** `scikit-learn`, `joblib`
**Features:**
- RandomForest classifier
- Road detection (grey color segmentation)
- Feature extraction (area, perimeter, circularity, etc.)
- Training data persistence
- Auto-retraining when threshold reached

### 7. Few-Shot Learning Detector
**File:** `services/few_shot_detector.py`
**Purpose:** Learn from 2 example lots
**Dependencies:** `scikit-learn`, `numpy`
**Features:**
- Pattern-based detection
- Cosine similarity matching
- Feature extraction and normalization
- Pattern persistence

### 8. Batch Processor
**File:** `services/batch_processor.py`
**Purpose:** Multi-threaded batch processing
**Dependencies:** `concurrent.futures`
**Features:**
- ThreadPoolExecutor (configurable workers)
- Progress callbacks
- Summary statistics
- Error handling per phase map

---

## PRIORITY 2: Backend API Endpoints

### ML Endpoints (New Router)
**File:** `routes/ml.py`

```python
POST   /ml/{phase_id}/ml-detect          - ML model detection
POST   /ml/feedback                      - Submit training feedback
POST   /ml/train                         - Manual model retraining
GET    /ml/stats                         - ML model statistics

POST   /ml/few-shot/train                - Train few-shot from examples
POST   /ml/few-shot/{phase_id}/detect   - Detect using few-shot
GET    /ml/few-shot/patterns             - List saved patterns
DELETE /ml/few-shot/patterns/{name}     - Delete pattern
```

### Enhanced Phase Endpoints
```python
POST   /communities/{id}/phases/{id}/auto-detect-grid  - Grid detection
POST   /communities/{id}/phases/batch/auto-detect      - Batch processing
GET    /communities/{id}/phases/{id}/export            - Full export
```

---

## PRIORITY 3: Frontend Components

### 1. FewShotTrainingPanel Component
**File:** `src/components/phases/FewShotTrainingPanel.tsx`
**Purpose:** 4-step AI training workflow
**Features:**
- Step 1: Draw 2 example lots (auto-detects when ready)
- Step 2: Auto-train model from examples
- Step 3: Detect similar lots across phase
- Step 4: Review and submit feedback
- Progress indicators for each step
- Similarity threshold slider
- Pattern name input
- Save pattern option

### 2. Builder Management Components

#### BuildersPage.tsx
**File:** `src/app/(all_pages)/homefeed/profiles/builders/page.tsx`
**Features:**
- Grid layout of builder cards
- Builder info: name, ID, color swatch, contact
- Create/edit/delete builders
- Verified badge display
- Navigate to builder profile

#### BuilderProfilePage.tsx
**File:** `src/app/(all_pages)/homefeed/profiles/builders/[id]/page.tsx`
**Features:**
- Builder details with avatar
- Statistics (total/available/reserved/sold lots)
- Assigned lots table
- Edit/delete builder actions

### 3. Enhanced Components

#### Enhanced LotDetailModal
**Updates:** Add builder assignment dropdown with color preview

#### Enhanced LotForm
**Updates:** Add builder assignment field

#### Enhanced PhaseMapCanvas
**Updates:** Color lots by builder color (not just status)

---

## PRIORITY 4: Backend Dependencies

### Add to requirements.txt
```
# OCR
pytesseract==0.3.13

# Image Processing (already have some)
opencv-python==4.10.0.84  # ✅ Already added
pdf2image==1.17.0
scipy==1.16.3
scikit-image==0.25.2

# Machine Learning
scikit-learn==1.5.2
joblib==1.4.2

# Optional YOLO (separate file)
ultralytics>=8.0.0
PyMuPDF>=1.23.0
torch>=2.0.0
torchvision>=0.15.0
```

---

## PRIORITY 5: Database & Schema Updates

### Builder Table Enhancements
Already exists in Artitec backend - verify columns:
- ✅ builder_id (BLD-xxx format)
- ✅ name
- ✅ color (hex code)
- ✅ contact info
- ✅ verified status

### ML Training Data Storage
**New Tables Needed:**
- `ml_training_data` - Store user corrections
- `few_shot_patterns` - Store learned patterns

---

## IMPLEMENTATION ORDER

### Phase 1: Core Detection (Week 1)
1. ✅ Boundary detection service
2. ✅ Line-based detector
3. ✅ Auto-detect service (OCR + boundaries)
4. ✅ Update detect-lots endpoint to use new services

### Phase 2: ML Foundation (Week 2)
1. ✅ OCR service integration
2. ✅ ML supervised learning detector
3. ✅ ML API endpoints
4. ✅ Training feedback loop

### Phase 3: Few-Shot Learning (Week 3)
1. ✅ Few-shot detector service
2. ✅ Few-shot API endpoints
3. ✅ FewShotTrainingPanel frontend component
4. ✅ Integration with phase page

### Phase 4: YOLO (Optional - Week 4)
1. ✅ YOLOv8 setup and testing
2. ✅ PDF processing support
3. ✅ Model training pipeline
4. ✅ Integration with detection endpoint

### Phase 5: Builder Features (Week 5)
1. ✅ Builder management pages
2. ✅ Builder assignment in lot forms
3. ✅ Builder color-coded canvas
4. ✅ Builder statistics

### Phase 6: Batch Processing (Week 6)
1. ✅ Batch processor service
2. ✅ Batch API endpoint
3. ✅ Frontend batch processing UI

---

## TESTING CHECKLIST

- [ ] OCR extracts lot numbers correctly
- [ ] Line detection finds boundaries
- [ ] Auto-detect combines OCR + boundaries
- [ ] ML model trains from feedback
- [ ] Few-shot learns from 2 examples
- [ ] YOLO detection achieves 95%+ accuracy
- [ ] PDF uploads convert correctly
- [ ] Builder assignment works
- [ ] Builder colors display on canvas
- [ ] Batch processing completes successfully

---

## ESTIMATED EFFORT

- **Core Detection:** 40 hours
- **ML Foundation:** 60 hours
- **Few-Shot Learning:** 40 hours
- **YOLO (Optional):** 60 hours
- **Builder Features:** 30 hours
- **Batch Processing:** 20 hours

**Total:** 250 hours (6-7 weeks full-time)

---

## CURRENT STATUS

✅ **Completed:**
- AutoDetectPanel (basic)
- LotsList with multi-select
- BatchStatusModal
- FilterPanel
- LotHistoryPanel
- PhaseExportButton
- PhaseStatistics
- Basic lot detection endpoint

❌ **Not Started:**
- All ML/AI services
- ML API endpoints
- FewShotTrainingPanel
- Builder management pages
- Enhanced lot/builder integration
- YOLO detection
- PDF support
- Batch processing

⚠️ **Partially Complete:**
- AutoDetectPanel (missing ML training features)
- PhaseMapCanvas (missing builder colors)
