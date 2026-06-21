"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import type { PhysicalCapacityTest } from "@/features/fitness/types";

interface CapacityTestsTableProps {
  tests: PhysicalCapacityTest[];
  onDelete: (id: string) => void;
  playerMap?: Record<string, string>;
}

export default function CapacityTestsTable({
  tests,
  onDelete,
  playerMap,
}: CapacityTestsTableProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const sorted = [...tests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-muted-foreground">
              <th className="text-left p-3">Date</th>
              <th className="text-center p-3">VO₂ Max</th>
              <th className="text-center p-3 hidden sm:table-cell">Yo-Yo L1</th>
              <th className="text-center p-3 hidden md:table-cell">10m Sprint</th>
              <th className="text-center p-3 hidden md:table-cell">30m Sprint</th>
              <th className="text-center p-3">CMJ</th>
              <th className="text-center p-3 hidden sm:table-cell">RSI</th>
              <th className="text-right p-3"></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((test, i) => (
              <motion.tr
                key={test.id}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0, transition: { delay: i * 0.02, duration: 0.15 } }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="p-3 text-muted-foreground whitespace-nowrap">
                  {new Date(test.createdAt).toLocaleDateString()}
                </td>
                <td className="p-3 text-center font-medium">
                  {test.maximumOxygenConsumption ?? "—"}
                </td>
                <td className="p-3 text-center hidden sm:table-cell">
                  {test.yoYoIntermittentRecoveryLevel1Distance ?? "—"}
                </td>
                <td className="p-3 text-center hidden md:table-cell">
                  {test.time10Meters ?? "—"}
                </td>
                <td className="p-3 text-center hidden md:table-cell">
                  {test.time30Meters ?? "—"}
                </td>
                <td className="p-3 text-center">
                  {test.countermovementJumpHeight ?? "—"}
                </td>
                <td className="p-3 text-center hidden sm:table-cell">
                  {test.reactiveStrengthIndex ?? "—"}
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => onDelete(test.id)}
                    className="p-1.5 rounded-lg hover:bg-danger/10 text-danger transition-colors"
                    title="Delete test"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
                </motion.tr>
              ))}
            </tbody>
        </table>
      </div>
      {sorted.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          No capacity tests recorded
        </p>
      )}
    </div>
  );
}
