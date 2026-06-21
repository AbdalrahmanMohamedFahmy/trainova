// ============================================================
// BARREL EXPORT
// بيسمح إنك تستورد أي حاجة من الفولدر باستخدام:
// import candidatesReducer, { fetchCandidates, ... } from "@/features/candidate/candidates";
// ============================================================

export * from "./candidates.types";
export * from "./candidates.thunks";
export { initialState } from "./candidates.initialState";
export { setFilters, resetFilters } from "./candidates.slice";
export { default } from "./candidates.slice";