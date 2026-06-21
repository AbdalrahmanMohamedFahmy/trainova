import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, X, Star, Trash2 } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";

import { fetchCandidateNotes } from "@/features/candidate/candidateNotes/candidateNotes.thunks";
import { fetchCandidateMatches } from "@/features/candidate/matches/matches.thunks";
import {
  updateCandidateStatus,
  deleteCandidate,
} from "@/features/candidate/candidates/candidates.thunks";
import {
  PositionLabels,
  StatusLabels,
  getActiveStatuses,
  hasStatus,
  CandidateStatus,
} from "@/features/candidate/candidates/candidates.types";

import CandidateSeasonStats from "./Candidateseasonstats";
import {
  CandidateSkills,
  CandidatePersonalDetails,
  CandidateScoutInfo,
} from "./Candidateinfocards";
import CandidateMatchLog from "./CandidateMatchLog";
import CandidateScoutNotes from "./Candidatescoutnotes";

interface Props {
  candidateId: string;
}

export default function CandidateDetailPanel({ candidateId }: Props) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const c = useAppSelector((state) =>
    state.candidates.list.find((candidate) => candidate.id === candidateId),
  );

  useEffect(() => {
    if (!candidateId) return;
    
    dispatch(fetchCandidateNotes({ candidateId }));
    dispatch(fetchCandidateMatches({ candidateId }));
  }, [dispatch, candidateId]);

  if (!c) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-text-secondary">
        Loading candidate...
      </div>
    );
  }

  const isLocked = hasStatus(c.status, CandidateStatus.Signed);

  const handleAddToShortlist = async () => {
    if (isLocked || isUpdating) return;
    setIsUpdating(true);
    try {
      await dispatch(
        updateCandidateStatus({
          id: c.id,
          status: CandidateStatus.Shortlisted,
          add: true,
        }),
      ).unwrap();
    } catch {
      // ممكن تضيف toast هنا لو حابب
    } finally {
      setIsUpdating(false);
    }
  };

  const handleReject = async () => {
    if (isUpdating) return;
    setIsUpdating(true);
    try {
      if (c.status !== CandidateStatus.None) {
        await dispatch(
          updateCandidateStatus({ id: c.id, status: c.status, add: false }),
        ).unwrap();
      }
      await dispatch(
        updateCandidateStatus({
          id: c.id,
          status: CandidateStatus.Rejected,
          add: true,
        }),
      ).unwrap();
    } catch {
      // ممكن تضيف toast هنا لو حابب
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;
   

    setIsDeleting(true);
    try {
      await dispatch(deleteCandidate(c.id)).unwrap();
      router.push("/scouting/candidates");
    } catch {
      // ممكن تضيف toast هنا لو حابب
    } finally {
      setIsDeleting(false);
    }
  };

  const activeStatuses = getActiveStatuses(c.status);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* TOP BAR */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="text-sm font-semibold">
          Candidate Profile — {c.fullName}
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 rounded-lg border border-gray-700 px-4 py-2 text-[13px] font-medium text-gray-300 transition-colors hover:bg-gray-800 hover:text-white">
            <Download size={13} />
            Export Report
          </button>

          <button
            onClick={handleReject}
            disabled={isUpdating}
            className="flex items-center gap-1.5 rounded-lg border border-red-500/30 px-4 py-2 text-[13px] font-medium text-red-400 transition-colors hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={13} />
            Reject
          </button>

          <button
            onClick={handleAddToShortlist}
            disabled={isLocked || isUpdating}
            className="flex items-center gap-1.5 rounded-lg bg-green-500 px-4 py-2 text-[13px] font-medium text-black transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Star size={13} />
            Add to Shortlist
          </button>
        </div>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        {/* HERO */}
        <div className="mb-6 flex items-center gap-4">
          <div>
            <div className="text-xl font-bold">{c.fullName}</div>
            <div className="mt-1 flex items-center gap-2 text-xs text-text-secondary">
              <span>{c.nationality}</span>
              <span>·</span>
              <span>Age {c.age}</span>
              <span>·</span>
              <span>{c.currentTeamName}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeStatuses.map((status) => (
                <span
                  key={status}
                  className="rounded-full bg-green-500/15 px-2 py-0.5 text-[11px] font-semibold text-green-400"
                >
                  {StatusLabels[status]}
                </span>
              ))}

              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  PositionLabels[c.position] === "GK"
                    ? "bg-orange-500/15 text-orange-400"
                    : ["CB", "RB", "LB"].includes(PositionLabels[c.position])
                      ? "bg-blue-500/15 text-blue-400"
                      : ["CDM", "CM", "CAM"].includes(PositionLabels[c.position])
                        ? "bg-green-500/15 text-green-400"
                        : ["RW", "LW", "ST"].includes(PositionLabels[c.position])
                          ? "bg-red-500/15 text-red-400"
                          : "bg-gray-700 text-gray-400"
                }`}
              >
                {PositionLabels[c.position]}
              </span>
            </div>
          </div>
          <div className="ml-auto text-center">
            <div className="text-3xl font-extrabold text-accent">
              {c.scoutRating}
            </div>
            <div className="text-[11px] text-text-secondary">Scout Rating</div>
          </div>
        </div>

        <CandidateSeasonStats candidateId={candidateId} />

        <div className="grid grid-cols-2 gap-5">
          <CandidateSkills candidateId={candidateId} />
          <div className="flex flex-col gap-5">
            <CandidatePersonalDetails candidateId={candidateId} />
            <CandidateScoutInfo candidateId={candidateId} />
          </div>
        </div>

        <CandidateMatchLog candidateId={candidateId} />
        <CandidateScoutNotes candidateId={candidateId} />

        {/* DELETE BUTTON */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center  gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={13} />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}