"use client";

import { motion } from "framer-motion";
import { Eye, Pen, Trash } from "lucide-react";
import type { TrainingSession } from "@/features/fitness/types";
import { EmptyState } from "@/app/components/Motion/MotionComponents";

interface TrainingSessionTableProps {
  sessions: TrainingSession[];
  onEdit: (session: TrainingSession) => void;
  onDelete: (id: string) => void;
  onView: (session: TrainingSession) => void;
}

const PLAN_STATE_STYLES: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Draft: "bg-warning/10 text-warning",
  Suspended: "bg-muted/10 text-muted-foreground",
};

export default function TrainingSessionTable({
  sessions,
  onEdit,
  onDelete,
  onView,
}: TrainingSessionTableProps) {
  if (sessions.length === 0) {
    return (
      <EmptyState
        title="No sessions found"
        message="Create your first training session to get started."
      />
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-muted-foreground">
              <th className="text-left p-3">Session Name</th>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3 hidden md:table-cell">Place</th>
              <th className="text-center p-3">State</th>
              <th className="text-right p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s, i) => (
              <motion.tr
                key={s.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03, duration: 0.2 } }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                onClick={() => onView(s)}
              >
                <td className="p-3 font-medium">{s.sessionName}</td>
                <td className="p-3 text-muted-foreground">
                  {s.willHappenAt
                    ? new Date(s.willHappenAt).toLocaleDateString()
                    : "—"}
                </td>
                <td className="p-3 text-muted-foreground hidden md:table-cell">
                  {s.place ?? "—"}
                </td>
                <td className="p-3 text-center">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      PLAN_STATE_STYLES[s.planState] ?? "bg-muted/10 text-muted-foreground"
                    }`}
                  >
                    {s.planState}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onView(s);
                      }}
                      className="p-1.5 rounded-lg hover:bg-info/10 text-info transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(s);
                      }}
                      className="p-1.5 rounded-lg hover:bg-info/10 text-info transition-colors"
                      title="Edit"
                    >
                      <Pen className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(s.id);
                      }}
                      className="p-1.5 rounded-lg hover:bg-danger/10 text-danger transition-colors"
                      title="Delete"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}