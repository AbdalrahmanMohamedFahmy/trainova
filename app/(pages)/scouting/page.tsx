"use client";

import { useEffect } from "react";
import { useState } from "react";
import AddCandidateModal from "@/app/components/Scouting/Adding/canditde/AddCandidateModal";
import StatsSection from "@/app/components/Scouting/StatsSection";
import { Download, Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../hooks/redux";
import { fetchCandidates } from "../../../features/candidate/candidates/candidates.thunks";
import { selectTopRatedCandidate } from "../../../features/candidate/candidates/candidates.selectors";
import PlayerTable from "@/app/components/Scouting/PlayerTable";
import PlayerEvaluation from "@/app/components/Scouting/PlayerEvaluation";
import {
  TopShortlist,
  RecentActivity,
} from "../../components/Scouting/Sidebar";
import PlayerComparison from "@/app/components/Scouting/PlayerComparison";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const featured = useAppSelector(selectTopRatedCandidate);
const [addOpen, setAddOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCandidates({})); // بدون pagination مؤقتًا لحد ما الباك إند يتصلح
  }, [dispatch]);

  return (
    <>
      <div className="mb-7 flex items-start justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-bold">Scout Dashboard</h1>
          <p className="text-[13px] text-text-secondary">
            Player evaluation, recruitment tracking, and scouting reports
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium border border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">
            <Download size={14} />
            Export Report
          </button>

          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium bg-green-500 text-black hover:bg-green-400"
          >
            <Plus size={14} />
            Add Candidate
          </button>
        </div>
      </div>

      <StatsSection />

      <div className="my-6 flex items-center gap-3">
        <h3 className="whitespace-nowrap text-[15px] font-semibold">
          Player Search
        </h3>
        <div className="h-px flex-1 bg-gray-700" />
      </div>

      <PlayerTable />

      <div className="mb-6 grid grid-cols-[7fr_3fr] gap-5">
        <div>
          <div className="my-6 flex items-center gap-3">
            <h3 className="whitespace-nowrap text-[15px] font-semibold">
              {featured
                ? `Player Evaluation — ${featured.fullName}`
                : "Player Evaluation"}
            </h3>
            <div className="h-px flex-1 bg-[var(--border)]" />
          </div>

          {featured && <PlayerEvaluation player={featured} />}
        </div>
        <div className="flex flex-col gap-5">
          <TopShortlist />
          <RecentActivity />
        </div>
      </div>

      <div className="my-6 flex items-center gap-3">
        <h3 className="whitespace-nowrap text-[15px] font-semibold">
          Player Comparison
        </h3>
        <div className="h-px flex-1 bg-gray-700" />
      </div>
      <PlayerComparison />
          <AddCandidateModal open={addOpen} onClose={() => setAddOpen(false)} />  {/* ← هنا */}

    </>
  );
}
