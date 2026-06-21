# TRAINOVA — User Roles & Platform Modules

## Graduation Project Report — Section 2

---

## 4. User Roles

Trainova serves five distinct user roles, each with tailored interfaces, data views, and decision-support capabilities. The platform design ensures that each role sees only the information relevant to their responsibilities while maintaining a shared data foundation across all roles.

### 4.1 Head Coach

**Responsibilities:** Overall team performance, match preparation, squad selection, tactical strategy, training periodization.

**Features Used:** Head Coach Dashboard, Match Analysis Overview, Training Plans, Player Profiles, Medical Summary, Timeline/Schedule, Player Availability Tracking.

**Value Gained:** A consolidated view of team readiness — match results, upcoming fixtures, player availability, training progress, and injury status — all on a single dashboard. The Head Coach can assess squad depth, identify selection dilemmas, and make informed decisions about squad rotation without needing to consult multiple departments. The timeline feature provides a calendar view of the season, enabling long-term planning.

**Decision Support:** The Head Coach dashboard surfaces key performance indicators, training completion rates, injury counts, and player availability in a single glance, reducing the time spent gathering information from multiple sources.

### 4.2 Assistant Coach

**Responsibilities:** Detailed match analysis, player performance tracking, tactical preparation, opponent analysis support, individual player development.

**Features Used:** Assistant Coach Dashboard, Squad Performance Analysis, Player Profiles (11 analytical dimensions), Season Trends, Match Log, Tactical Review (formation + pass networks), Head-to-Head Comparison, Squad Predictions, Alerts & Risks, Forecasting, Momentum & Consistency Analysis.

**Value Gained:** The deepest analytical toolkit in the platform. The Assistant Coach can drill into per-player metrics across seven performance dimensions (passing, shooting, positioning, pressing, movement, physical, defensive), compare players head-to-head across multiple categories, review tactical formations with pass network visualization, forecast performance trajectories with statistical confidence, monitor momentum shifts and consistency patterns, and receive automatically generated coaching priorities.

**Decision Support:** The Assistant Coach module replaces hours of manual data compilation with instant, intelligent analysis. Coaching priorities are automatically generated based on performance trends, freeing the coaching staff to focus on intervention rather than data gathering.

### 4.3 Fitness Coach

**Responsibilities:** Physical conditioning, training load management, exercise programming, rehabilitation support, fitness testing and monitoring.

**Features Used:** Fitness Dashboard, Exercise Library (6 categories, full CRUD), Training Plans (state workflow: Draft/Active/Suspended), Player Fitness Profiles, Physical Capacity Tests (VO2max, Yo-Yo, sprint, CMJ, RSI), Load vs. Capacity Timeline, Rehab Programs (phased recovery), Squad Fitness Overview.

**Value Gained:** Complete lifecycle management of physical training — from designing exercises in the library with specific equipment and muscle group targeting, to assembling training sessions with ordered exercises, monitoring individual player load versus their measured physical capacity, tracking physical capacity test results over time, and managing structured rehabilitation programs with phased progression.

**Decision Support:** The load vs. capacity timeline provides early warning of impending overtraining or under-recovery. By visualizing the relationship between a player's current training load and their maximum sustainable capacity, fitness coaches can make data-informed decisions about training intensity adjustments before performance declines or injuries occur.

### 4.4 Medical Team (Physiotherapists & Doctors)

**Responsibilities:** Injury prevention, diagnosis, treatment, recovery management, squad health monitoring, injury trend analysis.

**Features Used:** Medical Dashboard, Injury Library (5 types: Muscular/Bone/Joint/Ligament/Other), Injury Records (etiology: body part, severity, cause), Recovery Plans (phased with ordering), Squad Health Overview (availability rate, fit/injured counts), Injury Analytics (trends, distribution by type/severity/cause).

**Value Gained:** Comprehensive injury management from classification to recovery. The team can catalog injury types in the library with standardized classifications, record player injuries with detailed etiology including body part mapping, severity levels, and causal factors, design phased recovery plans with specific activities and duration targets, reorder phases as recovery progresses, and monitor squad health at a glance with availability metrics.

**Decision Support:** The analytics dashboard reveals injury trends over time, distribution by type and severity, and recovery progress metrics. This enables the medical team to identify patterns (e.g., a surge in hamstring injuries) that may indicate systemic issues requiring intervention at the training or conditioning level.

### 4.5 Performance Analyst / Technical Director

**Responsibilities:** Cross-squad analysis, scouting intelligence, performance benchmarking, strategic planning, long-term player development, recruitment support.

**Features Used:** Assistant Coach analytical tools (season trends, player comparison, position benchmarking), Video Analysis Reports (player analysis, strengths/weaknesses, tactical recommendations), Head-to-Head Player Comparison, Season Trends (multi-line performance evolution), Percentile Rankings (team, league, position).

**Value Gained:** Strategic-level insights that inform recruitment, youth development, and squad planning. The ability to compare players across positions, benchmark against positional averages, analyze season-long performance trajectories, and review structured video analysis reports empowers data-driven decisions about squad construction and long-term development pathways.

**Decision Support:** Percentile rankings within position groups identify which players are elite in specific dimensions. A young player ranked in the 95th percentile for pressing among midfielders represents a significant asset that the club should prioritize developing. Similarly, identifying players performing below positional benchmarks informs recruitment priorities.

---

## 5. Platform Modules

### 5.1 Assistant Coach Module

**Purpose:** The analytical engine of the platform. Provides deep performance intelligence, predictive analytics, and coaching recommendations to optimize team and individual player performance across 11 dedicated pages.

**Key Features:**
- **Coaching Dashboard** — Squad overview with six key metric cards (squad average score, total xG, pass accuracy, possession percentage, dribble success rate, injury count), match context display, four match insights (top performer, most improved, declining player, below-baseline count), top performers section, declining players section, dynamically generated coaching priorities, season summary with trend analysis, and prediction summary with squad trajectory.
- **Squad Performance** — Match-level team statistics with match selector, 8-column team stat display, player score comparison table with color-coded badges, season trend chart, score distribution analysis.
- **Players List** — Searchable, filterable player directory with position group filter, performance trend filter (Improving/Stable/Declining), and player score cards sorted by overall score.
- **Player Profiles** — Comprehensive individual analysis with hero stats section, AI-generated coaching summary, seven-dimension score breakdown (passing, shooting, positioning, pressing, movement, physical, defensive), performance trend chart with rolling average, radar chart visualization, VAEP timeline (offensive/defensive separation), percentile rankings (team, league, position), position comparison chart, and match history table.
- **Season Trends** — Season-level analytics with summary statistics (squad average, pass accuracy, dribble success, goals per match), performance evolution multi-line chart tracking individual players across match weeks, performance heatmap (players vs. match weeks with color-coded scores), and player rankings table.
- **Match Log** — Match history with win/draw/loss grouping, result cards showing scores and key statistics, summary stat cards for total matches, wins, draws, and losses.
- **Match Detail** — Single-match deep dive with possession, xG, shots, fouls, yellow/red cards, player performance table, and event timeline with xG goal probability chart showing shot-by-shot scoring likelihood.
- **Head-to-Head** — Dual-player comparison with search-based player selection, radar chart overlay for each player, side-by-side stat comparison table, and automated winner determination across categories (average, trend, VAEP total, best score).
- **Tactical Review** — Match selector dropdown, formation display, pass network visualization showing top 10 passing combinations with connection strength, and match statistics comparison.
- **Squad Predictions** — Projected squad average score with trend indicator, counts of improving/declining/stable players, fatigue concerns list, and per-player prediction cards with trend direction and fatigue flags.
- **Alerts & Risks** — Risk assessment insight feed, declining player tracking with PlayerScoreCards, fatigue concerns list with load indicators, below-baseline monitoring, and squad projection summary showing improving/declining/stable distribution.

**User Value:** The Assistant Coach module replaces hours of manual data compilation with instant, intelligent analysis. It surfaces coaching priorities that might otherwise be missed, forecasts performance trajectories to inform rotation decisions before form declines, and provides the analytical depth needed for evidence-based coaching at both individual and squad levels.

**Data Sources:** Match Performance API (MPA) — squad scores, match analysis, player analysis, season aggregates, VAEP data, coaching insights, prediction models, benchmarks.

**Expected Outcomes:** Improved match preparation through deeper tactical understanding; earlier identification of declining form enabling proactive intervention; optimized squad rotation through fatigue and injury risk monitoring; evidence-based individual player development plans; reduced reliance on subjective performance assessment.

---

### 5.2 Head Coach Module

**Purpose:** The operational command center for team management. Provides a consolidated view of match performance, training progress, medical status, and squad planning across 9 pages.

**Key Features:**
- **Head Coach Dashboard** — Consolidated overview with match analysis KPIs, upcoming matches list with countdown, training plans overview with weekly scheduling, and team scoring trend chart.
- **Matches Analysis** — Post-match analytical review and reporting (planned, stub implementation).
- **Player Profiles** — Searchable, filterable player directory with position filters and injury status filters (Fit/Injured), individual player cards displaying rating, goals, appearances, and availability status.
- **Training Plans** — Weekly training session management with session template system, session cards showing time and location, weekly schedule table view, today's sessions overview, and training plan state tracking (Draft/Active/Suspended).
- **Timeline** — FullCalendar-based team calendar with match day scheduling, legend for match day types, and event management for long-term planning.
- **Medical Records** — Medical KPIs (total squad count, active injuries, available players), injured player cards with severity indicators, and upcoming medical checkups list.
- **Fitness Records** — Fitness status overview and records management (planned, stub implementation).
- **Video Analysis** — Video analysis integration and report review (planned, stub implementation).

**User Value:** The Head Coach module reduces the cognitive load of managing an entire squad by surfacing the most important operational information — who is available, who is at risk, what training has been completed, and what matches are coming — in an integrated, time-efficient interface. The Head Coach can make informed squad selection decisions without consulting multiple departments.

**Data Sources:** Main .NET Backend API — player profiles, training sessions, match data; Medical API — injury status, checkups, player availability.

**Expected Outcomes:** Faster, more informed squad selection decisions; better visibility into training completion rates and player availability; reduced administrative overhead in managing team operations; improved communication between coaching and medical departments.

---

### 5.3 Fitness Module

**Purpose:** Complete physical training lifecycle management — from exercise design and cataloging to session assembly and individual player fitness monitoring with load management — across 7 pages.

**Key Features:**
- **Fitness Dashboard** — Squad fitness overview with load distribution metrics (High/Normal/Low load counts), total squad size, training session summary cards, and quick navigation to all fitness sub-features.
- **Exercise Library** — Full CRUD exercise catalog with 6 category classifications (Strength, Cardio, Flexibility, Balance, Plyometric, Functional), intensity levels (Low/Med/High/Max), equipment requirement flags (Barbell, Dumbbell, Kettlebell, etc.), muscle group targeting flags (Chest, Back, Shoulders, etc.), exercise type (Repetitions, Duration, Bodyweight, Explosive), and search/filter capabilities.
- **Training Plans** — Training session management with state workflow (Draft to Active to Suspended), exercise assignment within sessions with ordering and configuration (sets, reps, load, intensity), session creation with name, place, and plan ID.
- **Player Fitness Profiles** — Individual player fitness view with physical capacity test history (VO2max, Yo-Yo intermittent recovery, sprint times, countermovement jump, reactive strength index), fitness metric aggregation, and load vs. capacity timeline visualization comparing acute training load against chronic capacity.
- **Squad Fitness** — Grid view of all players showing key fitness metrics, load status, and acute:chronic workload ratio for quick squad-wide comparison.
- **Rehab Programs** — Rehabilitation program management with phased recovery plans, phase creation/editing/deletion with duration targets and activity descriptions, and phase ordering/reordering for progressive rehabilitation.
- **Training Session Exercises** — Within-session exercise management with exercise details, sets/reps/load configuration, exercise ordering, and intensity tracking.

**User Value:** The Fitness module provides fitness coaches with a complete toolkit for managing physical preparation. The load vs. capacity timeline is particularly valuable for preventing overtraining — it visually compares a player's current training load against their measured physical capacity, enabling early intervention before performance decline or injury occurs.

**Data Sources:** Main .NET Backend API — Exercises, TrainingSessions, FitnessSessionExercises, PhysicalCapacityTests, SessionMovements, Profile/FitnessAnalytics.

**Expected Outcomes:** More effective training periodization through data-informed load management; reduced overtraining risk through load vs. capacity monitoring with early warning system; faster rehabilitation through structured, trackable recovery programs with phase progression; improved exercise standardization through centralized, categorized library.

---

### 5.4 Medical Module

**Purpose:** End-to-end injury management and squad health monitoring with analytical insights for injury prevention and recovery optimization — across 9 pages.

**Key Features:**
- **Medical Dashboard** — Injury statistics dashboard with active healing, in recovery, and new injury counts; active injuries list with player names and injury details; injury trend chart showing monthly injury counts; recovery distribution pie/donut chart showing status breakdown.
- **Injury Library** — Centralized injury type catalog with 5 classifications (Muscular, Bone, Joint, Ligament, Other), average recovery times, full CRUD management (create, read, update, delete), search and type-based filtering.
- **Injury Records** — Complete player injury records with filterable tabs (All/InHealing/InRecovery/Ended/New), search functionality, and detailed injury cards displaying player name, injury type, severity, current status, and date range.
- **Record New Injury** — Multi-step form with validation (Zod) for creating player injury records: select player, select injury type, specify body part, set severity (Mild/Medium/Severe), select cause (Training/Match/OverUse/Collision/Unknown), enter dates, and add clinical notes.
- **Update Injury Record** — Form for modifying existing injury records with editable fields for status, severity, cause, body part, dates, and notes.
- **Recovery Plans** — Management of active (non-ended) player injuries with associated recovery plan phases; supports adding, editing, and deleting recovery phases per injury; phase reordering capability.
- **Squad Health** — Overview with statistics (Total Squad, Fully Fit, Injured, New Cases, Returning, Availability Rate), filterable by injury status and position, with player health cards showing individual status.
- **Injury Analytics** — Count-over-time analysis, injury trend patterns, medical analytics with breakdowns by injury type, severity, cause, and status distribution.

**User Value:** The Medical module transforms injury management from ad-hoc record-keeping into a structured, analytical process. The injury library standardizes classification across the club, the phased recovery plans ensure consistent rehabilitation protocols, and the analytics dashboard reveals injury patterns that can inform prevention strategies at both individual and squad levels.

**Data Sources:** Main .NET Backend API — Injuries, PlayerInjuries, RecoveryPlanPhases, Profiles, MedicalAnalytics.

**Expected Outcomes:** Reduced injury recurrence through structured, phased recovery planning; earlier identification of injury trends through time-series analytics; improved communication between medical staff and coaching staff through shared health status visibility; standardized injury classification across the entire organization.

---

### 5.5 Video Analysis Module

**Purpose:** Post-match video review and tactical report generation with integrated player assessment, strength/weakness identification, and strategic recommendation capabilities — across 5 pages.

**Key Features:**
- **Report Management** — Video analysis report listing with search functionality, report cards showing status, date, and key statistics, and navigation between reports.
- **Video Analysis Report Creation** — Report generation interface with match context fields (opponent, date, competition, score) and video upload via drag-and-drop dropzone with file management.
- **Player Analysis** — Per-player video review section within match reports, enabling frame-by-frame assessment of individual performances.
- **Strength & Weakness Assessment** — Systematic identification and documentation of individual player and team-level strengths and weaknesses with categorization and severity ratings.
- **Tactical Recommendations** — Tactical adjustment suggestions derived from video review, linked to specific match events and player actions, with KPI tracking for recommendation effectiveness.
- **Match Summary** — Comprehensive match summary integrating video evidence with match statistics, player ratings, and tactical observations into a structured report format.
- **KPIs & Match Statistics** — Performance KPI cards showing key metrics, match statistics display, and comparative analysis.

**User Value:** The Video Analysis module closes the loop between match performance data and visual review. Analysts can create structured, repeatable reports that link video evidence to tactical recommendations, providing coaching staff with actionable insights they can immediately implement in training sessions.

**Data Sources:** User-uploaded video content; MPA API — match statistics; manual analyst input — strengths, weaknesses, tactical observations, player ratings.

**Expected Outcomes:** More structured and actionable video analysis with consistent report formats; stronger linkage between video evidence and tactical decisions; improved knowledge sharing across coaching staff through standardized report templates; systematic tracking of tactical recommendation implementation.

---

### 5.6 Authentication & Platform Infrastructure

**Purpose:** Secure access control and platform-wide infrastructure supporting all modules with consistent user experience.

**Key Features:**
- JWT-based authentication with token management, localStorage persistence, and Bearer token authorization for all API requests.
- Role-based module access, with separate route groups for each user role ensuring appropriate data visibility.
- Shared UI component library (19 shadcn/ui primitives) ensuring consistent visual design, accessibility, and interaction patterns across all modules.
- Theme toggle supporting light and dark modes across the entire platform with CSS variable-based theming.
- Responsive layout design adapting to desktop and tablet viewports with collapsible sidebars and adaptive grid layouts.
- Centralized error handling with standardized loading skeletons, error states with retry capabilities, and empty state placeholders across all pages.
- Consistent design language with trainova-specific color scheme, typography, and spacing conventions.

**User Value:** A cohesive, professionally designed interface that feels like a single product rather than a collection of separate tools. The consistent design language reduces learning time for new users, improves user confidence through predictable interaction patterns, and ensures that insights from one module are immediately understandable when viewed from another.

**Data Sources:** Authentication API — login endpoint with JWT token response; localStorage for token persistence.

**Expected Outcomes:** Secure, role-appropriate access to platform features with single sign-on across all modules; consistent user experience reducing training requirements for new staff; professional presentation suitable for club stakeholder demonstrations.
