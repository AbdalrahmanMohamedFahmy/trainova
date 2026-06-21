"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import { useTrainingSessions } from "@/features/fitness/hooks";
import SessionBuilder from "@/app/components/Fitness/SessionBuilder";
import { MotionPage, SkeletonDetail, EmptyState } from "@/app/components/Motion/MotionComponents";

export default function SessionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: sessions, isLoading, isError, refetch } = useTrainingSessions();

  const session = sessions?.find((s) => s.id === id);

  if (isLoading) {
    return (
      <MotionPage>
        <SkeletonDetail />
      </MotionPage>
    );
  }

  if (isError || !session) {
    return (
      <MotionPage>
        <EmptyState
          title="Session not found"
          message="Could not load the requested training session."
          action={{ label: "Retry", onClick: () => refetch() }}
        />
      </MotionPage>
    );
  }

  const stateColor =
    session.planState === "Active"
      ? "bg-success/10 text-success"
      : session.planState === "Draft"
      ? "bg-warning/10 text-warning"
      : "bg-muted/10 text-muted-foreground";

  return (
    <MotionPage>
      <header className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => router.push("/fitness/training-plans")}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
        <div>
          <h1>{session.sessionName}</h1>
          <p className="text-sm text-muted-foreground">
            {session.place ? `${session.place} · ` : ""}
            {session.willHappenAt ? new Date(session.willHappenAt).toLocaleDateString() : "No date set"}
          </p>
        </div>
        <span className={`ml-auto text-xs px-3 py-1 rounded-full font-medium ${stateColor}`}>
          {session.planState}
        </span>
      </header>

      <SessionBuilder session={session} />
    </MotionPage>
  );
}
