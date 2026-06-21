"use client";

import { useMemo } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../lib/store";
import {
  CandidateStatus,
  hasStatus,
} from "../../../../features/candidate/candidates/candidates.types";

interface SummaryItem {
  value: number;
  label: string;
  color: "green" | "blue" | "yellow";
  sub: string;
}

const colorClasses: Record<SummaryItem["color"], string> = {
  green: "text-green-400",
  blue: "text-blue-400",
  yellow: "text-yellow-400",
};

export default function ShortlistSummary() {
  const { list } = useSelector((state: RootState) => state.candidates);

  const { totalShortlisted, readyForTrial, onTrial, signed } = useMemo(() => {
    let totalShortlisted = 0;
    let readyForTrial = 0;
    let onTrial = 0;
    let signed = 0;

    for (const c of list) {
      const isShortlisted = hasStatus(
        c.status,
        CandidateStatus.Shortlisted
      );
      const isOnTrial = hasStatus(
        c.status,
        CandidateStatus.OnTrial
      );
      const isSigned = hasStatus(
        c.status,
        CandidateStatus.Signed
      );
      const isRejected = hasStatus(
        c.status,
        CandidateStatus.Rejected
      );

      if (isShortlisted) totalShortlisted++;
      if (
        isShortlisted &&
        !isOnTrial &&
        !isSigned &&
        !isRejected
      ) {
        readyForTrial++;
      }
      if (isOnTrial) onTrial++;
      if (isSigned) signed++;
    }

    return {
      totalShortlisted,
      readyForTrial,
      onTrial,
      signed,
    };
  }, [list]);

  const shortlistSummary: SummaryItem[] = [
    {
      value: totalShortlisted,
      label: "Total Shortlisted",
      color: "green",
      sub: "Across all positions",
    },
    {
      value: readyForTrial,
      label: "Ready for Trial",
      color: "blue",
      sub: "High priority",
    },
    {
      value: onTrial,
      label: "Currently On Trial",
      color: "yellow",
      sub: "Being evaluated",
    },
    {
      value: signed,
      label: "Total Signed",
      color: "green",
      sub: "Successful transfers",
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-4 gap-4">
      {shortlistSummary.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-gray-700 bg-slate-800 p-[18px]"
        >
          <div
            className={`text-[28px] font-bold leading-none ${colorClasses[s.color]}`}
          >
            {s.value}
          </div>

          <div className="mt-1 text-xs text-gray-400">
            {s.label}
          </div>

          <div
            className={`mt-1 text-[11px] ${colorClasses[s.color]}`}
          >
            {s.sub}
          </div>
        </div>
      ))}
    </div>
  );
}