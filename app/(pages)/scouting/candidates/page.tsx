"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  PositionLabels,
  hasStatus,
  CandidateStatus,
} from "@/features/candidate/candidates/candidates.types";
import { fetchCandidates } from "@/features/candidate/candidates/candidates.thunks";

import CandidateListPanel from "../../../components/Scouting/candidates/CandidateListPanel";
import CandidateDetailPanel from "../../../components/Scouting/candidates/Candidatedetailpanel";

export default function CandidatesPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const idFromUrl = searchParams.get("id");

  const { list: candidates, isLoading, error } = useAppSelector(
    (state) => state.candidates,
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasAppliedUrlId, setHasAppliedUrlId] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CandidateStatus | "All">("All");

  // ⚠️ Workaround مؤقت: السيرفر بيرجع 500 لما PageNumber/PageSize يتبعتوا صراحة
  // (bug في الـ backend في منطق الـ pagination - راجع المحادثة مع فريق الـ backend)
  // بمجرد ما يتصلح، رجّع الـ params دي تاني:
  // dispatch(fetchCandidates({ pageNumber: 1, pageSize: 1000 }));
  useEffect(() => {
    dispatch(fetchCandidates({}));
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidates.filter((c) => {
      const matchesSearch =
        q === "" ||
        c.fullName.toLowerCase().includes(q) ||
        c.currentTeamName.toLowerCase().includes(q) ||
        c.nationality.toLowerCase().includes(q) ||
        PositionLabels[c.position].toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" || hasStatus(c.status, statusFilter);
      return matchesSearch && matchesStatus;
    });
  }, [candidates, search, statusFilter]);

  // لما الداتا توصل أو الفلتر يتغيّر، نتأكد إن فيه selectedId صالح
  useEffect(() => {
    if (filtered.length === 0) return;

    // لو جايين من زرار "View" في صفحة تانية، عندنا id في الـ URL
    // نطبّقه مرة واحدة بس لو موجود فعلاً في الليستة الحالية
    if (idFromUrl && !hasAppliedUrlId) {
      const fromUrl = filtered.find((c) => c.id === idFromUrl);
      if (fromUrl) {
        setSelectedId(fromUrl.id);
        setHasAppliedUrlId(true);
        return;
      }
    }

    const stillExists = filtered.some((c) => c.id === selectedId);
    if (!selectedId || !stillExists) {
      const shortlisted = filtered.filter((c) =>
        hasStatus(c.status, CandidateStatus.Shortlisted),
      );
      const pool = shortlisted.length > 0 ? shortlisted : filtered;
      const topCandidate = pool.reduce((best, current) =>
        current.scoutRating > best.scoutRating ? current : best,
      );
      setSelectedId(topCandidate.id);
    }
  }, [filtered, selectedId, idFromUrl, hasAppliedUrlId]);

  const selected = filtered.find((c) => c.id === selectedId) ?? filtered[0];

  return (
    <div className="flex h-[calc(100vh-2rem)] overflow-hidden">
      <CandidateListPanel
        filtered={filtered}
        selectedId={selected?.id ?? ""}
        onSelect={setSelectedId}
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {selected ? (
        <CandidateDetailPanel candidateId={selected.id} />
      ) : isLoading ? (
        <div className="flex flex-1 items-center justify-center text-sm text-text-secondary">
          Loading candidates...
        </div>
      ) : error ? (
        <div className="flex flex-1 items-center justify-center text-sm text-red-400">
          {error}
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center text-sm text-text-secondary">
          No candidates found.
        </div>
      )}
    </div>
  );
}