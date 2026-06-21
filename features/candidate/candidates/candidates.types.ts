// ============================================================
// ENUMS
// ============================================================

// Flags Enum - ممكن يتجمع أكتر من قيمة مع بعض بالـ OR (|)
// مثال: Shortlisted | Watched = 1 | 4 = 5 (يعني اللاعب الاتنين مع بعض)
export enum CandidateStatus {
  None = 0,
  Shortlisted = 1,
  OnTrial = 2,
  Watched = 4,
  Rejected = 8,
  Signed = 16,
}

// Enum عادي - كل لاعب له قيمة واحدة بس
export enum Position {
  GK = 1,
  CB = 2,
  LB = 3,
  RB = 4,
  CDM = 5,
  CM = 6,
  CAM = 7,
  RW = 8,
  LW = 9,
  ST = 10,
}

// ============================================================
// LABELS (عشان تعرضهم في الـ UI)
// ============================================================

export const PositionLabels: Record<Position, string> = {
  [Position.GK]: "GK",
  [Position.CB]: "CB",
  [Position.LB]: "LB",
  [Position.RB]: "RB",
  [Position.CDM]: "CDM",
  [Position.CM]: "CM",
  [Position.CAM]: "CAM",
  [Position.RW]: "RW",
  [Position.LW]: "LW",
  [Position.ST]: "ST",
};

export const StatusLabels: Record<CandidateStatus, string> = {
  [CandidateStatus.None]: "None",
  [CandidateStatus.Shortlisted]: "Shortlisted",
  [CandidateStatus.OnTrial]: "On Trial",
  [CandidateStatus.Watched]: "Watched",
  [CandidateStatus.Rejected]: "Rejected",
  [CandidateStatus.Signed]: "Signed",
};

// ============================================================
// FLAG HELPERS (خاصين بـ CandidateStatus بس، مش Position)
// ============================================================

// هل الـ value فيه الـ flag ده؟
export const hasStatus = (value: number, flag: CandidateStatus): boolean =>
  (value & flag) === flag;

// إضافة flag جديد على القيمة الحالية
export const addStatus = (value: number, flag: CandidateStatus): number =>
  value | flag;

// شيل flag من القيمة الحالية
export const removeStatus = (value: number, flag: CandidateStatus): number =>
  value & ~flag;

// رجع كل الـ statuses الفعالة كمصفوفة (عشان تعرضهم كـ badges مثلاً)
export const getActiveStatuses = (value: number): CandidateStatus[] =>
  (Object.values(CandidateStatus).filter(
    (v) => typeof v === "number"
  ) as CandidateStatus[]).filter((flag) => hasStatus(value, flag));

// ============================================================
// TYPES
// ============================================================

export interface Candidate {
  id: string;
  fullName: string;
  age: number;
  position: Position;
  currentTeamName: string;
  nationality: string;
  scoutRating: number;
  status: number;
  shortlistRank: number;
  isOnTrial: boolean;
  pace: number;
  shooting: number;
  dribbling: number;
  passing: number;
  physicality: number;
  positioning: number;
  defending: number;
  vision: number;
  dateOfBirth: string | null;
  contractEnd: string | null;
  marketValue: number;
  agent: string;
  matchesWatchedCount: number;
  notesSnippet: string | null;
}

export interface CandidatesFilters {
  candidateId?: string;
  currentTeamName?: string;
  minAge?: number;
  maxAge?: number;
  searchTerm?: string;
  position?: Position;
  status?: number;
  dateFrom?: string;
  dateTo?: string;
  pageNumber?: number;
  pageSize?: number;
  sortColumn?: string;
  sortDirection?: string;
}

// شكل البودي بتاع إنشاء كانديدت جديد (POST /api/profiles/candidates)
export interface CreateCandidatePayload {
  fullName: string;
  age: number;
  currentTeamName: string;
  injuryRisk: number;
  performanceLevel: number;
  scoutRating: number;
  dateOfBirth: string;
  height: number;
  weight: number;
  preferredFoot: string;
  nationality: string;
  contractEnd: string;
  marketValue: number;
  agent: string;
  pace: number;
  shooting: number;
  dribbling: number;
  passing: number;
  physicality: number;
  positioning: number;
  defending: number;
  vision: number;
  shortlistRank: number;
  matchesWatchedCount: number;
  position: Position;
}

// شكل البودي بتاع تغيير الـ status (POST /api/profiles/candidates/{id}/status)
export interface UpdateStatusPayload {
  id: string;
  status: CandidateStatus;
  add: boolean;
}

export interface CandidatesState {
  list: Candidate[];
  filters: CandidatesFilters;
  count: number;
  totalCount: number;
  isLoading: boolean;
  error: string | null;
  // حالات تحميل منفصلة للعمليات (create/delete/status) عشان مش نأثر على isLoading بتاع الجدول
  isMutating: boolean;
  mutationError: string | null;
}