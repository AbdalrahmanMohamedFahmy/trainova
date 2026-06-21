import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import {
  fetchCandidateSeasonStatistics,
  addCandidateSeasonStatistic,
} from "@/features/candidate/seasonStatistics/seasonStatistics.thunks";
import { clearMutationError } from "@/features/candidate/seasonStatistics/seasonStatistics.slice";
import AddSeasonStatModal, {
  type SeasonStatForm,
} from "../../../components/Scouting/Adding/season/Addseasonstatmodal";

interface Props {
  candidateId: string;
}

const emptyForm: SeasonStatForm = {
  season: "",
  league: "",
  goals: 0,
  assists: 0,
  matches: 0,
  passAccuracy: 0,
  shotsPer90: 0,
  xgPer90: 0,
};

export default function CandidateSeasonStats({ candidateId }: Props) {
  const dispatch = useAppDispatch();
  const { list, isLoading, error, isMutating, mutationError } = useAppSelector(
    (state) => state.candidateSeasonStatistics,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<SeasonStatForm>(emptyForm);

  useEffect(() => {
    if (!candidateId) return;
    dispatch(fetchCandidateSeasonStatistics({ candidateId }));
  }, [dispatch, candidateId]);

  const latest = [...list].sort((a, b) => {
    const yearA = parseInt(a.season.match(/\d{4}/)?.[0] ?? "0", 10);
    const yearB = parseInt(b.season.match(/\d{4}/)?.[0] ?? "0", 10);
    return yearB - yearA;
  })[0];

  const openModal = () => {
    setForm(emptyForm);
    dispatch(clearMutationError());
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isMutating) return;
    setIsModalOpen(false);
  };

  const handleChange = (field: keyof SeasonStatForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]:
        field === "season" || field === "league" ? value : Number(value) || 0,
    }));
  };

  const handleSubmit = async () => {
    if (!form.season.trim() || !form.league.trim()) return;
    try {
      await dispatch(
        addCandidateSeasonStatistic({
          candidateId,
          ...form,
        }),
      ).unwrap();
      setIsModalOpen(false);
    } catch {
      // الإيرور هيبان تحت في الفورم من mutationError
    }
  };

  return (
    <div className="mb-5 rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-white">
          Season Statistics {latest?.season ?? ""}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-400">
            {latest?.league ?? "—"}
          </span>
          <button
            onClick={openModal}
            className="flex items-center gap-1 rounded-md bg-green-500 px-2.5 py-1 text-[11px] font-semibold text-black transition-colors hover:bg-green-400"
          >
            <Plus size={12} />
            Add Season
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-6 text-center text-[13px] text-slate-400">
          Loading season statistics...
        </div>
      ) : error ? (
        <div className="py-6 text-center text-[13px] text-red-400">
          {error}
        </div>
      ) : !latest ? (
        <div className="py-6 text-center text-[13px] text-slate-400">
          No season statistics yet.
        </div>
      ) : (
        <div className="grid grid-cols-6 gap-3">
          {[
            { label: "Goals", value: latest.goals, color: "text-green-400" },
            { label: "Assists", value: latest.assists, color: "text-blue-400" },
            { label: "Matches", value: latest.matches, color: "text-slate-200" },
            {
              label: "Pass Acc.",
              value:
                latest.passAccuracy !== undefined
                  ? `${latest.passAccuracy}%`
                  : undefined,
              color: "text-yellow-400",
            },
            { label: "Shots/90", value: latest.shotsPer90, color: "text-slate-200" },
            { label: "xG/90", value: latest.xgPer90, color: "text-purple-400" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-slate-700 bg-slate-800 py-3 text-center"
            >
              <div className={`text-lg font-bold ${s.color}`}>
                {s.value ?? "—"}
              </div>
              <div className="text-[10px] text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      <AddSeasonStatModal
        isOpen={isModalOpen}
        form={form}
        isMutating={isMutating}
        mutationError={mutationError}
        onChange={handleChange}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}