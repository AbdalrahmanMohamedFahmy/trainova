# Match Performance Analysis API — Product Report

## Table of Contents
1. API Overview
2. Endpoint Deep-Dive
3. Assistant Coach Opportunities
4. Feature Ideas (Pages, Widgets, Insights, Reports)
5. Architecture Mapping
6. Strengths, Gaps, and Immediate Build Opportunities

---

# 1. API Overview

## Main Domains Available

| Domain | Endpoints | Coverage |
|--------|-----------|----------|
| **Match Analysis** | `analysis-complete`, `match-list`, `match-report`, `match-events` | Full — formations, stats, timeline, events, ratings |
| **Team Analysis** | `team-summary`, `team-heatmap` | Medium — per-team aggregation, positional heatmap |
| **Player Analysis** | `list`, `stats`, `history`, `score`, `compare`, `head-to-head`, `dashboard`, `dashboard-data`, `evolution`, `profile`, `match-log` | Very Full — per-match, per-season, per-player across multiple dimensions |
| **Tactical Analysis** | `tactical-board` | Good — formation, pass network, heatmap grid, SVG positions |
| **Squad Analysis** | `squad-scores`, `season-players`, `position-stats`, `season-trends` | Good — per-match squad scoring, position grouping, season-wide trends |
| **Position KPI** | `positions`, `player-kpi`, `compare-kpi`, `distribution`, `rankings` | Available but currently no data (endpoints exist, return empty) |
| **Advanced Analysis** | `advanced`, `forecast`, `anomalies`, `similar`, `consistency`, `momentum`, `injury-risk`, `top-performers` | Very Full — ML-driven analytics with confidence scores |
| **Coaching** | `squad-coaching`, `squad-coaching-by-match`, `player-coaching`, `comprehensive-coaching` | Full — actionable insights, strengths/weaknesses, tactical advice |
| **Prediction** | `player-prediction`, `squad-prediction` | Good — next-match performance forecasting with confidence intervals |
| **Benchmark** | `position-benchmark` | Basic — position-group weights and averages |
| **Analysis Triggers** | `analyze-match`, `analyze-season` | Administrative — trigger ML pipeline runs |
| **Metadata** | `players-list`, `player-metadata`, `player-search` | Good — player catalog with basic filtering |
| **Validation** | `metrics-report`, `formulas` | Excellent — full formula transparency, data quality audit |
| **Seasons** | `season-list` | Basic — competition + season ID mapping |

## Missing Domains

| Domain | Notes |
|--------|-------|
| **Set Pieces** | No corners, free-kicks, throw-ins analysis |
| **Possession** | No phase-based possession (build-up, progression, final third) |
| **Transition Analysis** | No counter-attack detection, transition moments |
| **Defensive Analysis** | No tackles, interceptions, blocks, clearances, aerial duels |
| **Passing Networks** | Only on tactical board (single match) — no season-wide network evolution |
| **Physical / Fitness** | Only distance_covered + actions from event data — no GPS, HR, accelerometer |
| **Opposition Analysis** | No opponent-specific scouting, weakness profiling, pattern detection |
| **Scouting / Recruitment** | No market value, contract data, transfer probability |
| **Youth / Academy** | No age-group data, development pathways |
| **Live / Real-time** | All endpoints are post-match historical analysis |
| **Video Integration** | No clip tagging, video event linking |
| **Player Load Management** | No training load, session RPE, wellness data |
| **Psychological** | No mental readiness, sleep, stress metrics |

## Data Quality Observations

**Strengths:**
- Full formula transparency via `/validate/formulas` — every score's calculation is documented with inputs, weights, range, and known limitations
- Data validation report (`/validate/metrics`) with 35 findings classified by severity (2 critical, 10 high, 15 medium, 8 low) — impressive transparency
- 9 critical/high issues already fixed with documented resolution
- Normalization is percentile-based (5th/95th) — scores are relative but consistent
- ML models include confidence intervals, R² values, p-values — proper statistical rigor

**Issues (as self-documented by the API):**
- Normalization is dataset-relative — scores shift when new data enters. No frozen normalization parameters
- Volume metrics dominate — full-match players rewarded over substitutes. No per-minute normalization
- Position bias in dimension scores — only corrected at overall score level, not within dimensions
- Custom LightGBM xG model diverges from StatsBomb native xG — potential systematic bias
- Penalties not separated from open-play shots — penalty takers get inflated shooting scores
- No minimum-event thresholds for small-sample players (e.g., 1/1 pass = 100% accuracy)
- Intensity metrics computed but unused in scoring
- Substitution-aware normalization not implemented — activity_drop ignores subs
- ConsistencyAnalyzer weights (0.35 MAD, 0.25 CV, 0.40 autocorr) are intuitive but not empirically validated
- ACWR uses raw total_actions — treats gentle jog equal to sprint

## Data Depth Observations

**Excellent Depth:**
- Player scoring: 7 dimension scores + overall + position_fit + VAEP rating + clusters
- Per-match stats: passes, shots, xG, dribbles, pressures, carries, distance, retention
- Per-match events: full event stream (3,287 events for a single match)
- Season trends: xG evolution, pass accuracy evolution, dribble success evolution, VAEP evolution (per match, per player)
- Advanced analytics: forecast (regression + confidence), anomalies (z-score + contextual), momentum (EWMA), consistency (MAD/CV/autocorr), injury risk (ACWR), similar players (similarity scores)
- Coaching: prioritized insights (high/medium/low), categories (strength, weakness, physical, morale, defensive)
- Match analysis: formations, ratings, score distribution, seasonal weekly averages, form cards

**Adequate Depth:**
- Team summary: basic avg score + top player
- Tactical board: SVG coordinates, pass network edges, heatmap grid, match notes
- Head-to-head: shared matches, h2h comparison table with formatted values + winner indicator
- Squad prediction: projected avg, trend counts, fatigue concerns, narrative summary

**Weak Depth:**
- Position KPI: endpoints exist but return "data not available"
- Player evolution: returns empty array
- Position distribution: endpoint exists but empty
- Benchmark: only returns weights and empty averages
- Metadata filters: position, min/max age, season — but no national team, agent, contract info

---

# 2. Endpoint Deep-Dive

## Analysis

### `POST /analyze/match/{match_id}`
- **Purpose**: Trigger ML analysis pipeline for a single match
- **Inputs**: match_id (path), season (query), force_rerun (body, default false)
- **Outputs**: Unknown (response schema empty)
- **Business Value**: On-demand analysis for newly ingested match data
- **Role**: Analyst

### `POST /analyze/season`
- **Purpose**: Trigger ML analysis pipeline for an entire season
- **Inputs**: competition_id + season_id (body)
- **Outputs**: Unknown
- **Business Value**: Bulk processing for new season ingestion
- **Role**: Analyst

## Player

### `GET /player/list`
- **Purpose**: List all players for a season
- **Inputs**: season (query)
- **Outputs**: `{ players: string[], player_items: { player_id, player_name, team_name }[], teams: string[] }`
- **Business Value**: Foundation endpoint for any player-facing feature
- **Role**: All roles

### `GET /player/{player_id}/score`
- **Purpose**: Multi-dimensional performance score for a player
- **Inputs**: player_id (path), match_id (optional), season (optional)
- **Outputs**: `{ uuid, player_id, player_name, match_id, position, position_granular, position_short, confidence, scores: { overall, passing, shooting, positioning, pressing, movement, physical, behavioral, position_fit }, percentiles: { in_team, in_league, in_position }, vaep: { vaep_rating, offensive_value, defensive_value }, performance_trend, player_cluster }`
- **Business Value**: Core scoring endpoint — powers all player evaluation
- **Role**: Head Coach, Assistant Coach, Analyst, Scout

### `GET /player/{player_id}/stats`
- **Purpose**: Per-match raw stats for a player
- **Inputs**: player_id (path), match_id (optional), season (optional)
- **Outputs**: `{ player_id, player_name, match_id, passing: { total_passes, pass_accuracy, progressive_passes, passes_under_pressure }, shooting: { total_shots, shots_on_target, goals, total_xg, xg_per_shot }, positioning: { avg_position_x, avg_position_y, position_deviation, attacking_tendency }, pressing: { total_pressures, pressure_regains, pressing_efficiency }, physical: { total_actions, distance_covered, activity_drop_2nd_half }, movement: { total_dribbles, successful_dribbles, dribble_success_rate }, behavioral: { fouls_committed, yellow_cards, ball_retention_rate } }`
- **Business Value**: Raw event data underlying the scores — for custom analysis
- **Role**: Analyst

### `GET /player/{player_id}/history`
- **Purpose**: Season-long match history of scores
- **Inputs**: player_id (path), season (query)
- **Outputs**: `{ player_id, player_name, matches: [{ match_id, match_date, home_team, away_team, overall_score, vaep_rating }], season_avg: { overall_score, vaep_rating } }`
- **Business Value**: Trend foundation — powers form tracking
- **Role**: Assistant Coach, Analyst

### `GET /player/compare`
- **Purpose**: Compare multiple players' stats side-by-side
- **Inputs**: player_ids (comma-separated), match_id (optional), season (optional)
- **Outputs**: Array of players with scores, stats, percentiles
- **Business Value**: Selection decisions, transfer comparison
- **Role**: Head Coach, Scout, Sporting Director

### `GET /player/head-to-head`
- **Purpose**: Detailed two-player comparison with shared match history
- **Inputs**: p1, p2 (path), match_id (optional), context (default "season"), season (optional)
- **Outputs**: `{ player1, player2, h2h_data: [{ label, val1, val2, max, p1_wins, formatted1, formatted2 }], insights, shared_matches, available_matches }`
- **Business Value**: Rich head-to-head with formatted output, win indicators, narrative insights
- **Role**: Head Coach, Analyst, Scout, Media

### `GET /player/dashboard/{player_name}`
- **Purpose**: Player dashboard with base64 chart images
- **Inputs**: player_name (path), match_id (optional)
- **Outputs**: Base64-encoded chart images
- **Business Value**: Server-rendered charts for quick embedding
- **Role**: Analyst

### `GET /player/dashboard-data/{player_name}`
- **Purpose**: Player dashboard raw chart data (JSON)
- **Inputs**: player_name (path), match_id (optional)
- **Outputs**: Chart-ready JSON data arrays
- **Business Value**: Frontend rendering with custom animations
- **Role**: Analyst, Developer

### `GET /player/season/list`
- **Purpose**: List available seasons
- **Inputs**: None
- **Outputs**: `{ seasons: [{ competition_id, season_id, label }] }`
- **Business Value**: Season selector foundation
- **Role**: All roles

### `GET /player/{player_id}/evolution`
- **Purpose**: Year-over-year metric evolution
- **Inputs**: player_id (path), season (optional)
- **Outputs**: Currently returns empty array — not populated
- **Business Value**: Long-term development tracking (not yet available)
- **Role**: Sporting Director, Scout

### `GET /player/season-trends`
- **Purpose**: Season-wide squad trends
- **Inputs**: season (query)
- **Outputs**: `{ summary: { squad_avg_score, total_matches, avg_pass_accuracy, team_xg, total_goals_scored, goals_per_match, total_dribbles, dribble_success_rate }, score_evolution, form_cards, heatmap, rankings, metric_trends: { xg, pass_accuracy, dribble, vaep }, scatter }`
- **Business Value**: Squad-level performance dashboard — trends, rankings, heatmap, scatter plot
- **Role**: Head Coach, Assistant Coach, Analyst, Sporting Director

### `GET /player/match-log`
- **Purpose**: Per-match detailed log for a player
- **Inputs**: match_id (optional), season (optional)
- **Outputs**: Requires player context via URL, includes full match log with per-match stats
- **Business Value**: Match-by-match performance breakdown with timelines
- **Role**: Assistant Coach, Analyst

### `GET /player/tactical-board`
- **Purpose**: Tactical board data for a match
- **Inputs**: match_id (optional), season (optional)
- **Outputs**: `{ match_context, formation, players: [{ player_id, name, initials, jersey_number, position_group, overall_score, svg_x, svg_y, stats }], pass_network: [{ from, to, count, initials }], heatmap_grid, notes, available_matches }`
- **Business Value**: Visual tactical analysis — formation, pass network, heatmap
- **Role**: Head Coach, Assistant Coach, Analyst

## Team

### `GET /team/{team_id}/summary`
- **Purpose**: Team-level performance summary
- **Inputs**: team_id (path), match_id (optional), season (optional)
- **Outputs**: Team summary with players, stats, match context
- **Business Value**: Aggregate team performance view
- **Role**: Head Coach, Analyst

### `GET /team/{team_id}/heatmap`
- **Purpose**: Team/player heatmap for a match
- **Inputs**: team_id (path), match_id (required), player_id (optional), season (optional)
- **Outputs**: Heatmap grid data
- **Business Value**: Positional heatmap visualization
- **Role**: Analyst

## Match

### `GET /match/{match_id}/analysis-complete`
- **Purpose**: Combined match analysis
- **Inputs**: match_id (path), season (optional)
- **Outputs**: Currently returns 500 error — needs investigation
- **Business Value**: One-stop match analysis (formations, stats, timeline, ratings for both teams)
- **Role**: Head Coach, Analyst

### `GET /match/list`
- **Purpose**: Match list for a season
- **Inputs**: season (query)
- **Outputs**: `{ matches: [{ match_id, match_date, home_team, away_team, home_score, away_score, match_week, competition, season, stadium }] }`
- **Business Value**: Match selector foundation
- **Role**: All roles

### `GET /match/{match_id}/report`
- **Purpose**: Match report with player ratings
- **Inputs**: match_id (path), season (optional)
- **Outputs**: `{ match_id, match_date, home_team, away_team, score, home_team_summary, away_team_summary, all_players: [{ player_id, player_name, overall_score, vaep_rating }] }`
- **Business Value**: Post-match report card for all players
- **Role**: Head Coach, Analyst

### `GET /match/{match_id}/events`
- **Purpose**: Raw match event stream
- **Inputs**: match_id (path), player_id (optional), event_type (optional), period (optional), season (optional), limit (default 100), offset (default 0)
- **Outputs**: `{ match_id, total_events, limit, offset, events: [{ uuid, event_id, minute, period, event_type, player_name, team, location, outcome, xg }] }`
- **Business Value**: Raw event data for custom analysis — 3,287 events per match
- **Role**: Analyst

## Advanced Analysis

### `GET /player/{player_id}/advanced`
- **Purpose**: Full season advanced analysis for a player
- **Inputs**: player_id (path), season (optional)
- **Outputs**: Compound of forecast + anomalies + similar + consistency + momentum + injury_risk
- **Business Value**: One-call comprehensive analysis (used by comprehensive coaching endpoint)
- **Role**: Assistant Coach, Analyst

### `GET /player/{player_id}/forecast`
- **Purpose**: Performance forecast for next match
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ current_avg, trend_slope, trend_direction, predicted_next, confidence_interval, predicted_range, matches_used, r_squared, trend_line, actual_values }`
- **Business Value**: Next-match prediction with confidence bounds
- **Role**: Assistant Coach, Analyst

### `GET /player/{player_id}/anomalies`
- **Purpose**: Detect anomalous performances
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ total_matches, overall_anomalies_count, contextual_anomalies_count, anomaly_rate, overall_anomalies: [{ match_id, overall_score, z_score, type, severity }], contextual_anomalies: [{ anomaly_type }], z_score_summary }`
- **Business Value**: Identify unusual performances (underperformance spikes, contextual outliers)
- **Role**: Assistant Coach, Analyst

### `GET /player/{player_id}/similar`
- **Purpose**: Find similar players
- **Inputs**: player_id (path), top_n (default 8, max 20), season (optional)
- **Outputs**: `{ target_player, similar_players: [{ player_id, name, position, similarity_score, scores }], total_players_compared }`
- **Business Value**: Replacement finding, scouting, tactical alternatives — compares across 395 players
- **Role**: Scout, Head Coach, Sporting Director

### `GET /player/{player_id}/consistency`
- **Purpose**: Analyze performance consistency
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ consistency_score, median_absolute_deviation, coefficient_of_variation, autocorrelation, dimension_consistency, consistency_trend, consistency_label }`
- **Business Value**: Reliability assessment — "very consistent" to "highly variable"
- **Role**: Head Coach, Assistant Coach, Scout

### `GET /player/{player_id}/momentum`
- **Purpose**: Analyze recent form momentum
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ momentum_score, momentum_label, ewma, simple_average, recent_average, statistical_significant, dimension_momentum, streak, change_points }`
- **Business Value**: Hot/cold detection — statistical significance test
- **Role**: Head Coach, Assistant Coach

### `GET /player/{player_id}/injury-risk`
- **Purpose**: Assess injury risk
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ risk_score, risk_level, risk_factors: [{ factor, contribution }], acwr, total_actions_avg, matches_analyzed, recommendations }`
- **Business Value**: Workload management, proactive rotation
- **Role**: Fitness Coach, Medical Team, Head Coach

### `GET /analysis/top-performers`
- **Purpose**: Top performing players
- **Inputs**: min_matches (default 5), position (optional), sort_by (overall_score|momentum|consistency), limit (default 20), season (optional)
- **Outputs**: `{ sort_by, results: [{ player_id, player_name, position, matches_played, overall_score }] }`
- **Business Value**: Leaderboards, team of the season
- **Role**: All roles

## Squad

### `GET /player/squad-scores`
- **Purpose**: Squad scores for a match/season
- **Inputs**: match_id (optional), season (optional)
- **Outputs**: `{ match_context, team_stats, players: [{ player_id, name, team_name, position_group, position_label, position_granular, position_short, overall_score, scores, vaep_rating, total_xg, pass_accuracy, dribble_success_rate, position_kpi, position_fit_score, player_cluster, performance_trend, trend_value, last_5_scores }], insights, season_stats, available_matches }`
- **Business Value**: Most comprehensive endpoint — full squad breakdown with scores, form, trends, insights
- **Role**: Head Coach, Assistant Coach, Sporting Director

### `GET /player/season-players`
- **Purpose**: Players in a season
- **Inputs**: season (required)
- **Outputs**: Currently 500 Internal Server Error
- **Business Value**: Season-specific player roster
- **Role**: All roles

### `GET /player/position-stats`
- **Purpose**: Season-aggregated stats for a position
- **Inputs**: season (required), position (required)
- **Outputs**: Currently 500 Internal Server Error
- **Business Value**: Position benchmarking
- **Role**: Analyst, Scout

## Coaching

### `GET /coaching/squad`
- **Purpose**: Overall squad tactical advice
- **Inputs**: season (optional)
- **Outputs**: `{ team, squad_insights: [{ category, priority, suggestion, metric, icon }], validation_findings }`
- **Business Value**: High-level squad recommendations + data validation
- **Role**: Head Coach, Assistant Coach

### `GET /coaching/squad/{match_id}`
- **Purpose**: Match-specific squad coaching
- **Inputs**: match_id (path), season (optional)
- **Outputs**: Similar to above, tailored to a specific match
- **Business Value**: Post-match tactical review
- **Role**: Head Coach, Assistant Coach

### `GET /coaching/player/{player_id}`
- **Purpose**: Individual player coaching insights
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ player_id, player_name, player_insights: [{ category, priority, suggestion, metric, icon }] }`
- **Business Value**: Personalized player feedback — strengths, weaknesses, physical context
- **Role**: Assistant Coach, Head Coach

### `GET /coaching/player/{player_id}/comprehensive`
- **Purpose**: All-in-one coaching guidance
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ guidance: { context, total_insights, high_priority_count, insights: [{ category, priority, suggestion, metric, icon }] }, modules: { forecast, consistency, momentum, injury_risk, anomalies } }`
- **Business Value**: Single endpoint for complete player profile — merges all advanced analytics
- **Role**: Assistant Coach

### `GET /predict/player/{player_id}`
- **Purpose**: Predict next-match performance
- **Inputs**: player_id (path), season (optional)
- **Outputs**: `{ player_id, player_name, position, technical_prediction: { predicted_overall_score, confidence_interval_80, predicted_range, current_season_avg, trend_direction, dimension_predictions }, physical_prediction: { total_actions, distance_covered, total_pressures }, fatigue_context: { avg_second_half_drop, fatigue_concern, consecutive_matches_strain, workload_spike_risk }, narrative }`
- **Business Value**: Next-match planning with technical + physical predictions + fatigue context
- **Role**: Assistant Coach, Head Coach, Fitness Coach

### `GET /predict/squad`
- **Purpose**: Predict whole squad performance
- **Inputs**: season (optional)
- **Outputs**: `{ total_players_predicted, squad_predicted_avg, squad_season_avg, trend_summary: { improving_count, declining_count, stable_count }, fatigue_concern_count, top_3_improving, top_3_declining, fatigue_concern_players, narrative }`
- **Business Value**: Squad rotation planning, fatigue management, form tracking
- **Role**: Head Coach, Assistant Coach

## Metadata

### `GET /metadata/players`
- **Purpose**: List players with metadata filters
- **Inputs**: position, min_age, max_age, season (all optional)
- **Outputs**: Currently "No metadata found. Run pipeline/metadata_loader.py first."
- **Business Value**: Filtered player catalog for scouting
- **Role**: Scout, Analyst

### `GET /metadata/players/{player_id}`
- **Purpose**: Full metadata for a player
- **Inputs**: player_id (path)
- **Outputs**: Unknown — data not loaded
- **Business Value**: Player biographical info
- **Role**: All roles

### `GET /metadata/player/search`
- **Purpose**: Search players by name
- **Inputs**: query (required, min 1 char)
- **Outputs**: Unknown — data not loaded
- **Business Value**: Player lookup
- **Role**: All roles

## Position KPI

### `GET /position-kpi/positions`
- **Purpose**: List granular positions
- **Inputs**: None
- **Outputs**: `{ positions: [{ position, short }] }` — 8 positions (GK, CB, FB, DMF, CMF, AMF, WG, ST)
- **Business Value**: Position taxonomy
- **Role**: All roles

### `GET /position-kpi/player/{player_id}`
- **Purpose**: Position-specific KPIs for a player
- **Inputs**: player_id (path), match_id (optional), season (optional)
- **Outputs**: "Position KPI data not available" — not populated
- **Business Value**: Position-specific performance metrics
- **Role**: Analyst

### `GET /position-kpi/compare`
- **Purpose**: Compare position KPIs across players
- **Inputs**: player_ids (comma-separated), match_id (optional), season (optional)
- **Outputs**: Not populated
- **Business Value**: Position-specific player comparison
- **Role**: Analyst, Scout

### `GET /position-kpi/distribution/{position}`
- **Purpose**: KPI distribution for a granular position
- **Inputs**: position (path), season (optional)
- **Outputs**: Not populated
- **Business Value**: Performance distribution benchmarking
- **Role**: Analyst

### `GET /position-kpi/rankings`
- **Purpose**: Rank players by position KPI
- **Inputs**: position (optional), min_matches (default 3), limit (default 20), season (optional)
- **Outputs**: Not populated
- **Business Value**: Position-specific leaderboards
- **Role**: Analyst, Scout

## Benchmark

### `GET /benchmark/{position_group}`
- **Purpose**: Position benchmark weights and averages
- **Inputs**: position_group (path), season (optional)
- **Outputs**: `{ position_group, short_label, is_granular, averages: {}, weights }` — weights available, averages empty
- **Business Value**: Score weight transparency, position-group profiles
- **Role**: Analyst

## Validation

### `GET /validate/metrics`
- **Purpose**: Full formula audit and data validation
- **Inputs**: None
- **Outputs**: `{ summary: { total_findings, critical_count, high_count, medium_count, low_count, fixed_count, pending_count }, findings: [{ metric, severity, finding, recommendation, status }] }` — 35 findings
- **Business Value**: Data quality assurance, formula transparency — exceptional for a sports analytics product
- **Role**: Analyst, Data Scientist

### `GET /validate/formulas`
- **Purpose**: Detailed formula breakdown
- **Inputs**: None
- **Outputs**: Every score formula with inputs, weights, range, and notes
- **Business Value**: Full explainability for stakeholders
- **Role**: Analyst, Head Coach

---

# 3. Assistant Coach Opportunities

## How Every Endpoint Serves an Assistant Coach

### Player Endpoints
| Endpoint | Assistant Coach Use | Dashboard Widgets | Charts | KPIs | Reports |
|----------|-------------------|-------------------|--------|------|---------|
| `player/score` | Weekly player performance review, position-specific evaluation | Player Scorecard, Dimension Radar, Trend Arrow | Radar chart, Gauge chart | Overall score, 7 dimension scores, position fit | Individual Performance Report |
| `player/stats` | Detailed match analysis, identify specific skill gaps | Per-match stat table, Dimension breakdown card | Bar chart (dimensions), Comparison bars | Pass accuracy, xG, dribble success, distance | Match Stats Breakdown |
| `player/history` | Form tracking, performance over season | Form timeline, Mini score cards | Line chart (score over season), VAEP trend | Score average, trend direction | Season Performance Timeline |
| `player/compare` | Selection decisions, squad rotation | Side-by-side comparison, Win/loss highlights | Radar comparison, Bar comparison | Head-to-head metrics, percentiles | Player Comparison Report |
| `player/head-to-head` | Tactical matchup analysis, direct opponent comparison | H2H stats table, Insight cards | Dual radar, Shared match timeline | H2H wins per metric, VAEP difference | Head-to-Head Analysis |
| `player/match-log` | Post-match debrief, timeline review | Timeline event stream, Per-minute chart | Event timeline, Shot map | Key passes, pressures, dribbles, xG flow | Match Log Report |
| `player/tactical-board` | Formation review, passing patterns, positional discipline | Formation visualization, Pass network, Heatmap | SVG pitch with positions, Network graph, Heatmap grid | Pass connections, formation shape, positioning | Tactical Review Report |

### Squad/Team Endpoints
| Endpoint | Assistant Coach Use | Dashboard Widgets | Charts | KPIs | Reports |
|----------|-------------------|-------------------|--------|------|---------|
| `squad-scores` | Weekly squad performance, identify top/declining players | Squad ranking table, Form cards, Insights panel | Score distribution histogram, Last 5 mini-sparklines | Squad avg, top performer, declining players | Squad Performance Review |
| `season-trends` | Season narrative, identifying patterns | Score evolution, Form cards, Heatmap, Scatter plot | Multi-line score evolution, Heatmap grid, Scatter (score vs VAEP) | Season avg, goal tally, pass accuracy, xG | Season Trends Report |
| `team/summary` | Team-level performance insight | Team stat card, Player ranking | Team comparison bars | Team avg score, possession, pass accuracy | Team Summary Report |

### Advanced Analysis Endpoints
| Endpoint | Assistant Coach Use | Dashboard Widgets | Charts | KPIs | Reports |
|----------|-------------------|-------------------|--------|------|---------|
| `forecast` | Next-match planning, set realistic expectations | Prediction card with confidence range, Trend arrow | Line chart with prediction band, Gauge | Predicted score, confidence interval, trend | Next-Match Forecast |
| `anomalies` | Identify when/why a player underperformed | Anomaly alert cards, Pattern timeline | Z-score distribution, Time-series with anomaly markers | Anomaly rate, severity, contextual triggers | Anomaly Detection Report |
| `similar` | Find tactical alternatives, substitution planning | Similarity cards, Replacement ranking | Dimensional radar (target vs similar) | Similarity score, dimension proximity | Similar Players Report |
| `consistency` | Lineup reliability, rotation planning | Consistency score card, Dimension stability | Dimension CV bar chart, Autocorrelation indicator | Consistency score, CV, MAD, label | Consistency Analysis |
| `momentum` | Hot/cold player detection, form-based selection | Momentum indicator, Streak display, Direction arrow | EWMA line, Recent vs season average | Momentum score, statistical significance | Momentum Report |
| `injury-risk` | Workload management, proactive rotation | Risk gauge, Factor breakdown, Recommendations | Risk contribution pie, ACWR timeline | Risk score/level, ACWR, fatigue drop | Injury Risk Assessment |
| `top-performers` | Team of the week/month/season | Leaderboard table, Position filters | Bar chart (top N) | Overall score, momentum, consistency | Top Performers Report |

### Coaching Endpoints
| Endpoint | Assistant Coach Use | Dashboard Widgets | Charts | KPIs | Reports |
|----------|-------------------|-------------------|--------|------|---------|
| `player/coaching` | Individual training focus, strength/weakness communication | Strength/weakness cards, Priority badge | Dimension gauge, Priority distribution | Weakest dimension, strongest dimension | Player Coaching Brief |
| `coaching/comprehensive` | One-stop player profile for coach meetings | All modules combined, Priority actions list | Combined dashboard from all modules | All KPIs in one view | Player Comprehensive Report |
| `predict/player` | Match-day preparation, set expectations per player | Prediction card, Fatigue indicator, Range bar | Predicted vs actual comparison | Predicted score, fatigue concern, dimension forecasts | Match-Day Prediction Brief |
| `predict/squad` | Rotation decisions, identify tired players | Squad prediction table, Fatigue alerts | Improving/declining breakdown, Fatigue highlight | Squad predicted avg, improving count, fatigue count | Squad Rotation Plan |

---

# 4. Feature Ideas

## 20 Assistant Coach Pages

| # | Page Name | Primary Endpoint(s) | Purpose |
|---|-----------|-------------------|---------|
| 1 | **Match Day Brief** | `predict/squad`, `predict/player/{id}` | Pre-match squad overview with predictions and fatigue alerts |
| 2 | **Post-Match Report** | `match/report/{id}`, `squad-scores`, `tactical-board` | Full match debrief with ratings, stats, and tactical review |
| 3 | **Squad Performance Review** | `squad-scores`, `season-trends` | Weekly squad scorecard with rankings and trends |
| 4 | **Player Profile** | `coaching/comprehensive`, `player/score` | All-in-one player view with scores, coaching, forecast, anomalies |
| 5 | **Head-to-Head Comparison** | `head-to-head`, `compare` | Two-player deep comparison with shared match history |
| 6 | **Form Tracker** | `player/history`, `momentum` | Form timeline with momentum indicators and change points |
| 7 | **Forecast Center** | `forecast`, `predict/player/{id}` | Next-match predictions with confidence intervals |
| 8 | **Injury Risk Board** | `injury-risk` | Squad-wide injury risk with ACWR monitoring |
| 9 | **Anomaly Alerts** | `anomalies` | Anomalous performance detection across the squad |
| 10 | **Consistency Dashboard** | `consistency` | Player reliability scores with dimension breakdown |
| 11 | **Similar Players Finder** | `similar` | Tactical alternatives and replacement scouting |
| 12 | **Tactical Review** | `tactical-board` | Formation, pass network, heatmap analysis per match |
| 13 | **Season Trends** | `season-trends` | Season-wide metric evolution, rankings, heatmap |
| 14 | **Top Performers** | `top-performers` | League/squad leaderboards by multiple metrics |
| 15 | **Team Report** | `team/summary` | Team-level performance summary |
| 16 | **Match Timeline** | `match-log`, `match/events` | Event-by-event match reconstruction |
| 17 | **Position Dashboard** | `position-stats`, `benchmark`, `position-kpi` | Position-group performance and benchmarking |
| 18 | **Squad Rotation Planner** | `predict/squad`, `injury-risk`, `momentum` | Smart squad selection with fatigue, form, and risk optimization |
| 19 | **Training Focus** | `player/coaching`, `coaching/comprehensive` | Individualized training recommendations based on weak dimensions |
| 20 | **Data Quality Monitor** | `validate/metrics`, `validate/formulas` | Formula transparency and data health dashboard |

## 50 Dashboard Widgets

### Score & Performance (10)
1. Overall Score Gauge (0-10)
2. 7-Dimension Radar Chart
3. Position Fit Score Card
4. VAEP Rating Sparkline
5. Percentile Rank Badge (in team/league/position)
6. Score Trend Arrow (Improving/Stable/Declining)
7. Last 5 Scores Mini-Sparkline
8. Performance Cluster Label
9. Dimension Score Distribution Bar
10. Score vs VAEP Scatter Dot

### Stats & Events (8)
11. Match Stats Summary Table
12. xG per Shot Bar
13. Pass Accuracy Percentage Ring
14. Dribble Success Rate Gauge
15. Distance Covered Trendline
16. Pressure Regains Counter
17. Ball Retention Rate Card
18. Progressive Pass Count Bar

### Form & Trends (7)
19. Season Score Evolution Line Chart
20. Momentum Score Indicator
21. Consistency Score Card with Label
22. Form Card (Last 10 matches heatmap)
23. Match-by-Match Score Timeline
24. Dimension Consistency CV Bars
25. First Half vs Second Half Performance

### Predictions & Forecast (6)
26. Predicted Next Score with Confidence Range
27. Forecast Trend Line with Confidence Band
28. Physical Prediction Card (actions, distance, pressures)
29. Fatigue Context Alert
30. Dimension-wise Forecast Bars
31. Predicted vs Actual Comparison

### Anomaly Detection (4)
32. Anomaly Alert Counter
33. Anomaly Severity Badges
34. Z-Score Distribution Histogram
35. Contextual Anomaly Timeline

### Injury & Workload (5)
36. Injury Risk Gauge (Low/Moderate/High)
37. Risk Factor Contribution Pie
38. ACWR Trendline
39. Workload (total actions) Timeline
40. Second-Half Activity Drop Indicator

### Tactical (5)
41. Formation Visual (SVG pitch)
42. Pass Network Graph (nodes + edges)
43. Team Heatmap Grid
44. Key Pass Connections Card
45. Attacking/Defensive Pattern Notes

### Comparison (5)
46. Player A vs Player B Radar Overlay
47. H2H Metric Win Counter
48. Shared Match Timeline
49. Dimensional Gap Highlight
50. Squad Ranking Position Badge

## 50 Football Insights (Generated from API Data)

### Performance & Scoring (10)
1. "Player X's shooting score (8.2) is 40% above position average — elite finisher"
2. "Player Y's pressing score (1.7) is the weakest dimension — needs tactical discipline work"
3. "Player Z's behavioral score (10.0) is perfect — model professional"
4. "Movement score gap of +4.3 between Player A and B is the largest dimension difference"
5. "Player X shows 100th percentile in-team — top performer this season"
6. "Position fit score 7.36 — player exceeds position expectations by 47%"
7. "Player Y classified as 'Pressing Machine' cluster — high-energy defensive forward"
8. "VAEP offensive value 0.80 vs defensive 0.46 — primarily attack contributor"
9. "Performance trend 'Declining' — slope -4.2 over recent matches — needs intervention"
10. "Score distribution: 35.4% of matches in 3-5 range, 0.6% in 8-9 — consistency issue"

### Form & Momentum (8)
11. "Momentum score -0.04, Neutral — no significant form shift detected"
12. "Recent 5-match average (7.07) exceeding season average (6.78) — positive trend"
13. "Change point detected at match 5 — score dropped to 2.71, then recovered to 7.37"
14. "Consistency score 8.2/10 — 'Very Consistent' — reliable for tactical roles"
15. "Pressing dimension most variable (CV 0.389) — investigate tactical role changes"
16. "Second-half consistency improving (MAD 0.045 vs first-half 0.094) — fitness improving"
17. "Last 10 match trend: UP (+0.2) — modest improvement in final third of season"
18. "Form card shows 3 consecutive scores above 7.0 — hot streak"

### Predictions (7)
19. "Predicted next score: 7.04 (range 6.15-7.92) with 89% confidence interval"
20. "Technical prediction: 5.92 — slightly below season average — regression expected"
21. "Physical prediction: 199 actions, 7,090m distance — normal workload expected"
22. "Fatigue concern detected for 2 players — rotation recommended"
23. "Squad predicted average 5.05 — in line with season average 5.02"
24. "7 players improving, 6 declining, 10 stable — balanced form profile"
25. "Passing predicted at 6.58 (trend -0.024) — slight decline in build-up contribution"

### Anomalies & Risk (8)
26. "2 underperformance anomalies detected — Z-score 3.90 on match vs Las Palmas"
27. "Anomaly in match vs RC Deportivo: 347 actions but 7.85 score — high-event outlier"
28. "Anomaly rate 18.2% — roughly 1 in 5 matches is unusual for this player"
29. "Injury risk: Moderate (4.0/10) — monitor training intensity"
30. "High workload (avg 224 actions) — primary risk factor contributing 2.0 points"
31. "Behavioral risk contributing 1.4 — discipline concerns flagged"
32. "ACWR 0.51 — within acceptable range, no workload imbalance"
33. "Fatigue drop of 4.6% second half — monitor if sustained across consecutive matches"

### Tactical (7)
34. "4-3-3 formation with 2.42 xG from 12 shots — high chance-creation volume"
35. "Pass network shows strong left-side bias (Alba → Neymar, 20 passes)"
36. "Central defensive duo (Piqué-Mascherano) completed 18 passes — build-up foundation"
37. "66.1% possession — dominance through patient build-up"
38. "121 pressures executed — high pressing volume disrupting opponent build-up"
39. "Squad average 5.35 — below typical performance, consider tactical adjustments"
40. "Opponent weakness: exploit half-spaces with flank overloads"

### Squad & Team (8)
41. "Squad avg 5.35 this season — Mesi leads at 6.78, 28% above squad mean"
42. "Three positional groups represented: 5 Attackers, 3 Midfielders, 7 Defenders + GK"
43. "Season xG total 91.43 — attacking output well above competition average"
44. "141 goals scored at 3.71 per match — elite conversion rate"
45. "Dribble success rate 61.8% — balanced risk/reward in 1v1 situations"
46. "Score heatmap shows concentration in 5-6 range — tight performance band"
47. "2 players below baseline — immediate coaching attention required"
48. "Season best match avg 6.31, worst 4.52 — 1.79 point range of squad performance"

### Coaching & Development (4)
49. "Shooting score 0.0 — critical weakness for an attacker, prioritize finishing drills"
50. "Behavioral mastery (10.0) — leverage for leadership roles in attacking patterns"

## 20 Automated Reports

| # | Report Name | Frequency | Data Sources |
|---|-------------|-----------|-------------|
| 1 | **Match Day Brief** | Pre-match | `predict/squad`, `predict/player`, `injury-risk` |
| 2 | **Post-Match Report Card** | Post-match | `match/report`, `squad-scores`, `tactical-board` |
| 3 | **Weekly Squad Review** | Weekly | `squad-scores`, `season-trends`, `top-performers` |
| 4 | **Player Performance Profile** | On-demand | `coaching/comprehensive`, `player/score`, `player/stats` |
| 5 | **Head-to-Head Analysis** | Pre-match | `head-to-head` |
| 6 | **Form & Momentum Report** | Weekly | `momentum`, `player/history`, `consistency` |
| 7 | **Forecast & Prediction Summary** | Pre-match | `forecast`, `predict/player` |
| 8 | **Injury Risk Watchlist** | Weekly | `injury-risk` |
| 9 | **Anomaly Alert Report** | After each match | `anomalies` |
| 10 | **Consistency Rankings** | Monthly | `consistency`, `top-performers` |
| 11 | **Similar Players Scouting Report** | On-demand | `similar` |
| 12 | **Tactical Review** | Post-match | `tactical-board`, `match/events` |
| 13 | **Season Trends Analysis** | Monthly/Quarterly | `season-trends` |
| 14 | **Top Performers Leaderboard** | Weekly/Monthly | `top-performers` |
| 15 | **Squad Rotation Recommendation** | Pre-match week | `predict/squad`, `injury-risk`, `momentum` |
| 16 | **Training Focus Areas** | Weekly | `player/coaching`, `coaching/player` |
| 17 | **Dimension Gap Analysis** | Monthly | `player/stats`, `benchmark` |
| 18 | **Squad Performance Heatmap** | Monthly | `season-trends` |
| 19 | **Data Quality & Formula Audit** | Quarterly | `validate/metrics`, `validate/formulas` |
| 20 | **Season Summary** | End of season | All endpoints |

---

# 5. Architecture Mapping

## Module: Match Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `match/{id}/analysis-complete` | match_id, season | (500 error - needs fix) | Combined formation + stats + timeline + ratings |
| `match/{id}/report` | match_id, season | Player ratings for both teams | Post-match report, player ratings |
| `match/{id}/events` | match_id, season, filters | Event stream (paginated) | Timeline, event reconstruction, custom analysis |
| `match/list` | season | Match list with scores | Match selector, calendar |

## Module: Team Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `team/{id}/summary` | team_id, match_id, season | Team summary | Team performance dashboard |
| `team/{id}/heatmap` | team_id, match_id, player_id, season | Heatmap grid | Positional heatmap visualization |

## Module: Player Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/list` | season | Full player catalog | Player directory, search |
| `player/{id}/score` | player_id, match_id, season | Multi-dimensional scores | Player scorecard |
| `player/{id}/stats` | player_id, match_id, season | Raw per-match stats | Match stats breakdown |
| `player/{id}/history` | player_id, season_id, season | Match history timeline | Form tracker |
| `player/{id}/profile/{name}` | player_name, match_id, season | Full profile with images + match log | Player profile page |
| `player/{id}/evolution` | player_id, season | (empty) | Year-over-year development (not available) |
| `player/compare` | player_ids, match_id, season | Multi-player comparison | Selection comparison |
| `player/head-to-head` | p1, p2, match_id, context, season | Deep H2H with insights | Tactical matchup |
| `player/dashboard/{name}` | player_name, match_id | Base64 chart images | Server-rendered dashboard |
| `player/dashboard-data/{name}` | player_name, match_id | Chart-ready JSON | Frontend-rendered dashboard |
| `player/match-log` | match_id, season | Per-match detailed log | Match debrief |
| `player/tactical-board` | match_id, season | Formation + pass network + heatmap | Tactical review |

## Module: Tactical Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/tactical-board` | match_id, season | Formation, pass network, heatmap, notes | Tactical review, formation analysis |
| `position-kpi/positions` | None | 8-position taxonomy | Position reference |
| `position-kpi/player/{id}` | player_id, match_id, season | (not available) | Position-specific KPIs |
| `position-kpi/compare` | player_ids, match_id, season | (not available) | Position-based comparison |
| `position-kpi/rankings` | position, min_matches, limit, season | (not available) | Position leaderboards |

## Module: Opposition Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| *(No dedicated opposition endpoints)* | — | — | — |
| `squad-scores` (with match_id) | match_id, season | Opponent team comparison | Opposition performance context |
| `coaching/squad/{match_id}` | match_id, season | Opponent-specific advice | Opposition weakness identification |
| `tactical-board` | match_id, season | Both teams' formation | Opposition formation analysis |

## Module: Performance Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/score` | player_id, match_id, season | 7-dimension scores + overall | Performance scoring |
| `player/stats` | player_id, match_id, season | Raw event stats | Statistical performance |
| `top-performers` | min_matches, position, sort_by, limit, season | Ranked leaderboard | Performance rankings |
| `benchmark/{position}` | position_group, season | Position weights + averages | Performance benchmarking |
| `season-trends` | season | Season-wide metrics | Performance trends |
| `squad-scores` | match_id, season | Squad performance | Squad performance |

## Module: Set Pieces
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| *(No dedicated endpoints)* | — | — | — |
| `match/events` (filter event_type) | match_id, event_type | Raw set piece events | Set piece extraction |

## Module: Passing Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/stats` → passing | player_id, match_id, season | Passes, accuracy, progressive, under pressure | Passing metrics |
| `player/score` → passing_score | player_id, match_id, season | Normalized passing score | Passing quality |
| `tactical-board` → pass_network | match_id, season | Pass network edges | Passing connections |
| `season-trends` → pass_accuracy | season | Per-match passing trends | Season passing evolution |

## Module: Possession
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `squad-scores` → team_stats.possession_pct | match_id, season | Possession percentage | Possession dominance |
| `player/stats` → ball_retention_rate | player_id, match_id, season | Individual retention | Ball retention quality |
| `player/stats` → ball_receipts | player_id, match_id, season | Receipts count | Involvement metric |

## Module: Defensive Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/stats` → pressing | player_id, match_id, season | Pressures, regains, efficiency | Defensive work rate |
| `player/score` → pressing_score | player_id, match_id, season | Normalized pressing | Defensive quality |
| *(Missing: tackles, interceptions, blocks, clearances, aerial duels)* | — | — | — |

## Module: Shooting Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/stats` → shooting | player_id, match_id, season | Shots, on-target, xG, goals | Shooting volume + quality |
| `player/score` → shooting_score | player_id, match_id, season | Normalized shooting | Finishing quality |
| `season-trends` → xg/player | season | Per-match xG trends | xG evolution |

## Module: Transition Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| *(No dedicated endpoints)* | — | — | — |
| `match/events` (counterpress filter) | match_id, event_type | Counterpress events | Transition moments |
| `player/stats` → progressive_passes | player_id, match_id, season | Progressive passing | Transition passing |
| `player/stats` → progressive_carries | player_id, match_id, season | Progressive carries | Transition carrying |

## Module: Physical Analysis
| Endpoint | Inputs | Outputs | Mapped Features |
|----------|--------|---------|-----------------|
| `player/stats` → physical | player_id, match_id, season | Total actions, distance, activity drop | Physical output |
| `player/score` → physical_score | player_id, match_id, season | Normalized physical | Physical quality |
| `injury-risk` | player_id, season | Risk score, ACWR, workload | Injury prevention |
| `predict/player` → physical_prediction | player_id, season | Predicted actions, distance, pressures | Physical forecasting |
| `predict/player` → fatigue_context | player_id, season | Fatigue alerts | Fatigue monitoring |

---

# 6. Final Assessment

## What the API Does Best

1. **Multi-Dimensional Performance Scoring** — 7 interpretable dimension scores (passing, shooting, positioning, pressing, movement, physical, behavioral) that map directly to football concepts. Coaches can say "fix your pressing" instead of "increase your normalized pressure regain z-score."

2. **ML-Powered Analytics with Transparency** — Forecasting (linear regression with R²), anomaly detection (z-score), momentum (EWMA + t-test), consistency (MAD + CV + autocorrelation), injury risk (ACWR), and player similarity (distance metric). Every formula is publicly documented with known limitations.

3. **VAEP Framework Integration** — VAEP (Valuing Actions by Estimating Probabilities) provides offensive and defensive contribution values, bridging the gap between raw events and match outcome impact.

4. **Coaching-First Design** — The coaching endpoints (`/coaching/squad`, `/coaching/player`, `/coaching/comprehensive`) translate data into natural-language suggestions prioritized by urgency. This is rare in sports analytics APIs.

5. **Full Tactical Context** — Formation, pass network, heatmap, SVG-positioned player coordinates — enabling visual tactical analysis without a separate provider.

6. **Complete Season Coverage** — 11 seasons (2010/2011 through 2020/2021), 38 matchweeks per season, ~3,287 events per match — rich dataset.

7. **Self-Auditing** — The `/validate/metrics` and `/validate/formulas` endpoints are exceptional. 35 documented findings with severity, recommendations, and fix status. This level of transparency builds trust.

## What Data Is Missing

### Critical Gaps
1. **Set Pieces** — No corner, free-kick, throw-in, or penalty analysis. A major gap for modern football analytics
2. **Defensive Events** — No tackles, interceptions, blocks, clearances, aerial duels, or recoveries
3. **Transition Moments** — No counter-attack detection, fast-break analysis, or transition phases
4. **Possession Phases** — No build-up, progression, final-third, or low/high block classification
5. **Opposition Profiling** — No opponent weakness identification, formation tendencies, or pattern detection
6. **Physical/Fitness** — Only event-derived metrics (distance, actions). No GPS, heart rate, accelerometer, or wellness data
7. **Match Context** — No referee data, weather, venue attendance, or match importance classification

### Important Gaps
8. **Head-to-Head vs Specific Opponents** — Can compare players, but cannot ask "how does this player perform specifically against Atlético Madrid?"
9. **Formation Impact** — Cannot analyze how a player's performance changes with formation changes
10. **Substitution Impact** — Event data exists but no substitution analysis (impact of subs on team performance)
11. **Position KPI Data** — Endpoints exist but return "data not available" — not populated
12. **Player Metadata** — Not loaded ("run metadata_loader.py first"). Missing age, nationality, height, preferred foot, contract info
13. **Player Evolution** — Endpoint returns empty — no year-over-year tracking yet
14. **Match Analysis Complete** — Returns 500 error — needs investigation/fix
15. **Season Players / Position Stats** — 500 errors — needs investigation

### Nice-to-Have Gaps
16. **Live/Real-Time** — Entirely post-match
17. **Video Integration** — No event-to-video clip linking
18. **Scouting/Recruitment** — No market values, agent info, transfer probability
19. **Youth/Academy** — Only first-team data
20. **Psychological** — No mental readiness, sleep, stress, recovery quality

## Top 10 Assistant Coach Features Buildable Immediately

| # | Feature | Endpoints Used | Effort | Impact |
|---|---------|---------------|--------|--------|
| 1 | **Match Day Brief** | `predict/squad`, `predict/player/{id}`, `injury-risk`, `momentum` | Low | High — every match day |
| 2 | **Post-Match Player Report** | `coaching/comprehensive`, `player/score`, `player/match-log` | Low | High — immediate post-match feedback |
| 3 | **Squad Performance Dashboard** | `squad-scores`, `season-trends`, `top-performers` | Low | High — weekly review |
| 4 | **Player Profile Page** | `coaching/comprehensive`, `player/history`, `tactical-board`, `player/stats` | Medium | Very High — single source of truth |
| 5 | **Head-to-Head Comparison** | `head-to-head`, `player/compare`, `player/score` | Low | Medium — selection decisions |
| 6 | **Injury Risk Watchlist** | `injury-risk`, `predict/squad` (fatigue_concern_players) | Low | Medium — proactive rotation |
| 7 | **Tactical Review Board** | `tactical-board`, `match/report`, `match/events` | Medium | High — post-match tactical analysis |
| 8 | **Form & Momentum Tracker** | `momentum`, `consistency`, `player/history` | Low | Medium — lineup decisions |
| 9 | **Anomaly Alert System** | `anomalies`, `player/history` | Low | High — early warning for problems |
| 10 | **Top Performers Leaderboard** | `top-performers`, `season-trends` (rankings) | Low | Medium — motivation + recognition |

---

*Report generated by analyzing 38 API endpoints across 13 tags, with live responses from the 2015/2016 La Liga season (Barcelona squad data).*
