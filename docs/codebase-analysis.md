# Codebase Analysis: Match Performance Workbench

## 1. Folder Structure & Feature Organization

**Structure pattern:** Flat feature components in a single `/components` directory, with utility/hooks files alongside.

```
components/
├── CoachingInsights.js
├── ErrorAlert.js
├── HomePage.js
├── LoadingSpinner.js
├── MatchLog.js
├── MatchPrediction.js
├── Navigation.js
├── PlayerAnimatedAnalysis.js
├── PlayerAnomalies.js
├── PlayerCompare.js
├── PlayerComparison.js
├── PlayerConsistency.js
├── PlayerDashboard.js
├── PlayerForecast.js
├── PlayerInjuryRisk.js
├── PlayerList.js
├── PlayerMomentum.js
├── PlayerProfile.js
├── PlayerProfiles.js
├── PlayerSimilarity.js
├── PositionDashboard.js
├── SeasonTrends.js
├── SquadOverview.js
├── TacticalBoard.js
├── TopPerformers.js
└── WhatsNewPage.js
```

**Architecture:**
- **Context:** `AppContext` provides: `currentPage`, `navigate()`, `userRole`, `selectedSeason`, `selectedPlayerName`, `openPlayerDashboard()`, `seasonOptions`, `PAGES` constants, `USER_ROLES` constants
- **API layer:** `api.js` exports namespaced API modules (`PlayerAPI`, `SquadAPI`, `CompareAPI`, `AdvancedAnalysisAPI`, `MatchLogAPI`, `MatchAnalysisAPI`, `SeasonAPI`, etc.)
- **Hooks:** Custom hooks like `useDebouncedValue`
- **Routing:** Simple SPA-style via `currentPage` state and `PAGES` enum — no React Router

**Feature organization by page pattern:**
- Player-centric pages: `PlayerList`, `PlayerProfile`, `PlayerAnimatedAnalysis`, `PlayerDashboard`
- Comparison pages: `PlayerCompare` (H2H), `PlayerComparison` (multi)
- Analytical pages: `PlayerAnomalies`, `PlayerConsistency`, `PlayerForecast`, `PlayerInjuryRisk`, `PlayerMomentum`, `PlayerSimilarity`
- Squad pages: `SquadOverview`, `PlayerProfiles`, `SeasonTrends`, `PositionDashboard`
- Match pages: `MatchLog`, `TacticalBoard`
- Utility: `Navigation`, `HomePage`, `TopPerformers`, `WhatsNewPage`

---

## 2. Component Composition Patterns

### Layout Pattern
```
<Navigation />                    # Top bar with tabs
  <div className="space-y-6">     # Page container
    <header>                       # Page header with title + actions
    <section className="surface"> # Content section
```

### Feature Component Props Interface
Every feature component follows this pattern:
```javascript
const Component = ({ playerId, playerName }) => {
  const { selectedSeason } = useAppContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // ...
};
```

### Loading/Error/Wrapper Pattern
All data-fetching components consistently use:
```javascript
if (loading) return <LoadingSpinner message="..." />;
if (error) return <ErrorAlert message={error} />;
if (!data) return <ErrorAlert message="No data" />;
```

### View Mode Toggle Pattern
Several components toggle between `player` and `squad` views via a `viewMode` state + button group:
```javascript
const [viewMode, setViewMode] = useState(playerId ? 'player' : 'squad');
// ...
<button onClick={() => setViewMode('player')} className="btn-primary">Player View</button>
<button onClick={() => setViewMode('squad')} className="btn-secondary">Squad View</button>
```

### Section Header Pattern
```javascript
<div className="section-header section-header-animated mb-4">
  <h2 className="text-xl font-semibold">Title</h2>
  <p className="mt-1 text-sm text-white/90">Subtitle</p>
</div>
```

---

## 3. State Management Approach

- **No external state library** — uses React Context + useState only
- **AppContext** manages: current page, user role, selected season, selected player
- **Component-local state** for: data, loading, error, filters, sorting, search
- No Redux, Zustand, or Jotai — pure React state
- State reset patterns: `useEffect` watches dependencies and resets child state (e.g., `setSelectedMatchId(null)` when season changes)

---

## 4. Data Fetching Patterns

### Custom API Modules
```javascript
// api.js exports namespaced objects
export const PlayerAPI = {
  getPlayerList: (season) => api.get('/player/list', { params: { season } }),
  getPlayerDashboard: (name, matchId) => api.get(...),
  getPlayerHistory: (id) => api.get(...),
  comparePlayer: (ids) => api.post(...),
};

export const AdvancedAnalysisAPI = {
  getAnomalies: (playerId, season) => api.get(...),
  getForecast: (playerId, season) => api.get(...),
  getMomentum: (playerId, season) => api.get(...),
  getConsistency: (playerId, season) => api.get(...),
  getSimilarPlayers: (playerId, limit, season) => api.get(...),
  getTopPerformers: (sortBy, pos, minMatches, season) => api.get(...),
  getInjuryRisk: (playerId, season) => api.get(...),
};
```

### Fetch Pattern (no React Query)
Uses raw `useEffect` + `useState` for data fetching:
```javascript
useEffect(() => {
  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await API.call(params);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetch();
}, [dependencies]);
```

### Cancellation pattern
```javascript
useEffect(() => {
  let cancelled = false;
  // ... fetch
  return () => { cancelled = true; };
}, [deps]);
```

### Retry pattern
`ErrorAlert` accepts an `onRetry` callback for refetching.

---

## 5. Reusable UI Components

### LoadingSpinner
- Props: `message` (string)
- Centered loader with `Loader2` icon + message text
- Role: `status`, aria-live: `polite`

### ErrorAlert
- Props: `message` (string), `onDismiss` (optional callback)
- Dismissible error box with `AlertTriangle` icon
- Role: `alert`, aria-live: `assertive`
- Internal `visible` state for dismissal

### StatCard / MetricCard (ad-hoc inline pattern)
Not extracted as a reusable component — each page defines inline cards:
```javascript
<div className="metric-card p-4">
  <p className="text-sm text-slate-500">Label</p>
  <p className="text-lg font-semibold text-slate-900">Value</p>
</div>
```

### Color style map pattern
Several components use a color config map:
```javascript
const colorStyles = {
  brand: { icon: 'text-brand-500', value: 'text-brand-800', bg: 'bg-brand-50' },
  emerald: { icon: 'text-emerald-500', value: 'text-emerald-800', bg: 'bg-emerald-50' },
  // ...
};
```

---

## 6. Table, Chart, Filter, and Dashboard Patterns

### Table Pattern
- `<div className="surface overflow-x-auto">` wrapping
- `<table className="w-full text-xs">`
- `<thead>` with sortable column headers using `onClick` + `sortIcon()`
- `<tbody>` rows with hover states, `border-b border-slate-100`
- Score color coding via inline style or conditional className
- Mini bar charts inside table cells (`<div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full" style={width: pct} /></div>`)

### Sort Pattern
```javascript
const [sortKey, setSortKey] = useState('score');
const [sortAsc, setSortAsc] = useState(false);

const toggleSort = (key) => {
  if (sortKey === key) setSortAsc(p => !p);
  else { setSortKey(key); setSortAsc(false); }
};

const sortIcon = (key) => {
  if (sortKey !== key) return <span className="ml-1 opacity-30">↕</span>;
  return <span className="ml-1">{sortAsc ? '↑' : '↓'}</span>;
};
```

### Search/Debounce Pattern
```javascript
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearch = useDebouncedValue(searchTerm, 200);
```

### Filter Button Group Pattern
```javascript
{FILTERS.map(f => (
  <button
    key={f.key}
    onClick={() => setFilter(f.key)}
    className={filter === f.key ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}
  >
    {f.label}
  </button>
))}
```

### Chart Patterns (Recharts)
- **LineChart** for trends over time (MatchLog xG flow, PlayerProfile score trend, SeasonTrends metric evolution)
- **AreaChart** for cumulative/flow data with gradient fill
- **BarChart** for comparisons (PlayerAnimatedAnalysis breakdown, PositionDashboard)
- **RadarChart** for multi-dimension comparisons (PlayerCompare, PlayerComparison, PlayerProfile)
- **ScatterChart** for correlation plots (SeasonTrends VAEP vs Score)
- Custom `<CustomTooltip>` wrapper with consistent styling
- Export buttons for PNG/SVG using canvas serialization

---

## 7. Form Handling Patterns

- Minimal forms — mostly `<select>` dropdowns for filters, matches, and seasons
- Search fields with debounce
- No complex form libraries (no react-hook-form, no Formik)
- Inline state management for form values

---

## 8. TypeScript Typing Strategy

**Not TypeScript** — this codebase is plain JavaScript. No type annotations, no PropTypes. The Trainova project uses TypeScript, but this uploaded codebase does not.

---

## 9. Styling Approach

### CSS Classes
- **Tailwind CSS** primary framework
- Custom classes: `surface`, `surface-muted`, `metric-card`, `metric-active`, `chart-frame`, `section-header`, `section-header-animated`, `color-chip`, `theme-animated`, `theme-players`, `theme-dashboard`, `field`, `btn-primary`, `btn-secondary`, `badge`

### Styling Patterns
- `border-l-4 border-l-{color}-500` for left-accented cards (status indicators)
- Gradients `bg-gradient-to-r from-{color}-500 to-{color}-600` for headers
- Glass morphism: `bg-white/75 backdrop-blur` for navigation
- Dark pitch: `bg-[#0a1a0e]` for tactical board
- Small bar charts inline: `<div className="h-1.5 w-full rounded-full bg-slate-200"><div className="h-full rounded-full" style={{ width: pct }} /></div>`
- Score badge classes: `bg-emerald-100 text-emerald-700`, `bg-amber-100 text-amber-700`, `bg-red-100 text-red-700`

### Animation Classes
- `section-header-animated`, `theme-animated`, `animate-shimmer`, `staggerCard` with `fadeSlideIn` CSS animation
- Transition classes: `transition hover:-translate-y-0.5 hover:shadow-xl`

---

## 10. Overall Architecture & Conventions

### Dependency Graph
```
AppContext (global state)
  ├── Navigation (reads context, manages routing)
  └── Current Page Component
       ├── LoadingSpinner | ErrorAlert (conditional early returns)
       ├── API calls via useEffect
       └── Render sections with surface/metric-card classes
```

### Naming Conventions
- Files: PascalCase (e.g., `PlayerProfile.js`, `MatchLog.js`)
- Components: PascalCase
- Functions: camelCase
- API namespaces: PascalCase (e.g., `PlayerAPI`, `CompareAPI`)
- CSS classes: kebab-case with BEM-lite (e.g., `section-header`, `section-header-animated`)

### Common Code Smells (pre-existing)
- Duplicate color style maps across files
- Inline metric/stat card patterns (not extracted to reusable components)
- Manual debounce instead of a library
- No React Query / SWR — raw useEffect data fetching
- No TypeScript
- `colorStyles` map duplicated in multiple components

---

# Reusable Patterns Knowledge Base

## REUSABLE PATTERNS

### 1. Feature Component Template
```javascript
import { useEffect, useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

export default function FeatureComponent({ playerId, playerName }) {
  const { selectedSeason } = useAppContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState(playerId ? 'player' : 'squad');

  useEffect(() => {
    const fetch = async () => {
      try { setLoading(true); setError(null);
        const result = await API.call(playerId, selectedSeason);
        setData(result);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    };
    if (playerId) fetch();
  }, [playerId, selectedSeason]);

  if (loading) return <LoadingSpinner message="..." />;
  if (error) return <ErrorAlert message={error} />;
  if (!data) return <ErrorAlert message="No data" />;

  return (
    <div className="space-y-6 theme-animated">
      <section className="surface p-6 sm:p-8">
        <div className="section-header section-header-animated mb-4">
          <h2 className="text-xl font-semibold">Title</h2>
          <p className="mt-1 text-sm text-white/90">Subtitle</p>
        </div>
        {/* Content */}
      </section>
    </div>
  );
}
```

### 2. View Mode Toggle Pattern
```javascript
const [viewMode, setViewMode] = useState(playerId ? 'player' : 'squad');
// In render:
<button onClick={() => setViewMode('player')} className="btn-primary text-xs">Player View</button>
<button onClick={() => setViewMode('squad')} className="btn-secondary text-xs">Squad View</button>
```

### 3. Color Config Map Pattern
```javascript
const COLORS = {
  brand: { text: 'text-brand-600', bg: 'bg-brand-50', border: 'border-brand-200' },
  emerald: { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  rose: { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
  amber: { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  cyan: { text: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-200' },
  violet: { text: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200' },
};
```

### 4. Sortable Table Pattern
```javascript
const [sortKey, setSortKey] = useState('score');
const [sortAsc, setSortAsc] = useState(false);

const sortedData = useMemo(() => {
  return [...data].sort((a, b) => {
    const va = a[sortKey] ?? 0;
    const vb = b[sortKey] ?? 0;
    return sortAsc ? va - vb : vb - va;
  });
}, [data, sortKey, sortAsc]);

const toggleSort = (key) => {
  if (sortKey === key) setSortAsc(p => !p);
  else { setSortKey(key); setSortAsc(false); }
};
```

### 5. Search + Filter Pattern
```javascript
const [searchTerm, setSearchTerm] = useState('');
const [filter, setFilter] = useState('all');
const debouncedSearch = useDebouncedValue(searchTerm, 200);

const filteredData = useMemo(() => {
  let items = data;
  if (filter !== 'all') items = items.filter(x => x.status === filter);
  if (debouncedSearch) items = items.filter(x => x.name.toLowerCase().includes(debouncedSearch));
  return items;
}, [data, filter, debouncedSearch]);
```

---

## UI PATTERNS

| Pattern | Implementation | Example Files |
|---------|---------------|---------------|
| Metric card | `metric-card p-4` with label + value | All pages |
| Score badge | `bg-emerald-100 text-emerald-700` for high scores | PlayerProfile, MatchLog |
| Left-accented card | `border-l-4 border-l-{color}-500` | CoachingInsights, SquadOverview |
| Gradient header | `bg-gradient-to-r from-{color}-500 to-{color}-600` | PositionDashboard |
| Inline bar chart | `h-1.5 w-full bg-slate-200 overflow-hidden > div` | SquadOverview, PlayerCompare |
| Dark pitch | `bg-[#0a1a0e]` for tactical SVGs | TacticalBoard, MatchLog |
| Tooltip | Custom `<CustomTooltip>` wrapping Recharts | PlayerAnimatedAnalysis |
| Section header | `section-header section-header-animated` | Every page |
| Button group | `btn-primary` + `btn-secondary` inline-flex | Navigation, PositionDashboard |
| Badge tags | `badge` class for pills/chips | Various |
| Player initials avatar | `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold` | All player-related pages |
| Phase count badges | `px-2 py-0.5 rounded-full text-[9px] font-bold font-mono` | SeasonTrends heatmap |

---

## DATA PATTERNS

| Pattern | Implementation | Files |
|---------|---------------|-------|
| API namespace | `export const PlayerAPI = { ... }` in api.js | All pages |
| Season filter | `selectedSeason` context → API param | All data pages |
| useEffect fetch | `useEffect(() => { fetch(); }, [deps])` | All data pages |
| Loading/Error guard | `if (loading) return <LoadingSpinner />` | All data pages |
| UseMemo filter/sort | `const filtered = useMemo(() => ..., [deps])` | PlayerList, SquadOverview |
| useDebouncedValue | Custom hook for search debounce | PlayerList, SquadOverview, PlayerComparison |
| View mode toggle | `player` vs `squad` in single component | CoachingInsights, MatchPrediction |
| Player-squad duality | Child props vs context-based squad | Multiple components |

---

## ARCHITECTURE PATTERNS

| Pattern | Description | Example |
|---------|-------------|---------|
| Context-driven routing | PAGES enum → currentPage state → component switch | Navigation.js |
| API namespace pattern | Grouped API functions per domain module | `PlayerAPI`, `CompareAPI`, `SquadAPI` |
| Component-per-feature | Each analytical tool is a single component | PlayerAnomalies, PlayerMomentum |
| Selector-driven filtering | `<select>` for season, match, position | Most pages |
| Color config maps | Centralized color/style definitions per component | Multiple components |
| Inline stat cards | Metric cards defined inline rather than as components | Every page |
