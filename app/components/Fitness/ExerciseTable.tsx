"use client";

import { useState, useMemo } from "react";
import { Eye, Pen, Trash } from "lucide-react";
import type { Exercise, ExerciseIntensity } from "@/app/types/fitnessTypes";
import { exerciseCategoryLabel, exerciseIntensityLabel, equipmentLabels } from "./fitnessHelpers";

interface ExerciseTableProps {
  exercises: Exercise[];
  onEdit: (exercise: Exercise) => void;
  onDelete: (id: string) => void;
  onViewDetails: (exercise: Exercise) => void;
}

type SortField = "name" | "category" | "type" | "defaultIntensity" | "recoveryTimeHours";
type SortDir = "asc" | "desc";

export default function ExerciseTable({
  exercises,
  onEdit,
  onDelete,
  onViewDetails,
}: ExerciseTableProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const sorted = useMemo(() => {
    const list = [...exercises];
    list.sort((a, b) => {
      let cmp = 0;
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (aVal == null && bVal == null) cmp = 0;
      else if (aVal == null) cmp = 1;
      else if (bVal == null) cmp = -1;
      else cmp = String(aVal).localeCompare(String(bVal));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [exercises, sortField, sortDir]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <span className="text-muted-foreground ml-1">↕</span>;
    return <span className="ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-muted-foreground">
              <th
                className="text-left p-3 cursor-pointer hover:text-primarytx"
                onClick={() => toggleSort("name")}
              >
                Name <SortIcon field="name" />
              </th>
              <th
                className="text-left p-3 cursor-pointer hover:text-primarytx"
                onClick={() => toggleSort("category")}
              >
                Category <SortIcon field="category" />
              </th>
              <th
                className="text-left p-3 hidden md:table-cell cursor-pointer hover:text-primarytx"
                onClick={() => toggleSort("type")}
              >
                Type <SortIcon field="type" />
              </th>
              <th
                className="text-center p-3 hidden md:table-cell cursor-pointer hover:text-primarytx"
                onClick={() => toggleSort("defaultIntensity")}
              >
                Intensity <SortIcon field="defaultIntensity" />
              </th>
              <th
                className="text-center p-3 hidden lg:table-cell cursor-pointer hover:text-primarytx"
                onClick={() => toggleSort("recoveryTimeHours")}
              >
                Recovery (h) <SortIcon field="recoveryTimeHours" />
              </th>
              <th className="text-left p-3 hidden lg:table-cell">Equipment</th>
              <th className="text-right p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((ex) => (
              <tr
                key={ex.id}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="p-3 font-medium">{ex.name}</td>
                <td className="p-3">
                  <span className="badge badge-success text-[10px]">
                    {exerciseCategoryLabel(ex.category)}
                  </span>
                </td>
                <td className="p-3 hidden md:table-cell text-muted-foreground">
                  {ex.type}
                </td>
                <td className="p-3 text-center hidden md:table-cell">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      ex.defaultIntensity === "Max"
                        ? "bg-danger/10 text-danger"
                        : ex.defaultIntensity === "High"
                        ? "bg-warning/10 text-warning"
                        : ex.defaultIntensity === "Med"
                        ? "bg-info/10 text-info"
                        : "bg-muted/10 text-muted-foreground"
                    }`}
                  >
                    {exerciseIntensityLabel(ex.defaultIntensity)}
                  </span>
                </td>
                <td className="p-3 text-center hidden lg:table-cell text-muted-foreground">
                  {ex.recoveryTimeHours ?? "—"}
                </td>
                <td className="p-3 hidden lg:table-cell text-muted-foreground text-xs">
                  {equipmentLabels(ex.equipmentRequired).slice(0, 3).join(", ")}
                  {(equipmentLabels(ex.equipmentRequired).length > 3 ? "..." : "")}
                </td>
                <td className="p-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onViewDetails(ex)}
                      className="p-1.5 rounded-lg hover:bg-info/10 text-info transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEdit(ex)}
                      className="p-1.5 rounded-lg hover:bg-info/10 text-info transition-colors"
                      title="Edit"
                    >
                      <Pen className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(ex.id)}
                      className="p-1.5 rounded-lg hover:bg-danger/10 text-danger transition-colors"
                      title="Delete"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sorted.length === 0 && (
        <p className="text-center text-muted-foreground py-8">No exercises found</p>
      )}
    </div>
  );
}
