"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Pen, BarChart3, Dumbbell, Activity, Timer, Zap } from "lucide-react";

import { useSessionDetails } from "@/features/fitness/hooks";
import SessionBuilder from "@/app/components/Fitness/SessionBuilder";
import { MotionPage, SkeletonDetail, EmptyState } from "@/app/components/Motion/MotionComponents";

const PLAN_STATE_STYLES: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Draft: "bg-warning/10 text-warning",
  Suspended: "bg-muted/10 text-muted-foreground",
};

export default function SessionDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isError } = useSessionDetails(id);

  if (isLoading) {
    return (
      <MotionPage>
        <SkeletonDetail />
      </MotionPage>
    );
  }

  if (isError || !data) {
    return (
      <MotionPage>
        <EmptyState
          title="Session not found"
          message="Could not load the requested training session."
          action={{ label: "Go back", onClick: () => router.push("/fitness/sessions") }}
        />
      </MotionPage>
    );
  }

  const { session, summary } = data;

  return (
    <MotionPage>
      <header className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => router.push("/fitness/sessions")}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1>{session.sessionName}</h1>
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${PLAN_STATE_STYLES[session.planState] ?? ""}`}>
              {session.planState}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {session.place ? `${session.place} · ` : ""}
            {session.willHappenAt ? new Date(session.willHappenAt).toLocaleDateString() : "No date set"}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push(`/fitness/sessions/${id}/edit`)}
          className="btn-secondary text-sm flex items-center gap-2"
        >
          <Pen className="h-4 w-4" />
          Edit
        </motion.button>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.05 } }}
          className="card-glass p-4 space-y-1"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Dumbbell className="h-4 w-4" />
            <span>Exercises</span>
          </div>
          <p className="text-2xl font-bold">{summary.exerciseCount}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
          className="card-glass p-4 space-y-1"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <BarChart3 className="h-4 w-4" />
            <span>Total Volume</span>
          </div>
          <p className="text-2xl font-bold">{summary.totalVolume.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
          className="card-glass p-4 space-y-1"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Zap className="h-4 w-4" />
            <span>High Intensity</span>
          </div>
          <p className="text-2xl font-bold">{summary.highIntensityCount}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
          className="card-glass p-4 space-y-1"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Timer className="h-4 w-4" />
            <span>Avg Rest</span>
          </div>
          <p className="text-2xl font-bold">
            {summary.averageRestTime > 0 ? `${Math.round(summary.averageRestTime)}s` : "—"}
          </p>
        </motion.div>
      </div>

      <SessionBuilder session={session} />
    </MotionPage>
  );
}