import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  fetchCandidateMatches,
  addCandidateMatch,
  deleteCandidateMatch,
} from "@/features/candidate/matches/matches.thunks";
import { clearMutationError } from "@/features/candidate/matches/matches.slice";
import AddMatchModal, {
  type MatchForm,
} from "../../../components/Scouting/Adding/match/Addmatchmodal";

interface Props {
  candidateId: string;
}

const emptyForm: MatchForm = {
  matchDate: "",
  matchName: "",
  goals: 0,
  assists: 0,
  rating: 0,
  scoutNotes: "",
};

export default function CandidateMatchLog({ candidateId }: Props) {
  const dispatch = useAppDispatch();
  const { list, isLoading, error, isMutating, mutationError } = useAppSelector(
    (state) => state.candidateMatches,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<MatchForm>(emptyForm);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const latestMatches = [...list]
    .sort(
      (a, b) =>
        new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime(),
    )
    .slice(0, 5);

  useEffect(() => {
    if (!candidateId) return;
    dispatch(fetchCandidateMatches({ candidateId }));
  }, [dispatch, candidateId]);

  const openModal = () => {
    setForm(emptyForm);
    dispatch(clearMutationError());
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isMutating) return;
    setIsModalOpen(false);
  };

  const handleChange = (field: keyof MatchForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]:
        field === "matchDate" || field === "matchName" || field === "scoutNotes"
          ? value
          : Number(value) || 0,
    }));
  };

  const handleSubmit = async () => {
    if (!form.matchName.trim() || !form.matchDate.trim()) return;
    try {
      await dispatch(
        addCandidateMatch({
          candidateId,
          ...form,
        }),
      ).unwrap();
      setIsModalOpen(false);
    } catch {
      // الإيرور هيبان تحت في المودال من mutationError
    }
  };

  const handleDelete = async (matchId: string) => {
    if (deletingId) return;
    setDeletingId(matchId);
    try {
      await dispatch(deleteCandidateMatch({ candidateId, matchId })).unwrap();
    } catch {
      // ممكن تضيف toast هنا
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-white">
          Scouted Match Log
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-400">
            Showing {latestMatches.length} of {list.length} matches
          </span>
          <button
            onClick={openModal}
            className="flex items-center gap-1 rounded-md bg-green-500 px-2.5 py-1 text-[11px] font-semibold text-black transition-colors hover:bg-green-400"
          >
            <Plus size={12} />
            Add Match
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-6 text-center text-[13px] text-slate-400">
          Loading matches...
        </div>
      ) : error ? (
        <div className="py-6 text-center text-[13px] text-red-400">{error}</div>
      ) : list.length === 0 ? (
        <div className="py-6 text-center text-[13px] text-slate-400">
          No matches logged yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {[
                  "Date",
                  "Match",
                  "Goals",
                  "Assists",
                  "Rating",
                  "Scout Notes",
                  "",
                ].map((h, i) => (
                  <th
                    key={i}
                    className="border-b border-slate-800 px-2 py-2 text-left text-[10px] font-medium uppercase tracking-wide text-slate-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {latestMatches.map((m) => (
                <tr
                  key={m.id}
                  className="border-b border-slate-800/60 last:border-0"
                >
                  <td className="px-2 py-2.5 text-[12px] text-slate-400 min-w-[90px]">
                    {m.matchDate.split("T")[0]}
                  </td>
                  <td className="px-2 py-2.5 text-[12px] font-medium text-slate-200">
                    {m.matchName}
                  </td>
                  <td className="px-2 py-2.5 text-[12px] font-semibold text-green-400">
                    {m.goals}
                  </td>
                  <td className="px-2 py-2.5 text-[12px] font-semibold text-blue-400">
                    {m.assists}
                  </td>
                  <td className="px-2 py-2.5">
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                        m.rating >= 8.5
                          ? "bg-green-500/15 text-green-400"
                          : m.rating >= 7.5
                            ? "bg-blue-500/15 text-blue-400"
                            : "bg-yellow-500/15 text-yellow-400"
                      }`}
                    >
                      {m.rating}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-[12px] text-slate-400">
                    {m.scoutNotes}
                  </td>
                  <td className="px-2 py-2.5">
                    <button
                      onClick={() => handleDelete(m.id)}
                      disabled={deletingId === m.id}
                      className="flex items-center justify-center rounded-md p-1 text-slate-500 transition-colors hover:bg-red-500/15 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddMatchModal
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
