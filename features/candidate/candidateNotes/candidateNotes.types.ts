// ============================================================
// TYPES
// ============================================================

export interface CandidateNote {
  id: string;
  text: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  totalCount: number;
}

export interface FetchNotesParams {
  candidateId: string;
  pageNumber?: number;
  pageSize?: number;
}

export interface AddNotePayload {
  candidateId: string;
  text: string;
}

export interface DeleteNotePayload {
  candidateId: string;
  noteId: string;
}

export interface CandidateNotesState {
  list: CandidateNote[];
  count: number;
  isLoading: boolean;
  error: string | null;
  isMutating: boolean;
  mutationError: string | null;
}