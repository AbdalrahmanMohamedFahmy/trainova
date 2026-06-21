//seson list
export interface SeasonsListResponse {
    seasons: Season[];
}

export interface Season {
    competition_id: number;
    season_id:      number;
    label:          string;
}
// match log res
export interface MatchLogResponse {
    matches: Detail[];
    detail:  Detail;
}

export interface Detail {
    match_id:        number;
    match_week:      number;
    date:            Date;
    home_team:       string;
    away_team:       string;
    home_score:      number;
    away_score:      number;
    score:           string;
    result:          Result;
    is_home:         boolean;
    opponent:        string;
    squad_avg_score: number;
    possession:      number;
    total_shots:     number;
    total_xg:        number;
    goals_for:       number;
    goals_against:   number;
    players?:        Player[];
    events?:         Event[];
    xg_flow?:        number[];
}

export interface Event {
    minute:      number;
    period:      number;
    event_type:  EventType;
    player_name: string;
    outcome:     Outcome;
    xg:          number | null;
}

export enum EventType {
    BadBehaviour = "Bad Behaviour",
    BallReceipt = "Ball Receipt*",
    BallRecovery = "Ball Recovery",
    Block = "Block",
    Carry = "Carry",
    Clearance = "Clearance",
    Dispossessed = "Dispossessed",
    Dribble = "Dribble",
    DribbledPast = "Dribbled Past",
    Duel = "Duel",
    FoulCommitted = "Foul Committed",
    FoulWon = "Foul Won",
    GoalKeeper = "Goal Keeper",
    HalfEnd = "Half End",
    HalfStart = "Half Start",
    InjuryStoppage = "Injury Stoppage",
    Interception = "Interception",
    Miscontrol = "Miscontrol",
    Pass = "Pass",
    PlayerOff = "Player Off",
    PlayerOn = "Player On",
    Pressure = "Pressure",
    Shot = "Shot",
    StartingXI = "Starting XI",
    Substitution = "Substitution",
    TacticalShift = "Tactical Shift",
}

export enum Outcome {
    Blocked = "Blocked",
    Goal = "Goal",
    Nan = "nan",
    OffT = "Off T",
    Saved = "Saved",
}

export interface Player {
    player_id:            number;
    player_name:          string;
    initials:             string;
    position_group:       string;
    overall_score:        number;
    vaep_rating:          number;
    passes:               number;
    pass_accuracy:        number;
    shots:                number;
    xg:                   number | null;
    dribbles:             string;
    dribble_success_rate: number;
}

export enum Result {
    D = "D",
    L = "L",
    W = "W",
}


//TactticalBoardResponse 

export interface TacticalBoardResponse {
    match_context:     MatchContext;
    formation:         string;
    formation_raw:     string;
    players:           PlayerTactical[];
    pass_network:      PassNetwork[];
    heatmap_grid:      Array<number[]>;
    notes:             Note[];
    available_matches: AvailableMatch[];
}

export interface AvailableMatch {
    match_id:   number;
    match_week: number;
    label:      string;
}

export interface MatchContext {
    match_id:   number;
    match_week: number;
    match_date: Date;
    home_team:  string;
    away_team:  string;
    home_score: number;
    away_score: number;
    score:      string;
    result:     string;
    is_home:    boolean;
    opponent:   string;
}

export interface Note {
    type:  string;
    icon:  string;
    title: string;
    text:  string;
}

export interface PassNetwork {
    from_player_id: number;
    to_player_id:   number;
    count:          number;
    from_initials:  string;
    to_initials:    string;
}

export interface PlayerTactical {
    player_id:      number;
    player_name:    string;
    initials:       string;
    jersey_number:  number;
    position_group: string;
    overall_score:  number;
    svg_x:          number;
    svg_y:          number;
    stats:          { [key: string]: number | null };
}