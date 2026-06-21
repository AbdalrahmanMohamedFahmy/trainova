"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Search } from "lucide-react";

import { useFitnessAnalytics } from "@/features/fitness/hooks";
import { useCreatePhysicalCapacityTest } from "@/features/fitness/hooks";
import { useDeletePhysicalCapacityTest } from "@/features/fitness/hooks";
import { usePlayerCapacityTests } from "@/features/fitness/hooks";
import CapacityTestsTable from "@/app/components/Fitness/CapacityTestsTable";
import CapacityTestFormDialog from "@/app/components/Fitness/CapacityTestFormDialog";
import { MotionPage, StaggerContainer, MotionCard, SkeletonTable } from "@/app/components/Motion/MotionComponents";

export default function CapacityTestsPage() {
  const [search, setSearch] = useState("");
  const [selectedPlayerId, setSelectedPlayerId] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: analytics } = useFitnessAnalytics();
  const { data: allTests, isLoading } = usePlayerCapacityTests(selectedPlayerId || "__none__");
  const { mutate: createTest, isPending: isCreating } = useCreatePhysicalCapacityTest();
  const { mutate: deleteTest } = useDeletePhysicalCapacityTest();

  const playerMap = useMemo(() => {
    const map: Record<string, string> = {};
    analytics?.players?.forEach((p) => {
      map[p.playerId] = p.playerName;
    });
    return map;
  }, [analytics]);

  const filtered = useMemo(() => {
    if (!allTests) return [];
    let result = allTests;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((t) => {
        const name = playerMap[t.playerId]?.toLowerCase() ?? "";
        return name.includes(q);
      });
    }
    return result;
  }, [allTests, search, playerMap]);

  const handleSubmit = (data: any) => {
    createTest({
      playerId: selectedPlayerId,
      maximumOxygenConsumption: Number(data.maximumOxygenConsumption),
      yoYoIntermittentRecoveryLevel1Distance: Number(data.yoYoIntermittentRecoveryLevel1Distance),
      yoYoIntermittentRecoveryLevel2Distance: Number(data.yoYoIntermittentRecoveryLevel2Distance ?? 0),
      time10Meters: Number(data.time10Meters),
      time30Meters: Number(data.time30Meters),
      countermovementJumpHeight: Number(data.countermovementJumpHeight),
      reactiveStrengthIndex: Number(data.reactiveStrengthIndex),
    });
    setDialogOpen(false);
  };

  return (
    <MotionPage>
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1>Physical Capacity Center</h1>
          <p className="text-muted-foreground">Track and analyze player physical capacity test results</p>
        </div>
        <button
          onClick={() => setDialogOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          <span>Record Test</span>
        </button>
      </header>

      {dialogOpen && (
        <MotionCard>
          <div className="space-y-3">
            <label className="text-sm text-muted-foreground">Select Player *</label>
            <select
              className="w-full bg-white/10 text-white px-3 py-2 rounded-md outline-none"
              value={selectedPlayerId}
              onChange={(e) => setSelectedPlayerId(e.target.value)}
            >
              <option value="">Choose a player...</option>
              {analytics?.players?.map((p) => (
                <option key={p.playerId} value={p.playerId}>
                  {p.playerName} (#{p.playerNumber})
                </option>
              ))}
            </select>
            {selectedPlayerId && (
              <CapacityTestFormDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSubmit={handleSubmit}
                playerId={selectedPlayerId}
                isSubmitting={isCreating}
              />
            )}
          </div>
        </MotionCard>
      )}

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-border text-primarytx placeholder:text-mutedtx focus:outline-none focus:border-info transition-colors text-sm"
            placeholder="Search by player name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {filtered.length} test{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {isLoading ? (
        <SkeletonTable rows={8} />
      ) : (
        <CapacityTestsTable
          tests={filtered}
          onDelete={(id) => {
            if (confirm("Delete this test record?")) deleteTest(id);
          }}
          playerMap={playerMap}
        />
      )}
    </MotionPage>
  );
}
