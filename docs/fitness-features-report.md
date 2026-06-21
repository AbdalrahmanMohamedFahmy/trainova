# Fitness Features Available From Current Swagger

## 1. Available Fitness APIs

### Exercise Management (Full CRUD)
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/Exercises` | ✅ Page + hooks |
| POST | `/api/Exercises` | ✅ Form + dialog |
| PUT | `/api/Exercises/{id}` | ✅ Form + dialog |
| DELETE | `/api/Exercises/{id}` | ✅ Confirm dialog |

**Filters:** `ExerciseCatagory`, `Search`, `Page`, `PageSize`, `SortBy`, `SortDir`

### Training Sessions (Full CRUD)
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/TrainingSession` | ✅ Page + hooks |
| POST | `/api/TrainingSession` | ✅ Form + dialog |
| PUT | `/api/TrainingSession/{id}` | ✅ Form + dialog |
| DELETE | `/api/TrainingSession/{id}` | ✅ Confirm dialog |

**Filters:** `from`, `to`, `playerId`

### Session Exercises (Junction CRUD)
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/FitnessSessionExercises/session/{sessionId}` | ✅ Hook |
| GET | `/api/FitnessSessionExercises/exercise/{exerciseId}` | ✅ Hook |
| POST | `/api/FitnessSessionExercises` | ✅ Hook |
| PUT | `/api/FitnessSessionExercises/{id}` | ✅ Hook |
| DELETE | `/api/FitnessSessionExercises/{id}` | ✅ Hook |

### Physical Capacity Tests
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/PhysicalCapacityTests/{playerId}` | ✅ Hook |
| GET | `/api/PhysicalCapacityTests/CapacityOverTime` | ✅ Hook |
| GET | `/api/PhysicalCapacityTests/{playerId}/PlayerFitnessMetric` | ✅ Hook |
| POST | `/api/PhysicalCapacityTests` | ✅ Hook |
| DELETE | `/api/PhysicalCapacityTests/{id}` | ✅ Hook |

### Session Movements / Load Tracking
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/SessionMovements/{playerId}/PlayerLoadVsCapacityTimeline` | ✅ Hook |
| POST | `/api/SessionMovements` | ✅ Hook |
| PUT | `/api/SessionMovements/{id}` | ✅ Hook |
| DELETE | `/api/SessionMovements/{id}` | ✅ Hook |

### Training Plans / Programs
| Method | Route | Built? |
|--------|-------|--------|
| POST | `/api/Plan` | ✅ Hook |
| PUT | `/api/Plan/{id}` | ✅ Hook |
| DELETE | `/api/Plan/{id}` | ✅ Hook |
| **GET** | `/api/Plan` | ❌ **Missing** |
| **GET** | `/api/Plan/{id}` | ❌ **Missing** |

### Player Profiles
| Method | Route | Built? |
|--------|-------|--------|
| GET | `/api/Profile` | ✅ (from medical) |
| GET | `/api/Profile/MedicalAnalytics` | ✅ (from medical) |
| GET | `/api/Profile/FitnessAnalytics` | ❌ **Not yet used** |

### Injury / Recovery (Medical)
| Method | Route | Built? |
|--------|-------|--------|
| Injury CRUD | `/api/Injury` | ✅ Full |
| PlayerInjury | `/api/PlayerInjury` | ✅ Partial |
| RecoveryPlanPhases | `/api/RecoveryPlanPhases` | ✅ Full |

### Access Control & Attendance
| Method | Route | Built? |
|--------|-------|--------|
| AccessPolicy CRUD | `/api/AccessPolicy` | ❌ Not built |
| UserAccessPolicy CRUD | `/api/UserAccessPolicy` | ❌ Not built |

---

## 2. Recommended Frontend Pages

### Page: Exercise Library
**Business Purpose:** Browse, search, create, edit, and delete exercises in the library.
**Endpoints Used:** `GET/POST/PUT/DELETE /api/Exercises`
**Status: ✅ BUILT**

### Page: Training Plans (Sessions List)
**Business Purpose:** Schedule training sessions, filter by state, manage session exercises.
**Endpoints Used:** `GET/POST/PUT/DELETE /api/TrainingSession`, `GET /api/FitnessSessionExercises/session/{sessionId}`
**Status: ✅ BUILT**

### Page: Training Plan Builder / Session Detail
**Business Purpose:** View a single session, add/remove exercises, configure per-exercise intensity/sets/reps.
**Endpoints Used:**
- `GET /api/TrainingSession` with `playerId` filter or a session detail endpoint (but no `/{id}` GET exists)
- `GET /api/FitnessSessionExercises/session/{sessionId}`
- `POST/DELETE /api/FitnessSessionExercises`
- `GET /api/Exercises` (to pick exercises from)
**Status: 🟡 PARTIALLY SUPPORTED**
**Gap:** No `GET /api/TrainingSession/{id}` — need to use list + filter client-side.

### Page: Fitness Dashboard
**Business Purpose:** Overview of squad fitness with metrics, load monitoring, recent test results.
**Endpoints Used:**
- `GET /api/Profile/FitnessAnalytics` — aggregate squad fitness data
- `GET /api/TrainingSession` — upcoming/recent sessions
- `GET /api/PhysicalCapacityTests/{playerId}` — recent test data per player (but needs a squad-level aggregate endpoint which doesn't exist)
- `GET /api/SessionMovements/{playerId}/PlayerLoadVsCapacityTimeline` — per-player load
**Status: 🟡 PARTIALLY SUPPORTED**
**Gap:** No squad-level fitness aggregation endpoint. `FitnessAnalytics` may fill this gap but its response shape is undocumented.

### Page: Squad Fitness
**Business Purpose:** View all players' fitness metrics in a table/grid, compare test results.
**Endpoints Used:**
- `GET /api/Profile` — get all active players
- `GET /api/PhysicalCapacityTests/{playerId}` — per-player (would need N+1 calls)
- `GET /api/PhysicalCapacityTests/{playerId}/PlayerFitnessMetric` — per-player
**Status: 🟡 PARTIALLY SUPPORTED**
**Gap:** No batch endpoint to get fitness metrics for ALL players in one call. Would require N+1 requests or a future squad endpoint.

### Page: Player Fitness Profile
**Business Purpose:** Single-player view with capacity test history, fitness metrics, load vs capacity chart.
**Endpoints Used:**
- `GET /api/PhysicalCapacityTests/{playerId}`
- `GET /api/PhysicalCapacityTests/CapacityOverTime`
- `GET /api/PhysicalCapacityTests/{playerId}/PlayerFitnessMetric`
- `GET /api/SessionMovements/{playerId}/PlayerLoadVsCapacityTimeline`
- `GET /api/Profile` with `playerId` filter
**Status: ✅ FULLY SUPPORTED**

### Page: Physical Capacity Test Form
**Business Purpose:** Record a new fitness test result for a player (VO2 max, sprints, CMJ, etc.)
**Endpoints Used:** `POST /api/PhysicalCapacityTests`
**Status: ✅ FULLY SUPPORTED** (hook exists, UI not built yet)

### Page: Rehab Programs
**Business Purpose:** Manage recovery plan phases for injured players.
**Endpoints Used:** `GET/POST/PUT/DELETE /api/RecoveryPlanPhases`, `PATCH /api/RecoveryPlanPhases/{playerInjuryId}/Resort`
**Status: ✅ FULLY SUPPORTED** (hooks exist, UI not built yet)

### Page: Player Load Timeline
**Business Purpose:** Visualize player load vs capacity over time with acute:chronic ratio.
**Endpoints Used:** `GET /api/SessionMovements/{playerId}/PlayerLoadVsCapacityTimeline`
**Status: ✅ FULLY SUPPORTED** (hook exists, UI not built yet)

---

## 3. Feature Completeness Assessment

| Feature Module | Endpoints | Frontend Status | Completeness |
|---|---|---|---|
| **Exercise Management** | 4/4 CRUD | ✅ Built | **100%** |
| **Training Session Mgmt** | 4/4 CRUD + exercises | ✅ Built | **100%** |
| **Session Exercise Builder** | 5/5 CRUD | 🟡 Hooks built | **60%** (page pending) |
| **Player Fitness Profile** | 5 endpoints | ❌ Not built | **20%** (hooks only) |
| **Fitness Dashboard** | Multiple | ❌ Not built | **10%** |
| **Squad Fitness Overview** | Profile + tests | ❌ Not built | **10%** |
| **Physical Capacity Testing** | 5/5 CRUD + analytics | ❌ Not built | **20%** (hooks only) |
| **Player Load Monitoring** | 4/4 CRUD + timeline | ❌ Not built | **20%** (hooks only) |
| **Recovery/Rehab Programs** | 5/5 CRUD + resort | ❌ Not built | **25%** (hooks only) |
| **Injury Management (Medical)** | Full CRUD | ✅ Built | **100%** |
| **Training Programs (Plan)** | 3/5 (missing GET) | ❌ Not built | **15%** |
| **Access Control** | Full CRUD | ❌ Not built | **0%** |
| **Attendance Tracking** | Full CRUD | ❌ Not built | **0%** |

---

## 4. Missing Backend Endpoints

| Missing Endpoint | Impact | Workaround |
|---|---|---|
| `GET /api/TrainingSession/{id}` | Cannot fetch single session details | Filter full list client-side |
| `GET /api/Plan` | Cannot list training programs | — |
| `GET /api/Plan/{id}` | Cannot view single plan | — |
| `GET /api/PhysicalCapacityTests` (no playerId) | Cannot get squad-wide test data | N+1 per player |
| `GET /api/SessionMovements` (no playerId) | Cannot get squad-wide load data | N+1 per player |
| `GET /api/Exercises/{id}` | Cannot fetch single exercise | Filter full list client-side |
| `GET /api/FitnessSessionExercises` (no filter) | Cannot list all links | — |
| No response schemas in spec | Unknown response shapes | Must inspect at runtime |

---

## 5. Priority Order for Implementation (Highest ROI First)

### Phase 1 — Complete pages with existing hooks (1-2 days)
| # | Page | Why |
|---|---|---|
| 1 | **Fitness Dashboard** | Landing page, high visibility, uses `Profile/FitnessAnalytics` |
| 2 | **Squad Fitness** | List all players with fitness status, uses `Profile` + capacity data |
| 3 | **Player Fitness Profile** | Per-player detail with tests, metrics, load timeline |

### Phase 2 — Pages needing moderate UI work (2-3 days)
| # | Page | Why |
|---|---|---|
| 4 | **Physical Capacity Test Form** | Record new test results for a player |
| 5 | **Session Detail / Exercise Builder** | Add/remove exercises from a training session |
| 6 | **Player Load Timeline** | Visualize acute:chronic workload ratio |

### Phase 3 — Niche features (1-2 days)
| # | Page | Why |
|---|---|---|
| 7 | **Rehab Programs** | Manage recovery plan phases (connects Medical → Fitness) |
| 8 | **Training Programs (Plan)** | High-level program management (requires Plan GET) |

### Phase 4 — Supporting infrastructure (as needed)
| # | Page | Why |
|---|---|---|
| 9 | **Access Policy Management** | Admin feature for session access control |
| 10 | **Attendance Tracking** | Mark player attendance for sessions |
