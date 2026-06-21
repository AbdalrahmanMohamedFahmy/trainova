import type { Candidate as ReduxCandidate } from "../../../../features/candidate/candidates/candidates.types"; // عدّل المسار حسب مكانهم الفعلي
import { PositionLabels } from "../../../../features/candidate/candidates/candidates.types"; // عدّل المسار

interface ComparisonRow {
  label: string;
  a: string | number;
  b: string | number;
  higherIsBetter: boolean;
}

interface Props {
  allShortlisted: ReduxCandidate[];
  playerA: ReduxCandidate | undefined;
  playerB: ReduxCandidate | undefined;
  playerAId: string | undefined;
  playerBId: string | undefined;
  onPlayerAChange: (id: string) => void;
  onPlayerBChange: (id: string) => void;
  comparisonRows: ComparisonRow[];
}

// مفيش initials جاهزة كحقل من الـ API، فبنحسبها هنا من fullName
function getInitials(fullName: string): string {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export default function ShortlistComparison({
  allShortlisted,
  playerA,
  playerB,
  playerAId,
  playerBId,
  onPlayerAChange,
  onPlayerBChange,
  comparisonRows,
}: Props) {
  return (
    <div className="rounded-xl border border-gray-700 bg-slate-800">
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-gray-700 px-5 py-4">
        <span className="text-sm font-semibold">
          Side-by-Side Comparison
        </span>

        <div className="flex items-center gap-2">
          <select
            value={playerAId}
            onChange={(e) => onPlayerAChange(e.target.value)}
            className="rounded-lg border border-gray-700 bg-slate-900 px-2.5 py-1 text-xs outline-none"
          >
            {allShortlisted.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>

          <span className="text-xs text-gray-500">vs</span>

          <select
            value={playerBId}
            onChange={(e) => onPlayerBChange(e.target.value)}
            className="rounded-lg border border-gray-700 bg-slate-900 px-2.5 py-1 text-xs outline-none"
          >
            {allShortlisted.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!playerA || !playerB ? (
        <div className="p-6 text-center text-[13px] text-gray-400">
          Select two players to compare.
        </div>
      ) : (
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-3 py-3 text-left text-xs text-gray-400">
                Metric
              </th>

              <th className="px-3 py-3">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-xs font-bold text-black">
                    {getInitials(playerA.fullName)}
                  </div>

                  <span className="text-xs font-bold text-green-400">
                    {playerA.fullName}
                  </span>

                  <span className="text-[10px] text-gray-400">
                    {PositionLabels[playerA.position]} · Age {playerA.age}
                  </span>
                </div>
              </th>

              <th className="px-3 py-3">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-black">
                    {getInitials(playerB.fullName)}
                  </div>

                  <span className="text-xs font-bold text-orange-400">
                    {playerB.fullName}
                  </span>

                  <span className="text-[10px] text-gray-400">
                    {PositionLabels[playerB.position]} · Age {playerB.age}
                  </span>
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {comparisonRows.map((row) => {
              const aNum =
                typeof row.a === "number"
                  ? row.a
                  : parseFloat(String(row.a));

              const bNum =
                typeof row.b === "number"
                  ? row.b
                  : parseFloat(String(row.b));

              const bothNumeric =
                !isNaN(aNum) && !isNaN(bNum);

              const aBetter =
                bothNumeric &&
                (row.higherIsBetter
                  ? aNum > bNum
                  : aNum < bNum);

              const bBetter =
                bothNumeric &&
                (row.higherIsBetter
                  ? bNum > aNum
                  : bNum < aNum);

              return (
                <tr
                  key={row.label}
                  className="border-t border-gray-700"
                >
                  <td className="px-3 py-2.5 text-[13px] text-gray-400">
                    {row.label}
                  </td>

                  <td
                    className={`px-3 py-2.5 text-center text-[13px] ${
                      aBetter
                        ? "font-semibold text-green-400"
                        : "text-gray-300"
                    }`}
                  >
                    {row.a}
                  </td>

                  <td
                    className={`px-3 py-2.5 text-center text-[13px] ${
                      bBetter
                        ? "font-semibold text-green-400"
                        : "text-gray-300"
                    }`}
                  >
                    {row.b}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}