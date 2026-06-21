# TRAINOVA — AI & Analytics + Technical Architecture

## Graduation Project Report — Section 4

---

## 7. AI & Analytics Capabilities

Trainova incorporates a range of analytical techniques that deliver football intelligence across multiple domains. While primarily powered by statistical methods rather than machine learning models, the analytical depth and integration of these techniques produces decision-support capabilities that would typically be associated with AI-powered sports analytics systems.

### 7.1 Performance Forecasting

**Method:** Linear regression analysis applied to historical performance scores, producing a predicted next-match score with confidence intervals. The regression model evaluates the fit quality through R-squared (proportion of variance explained) and assesses statistical significance via p-value. The direction of the regression slope determines the trend classification (improving, declining, stable).

**Business Value:** Enables proactive squad management. A coach seeing that a key player's forecasted score is declining can adjust training load, provide additional technical support, or plan for reduced minutes before the performance drop affects match results. At the squad level, aggregated forecasts inform rotation planning and workload distribution.

**Example Application:** Player A has a current season average of 7.2 but a forecasted next score of 6.5 with a declining trend and p-value < 0.05. The coach investigates potential causes — increased training load, accumulated match minutes, personal factors — and intervenes early by adjusting the player's training program or planning a rest week.

### 7.2 Injury Risk Assessment

**Method:** Multi-factor injury risk model combining three components: the acute:chronic workload ratio (comparing 7-day load against 28-day baseline), a fatigue index derived from recent training and match load accumulation, and historical injury pattern data. These factors are combined into a composite risk score on a 0-10 scale, translated into a risk level (low, moderate, high, critical).

**Business Value:** Reduces non-contact injuries — which account for approximately 30% of all football injuries — by providing early warnings with sufficient lead time for intervention. The earlier an elevated risk is identified, the more options the coaching staff have for mitigation through load adjustment, recovery focus, or rest periods.

**Example Application:** A player with an acute:chronic ratio exceeding 1.5 is at significantly elevated injury risk. The system flags this as a critical risk level, and the coaching staff can reduce the player's training load for 3-5 days to rebalance the ratio, potentially preventing a non-contact injury that would result in 4-8 weeks of missed match time.

### 7.3 Trend Detection

**Method:** Comparative analysis of recent performance windows against historical baselines, with statistical significance testing via R-squared and p-values from the regression model. The system distinguishes between genuine performance trends (statistically significant, consistent direction) and random fluctuation (low R-squared, inconsistent direction).

**Business Value:** Prevents overreaction to normal performance variance. Without statistical rigor, a coach might overreact to two below-average matches and make unnecessary tactical or personnel changes. Trend detection with p-value thresholds ensures that only meaningful patterns trigger coaching responses.

**Example Application:** A player's 5-match rolling average has declined from 7.5 to 6.2 with p-value < 0.05, indicating a statistically significant decline that warrants coaching attention. In contrast, a player whose average dropped from 7.2 to 6.9 over 3 matches with p-value > 0.05 is likely experiencing normal variance and does not require intervention.

### 7.4 Similar Player Analysis

**Method:** Multi-dimensional similarity scoring comparing players across performance dimensions, returning a ranked list of similar players with percentage similarity scores. The comparison considers multiple performance dimensions to produce a composite similarity metric.

**Business Value:** Supports tactical substitution decisions, scouting comparisons, and development pathway planning. If a starting player is unavailable, the system identifies which squad member has the most similar performance profile for tactical continuity. For scouting, identified prospects can be compared against current squad members to evaluate fit.

**Example Application:** With the starting left winger injured, similarity analysis identifies the reserve winger as 87% similar in performance profile across all dimensions. The coach can integrate the replacement with confidence that the tactical setup will remain largely unchanged.

### 7.5 Performance Scoring System

**Method:** Composite scoring across seven weighted dimensions — passing, shooting, positioning, pressing, movement, physical, defensive — producing a normalized 0-10 overall score with dimension-specific sub-scores. The weighting system accounts for positional differences, ensuring that a defender's score reflects defensive priorities while a forward's score emphasizes attacking contributions.

**Business Value:** Provides a single, interpretable metric for player performance that accounts for positional context. The seven-dimension breakdown enables granular analysis of specific strengths and weaknesses, supporting targeted coaching interventions.

**Example Application:** Two central defenders can be compared on overall score, then the comparison can be drilled into dimension scores to understand specific differences — one might excel in positioning while the other is stronger in physical duels — informing tactical deployment against specific opponents.

### 7.6 VAEP Analytics

**Valuation of Actions in Possession (VAEP)** is an advanced football analytics framework that values every on-ball action based on how it changes the probability of scoring or conceding a goal.

**Method:** Each action (pass, dribble, shot, tackle, etc.) is assigned a value based on the difference between the probability of scoring before the action and the probability of scoring after the action. These values are aggregated into offensive VAEP (actions that increase scoring probability) and defensive VAEP (actions that decrease conceding probability), providing a comprehensive measure of player contribution.

**Business Value:** Measures what traditional statistics miss — the off-ball movement, intelligent positioning, and defensive actions that prevent opposition chances but never appear on a scoresheet. VAEP captures the full value of a player's contribution beyond goals and assists, revealing the true impact of players in less glamorous roles.

**Example Application:** A defensive midfielder might have zero goals and one assist in the season, but VAEP analysis reveals they contribute +0.45 offensive VAEP and +0.38 defensive VAEP per match through progressive passing, defensive recoveries, and intelligent positioning. This makes them one of the most valuable players on the pitch, despite traditional statistics suggesting otherwise.

### 7.7 Position Benchmarking

**Method:** Aggregation of performance data by position group to establish positional averages against which individual players are evaluated. The benchmark data (fetched from the Position Benchmark API) provides reference values for each position group across all performance dimensions.

**Business Value:** Contextualizes individual performance within positional norms. A score of 6.8 might be below average for an attacker but excellent for a defender. Benchmarking ensures fair evaluation across positions and prevents positional bias in player assessment.

**Example Application:** A full-back with an overall score of 6.5 is compared to the position benchmark of 6.2, indicating above-average performance for their position. This same score would be below average for a forward with a benchmark of 7.0, highlighting the importance of position-contextualized evaluation.

### 7.8 Ranking Systems

**Method:** Multi-criteria ranking across performance dimensions with league, team, and position-level percentile calculations, enabling comparison of players at different levels of granularity.

**Business Value:** Instantly identifies which players are elite, average, or below average in any dimension. Supports selection decisions, contract negotiations, development prioritization, and scouting target identification.

**Example Application:** A young midfielder ranked in the 95th percentile for pressing among all midfielders in the league represents a significant asset. The club should prioritize developing this player and consider structuring the tactical system to maximize their pressing strengths.

---

## 8. Technical Architecture

### 8.1 Frontend Architecture

**Framework Selection:** Next.js 16 with the App Router provides a unified framework for server-side rendering, static site generation, and client-side navigation. The platform uses 39 route pages organized into 5 logical route groups, with 6 dynamic parameterized routes for player and match detail pages.

**Component Hierarchy (Three-Tier Architecture):**

1. **Primitive UI Layer (19 components):** A shadcn/ui component library providing buttons, cards, dialogs, tables, selects, progress bars, calendars, tooltips, and other fundamental building blocks. All primitives follow consistent styling via Tailwind CSS classes and CSS variables, ensuring visual consistency across all modules. Components are accessible by default, with proper ARIA attributes and keyboard navigation.

2. **Domain Component Layer (60+ components):** Module-specific components that combine primitive UI elements with domain logic. These are organized by module directory:
   - AssistantCoach (15): CoachingPriorityCard, ForecastCard, MomentumCard, ConsistencyCard, InjuryRiskCard, PlayerScoreCard, PlayerRadarChart, StatsCard, etc.
   - Fitness (8): ExerciseCard, TrainingPlanCard, CapacityTestCard, FitnessPlayerCard, etc.
   - Medical (10): ActiveInjuries, RecoveryPlan, PlayerHealthCard, CircularProgressChart, etc.
   - HeadCoach (12): PlayerCard, SessionCard, SummaryCards, WeeklyCard, etc.
   - VideoAnalysis (12): Dropzone, KPICard, ReportSummary, StrengthAndWeaknessCard, etc.
   - LandingPage (11): Hero, Features, Solution, Comparison, Impact, etc.

3. **Page Components (39 routes):** Route-level components that compose domain components with data fetching via custom hooks and state management. Each page follows a consistent pattern: loading skeleton, error state with retry, empty state, and data display.

**State Management Architecture:** TanStack React Query v5 manages all server state across 82+ custom hooks (20 MPA, 23 Fitness, 19 Medical, plus shared Auth). Each hook follows a strict, repeatable pattern:

- **Read Hooks (useQuery):** Defined with a unique query key (string array), a query function that delegates to the typed API layer, and conditional fetching via the `enabled` parameter for parameter-dependent queries. No advanced options (select, keepPreviousData, refetchInterval) are used, maintaining simplicity and predictability.
- **Mutation Hooks (useMutation):** Defined with a mutation function, onSuccess handler that invalidates related query keys and shows a success toast, and onError handler that shows an error toast. No optimistic updates are used — all mutations rely on server refetch for cache consistency.

**Data Flow Pattern:**
```
Page Component renders
  → Custom Hook triggers useQuery
    → API Function calls axios endpoint
      → REST API returns typed JSON response
    → React Query caches response
  → Component receives typed data
  → UI renders with appropriate state:
    Loading → Skeleton components
    Error → ErrorState with retry button
    Empty → EmptyState with contextual message
    Success → Data components with charts/cards/tables
```

### 8.2 API Integration Layer

**Dual-API Architecture:** The platform integrates with two independent backend services:

1. **Main .NET Backend** (trainovadevelopmentv2.runasp.net/api): Handles authentication (login with JWT), fitness operations (exercises, training sessions, capacity tests, session movements), medical management (injuries, player injuries, recovery plans, player profiles), and player profile data. All responses are wrapped in a standardized `ApiResponse<T>` envelope requiring unwrapping via `response.data.data`.

2. **Match Performance API** (osama-n079-match-performance-api.hf.space/api/v1): A Hugging Face-hosted Python service providing advanced match analytics. This API delivers player scores, match analysis, VAEP data, coaching insights, predictions, tactical board data, head-to-head comparisons, benchmarks, and season trends. Responses are returned directly without the API response wrapper.

**API Client Configuration:** Two Axios instances handle the separate backends:
- `axiosInstance.ts` — Configured for the main .NET backend with JWT Bearer token interceptor
- `axiosInstanceMPA.ts` — Configured for the MPA API with JWT Bearer token interceptor

Both instances share a common request interceptor pattern that reads the JWT token from localStorage and attaches it as an Authorization header. The MPA instance routes through Next.js rewrites (configured in `next.config.ts`) in production to avoid cross-origin issues.

**API Endpoint Distribution:**
- Auth: 1 endpoint (login)
- Match Performance (MPA): 22 endpoints across 5 domains (player, coaching, predict, benchmark)
- Fitness: 17 endpoints across 5 resource groups (exercises, training sessions, session exercises, capacity tests, session movements)
- Medical: 14 endpoints across 4 resource groups (injuries, player injuries, profiles, recovery plan phases)

### 8.3 Type System

**Complete Type Coverage:** 140+ TypeScript interfaces across 4 type files (totaling 1,519 lines), covering the entire API surface of all backend domains plus shared UI patterns:

| Type File | Lines | Interfaces | Domain |
|-----------|-------|------------|--------|
| mpaTypes.ts | 388 | 40+ | Match Performance Analysis |
| assistantCoachingTypes.ts | 330 | 30+ | Coaching, Predictions, Analytics |
| fitnessTypes.ts | 365 | 30+ | Fitness & Training |
| medicalTypes.ts | 436 | 35+ | Medical & Injury Management |

**Key Design Decisions:**
- **Nullable Safety:** All potentially null numeric fields are typed as `number | null`, preventing runtime crashes from `.toFixed()` or arithmetic operations on null values.
- **Discriminated Unions:** State fields use union types for type-safe branching (e.g., `PerformanceTrend = "Improving" | "Stable" | "Declining"`, `InjuryStatus = "InHealing" | "InRecovery" | "Ended"`).
- **Bitwise Flag Enums:** Multi-select fields like EquipmentRequired, MuscleGroup, and PositionFlag use bitwise flag patterns for compact, type-safe representation of combined values.
- **Generic Utilities:** `AsyncData<T>` generic wrapper provides standardized loading/error/success state management across all data types, while `LoadingState` union type (`"idle" | "loading" | "success" | "error"`) ensures consistent state handling patterns.

### 8.4 Routing Architecture

**Route Group Organization:** The platform organizes 39+ routes into logical groups with shared layouts:

| Route Group | Routes | Dynamic Routes | Layout |
|-------------|--------|----------------|--------|
| Assistant Coach | 11 | 2 ([match_id], [player_name]) | Sidebar + content |
| Head Coach | 9 | 1 ([id]) | Sidebar + content |
| Fitness | 7 | 1 ([id]) | Sidebar + content |
| Medical | 9 | 2 ([id] x2) | Sidebar + content |
| Video Analysis | 5 | 1 ([reportId]) | Custom layout |
| Auth | 1 | 0 | Minimal layout |
| Landing | 1 | 0 | Full-width layout |

**Layout Hierarchy:** Each route group has a shared layout component providing consistent navigation (sidebar with active state highlighting), header, and content structure. The sidebar dynamically highlights the active route using pathname matching from `next/navigation`.

### 8.5 Performance & Scalability

**Build Performance:** The production build compiles all 39+ routes in approximately 22 seconds using Next.js 16 with Turbopack. Static routes are pre-rendered at build time, while dynamic routes with parameters are generated on-demand.

**Data Fetching Optimization:**
- React Query's built-in caching eliminates redundant API calls across page navigations.
- Conditional query enabling via the `enabled` parameter prevents unnecessary network requests for pages that require user input (player search, match selection) before fetching data.
- Targeted cache invalidation: mutation success handlers invalidate only the specific query keys affected by the mutation, minimizing unnecessary refetches.

**Scalability Considerations:**
- The modular route group architecture enables adding new domains (Scouting, Opposition Analysis, Youth Development) as new route groups without modifying existing modules.
- The typed API layer with 140+ interfaces provides a contract that allows backend teams to evolve APIs independently, as long as interface contracts are maintained.
- The reusable component library with 60+ domain components ensures UI consistency as the platform grows — each new module leverages existing components while adding domain-specific ones.
- The consistent hook pattern (one file per hook, standardized useQuery/useMutation structure) is designed for easy addition of new data sources without architectural changes.

### 8.6 Developer Experience

**Consistent Patterns:** The architecture enforces consistency through patterns rather than configurations. Every developer adding a new feature follows the same sequence: define TypeScript interfaces → create API function → create custom hook → create component → compose in page. This pattern consistency reduces onboarding time for new developers and ensures code quality across contributions.

**TypeScript Strict Mode:** The project runs with TypeScript strict mode enabled, ensuring maximum type safety. The build process enforces zero TypeScript errors and zero ESLint warnings as quality gates.
