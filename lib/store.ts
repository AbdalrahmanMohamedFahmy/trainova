import { configureStore } from "@reduxjs/toolkit";
import candidatesReducer from "../features/candidate/candidates";
import candidateNotesReducer from "../features/candidate/candidateNotes";
import candidateMatchesReducer from "../features/candidate/matches";
import candidateSeasonStatisticsReducer from "../features/candidate/seasonStatistics";

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
    candidateNotes: candidateNotesReducer,
    candidateMatches: candidateMatchesReducer,
    candidateSeasonStatistics: candidateSeasonStatisticsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;