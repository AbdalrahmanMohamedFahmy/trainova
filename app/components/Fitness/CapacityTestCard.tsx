"use client";
import type { PhysicalCapacityTest } from "@/app/types/fitnessTypes";

type Props = {
  test: PhysicalCapacityTest;
};

export default function CapacityTestCard({ test }: Props) {
  return (
    <div className="card-glass p-4 space-y-2">
      <div className="flex justify-between items-start">
        <p className="text-xs text-muted-foreground">
          {test.createdAt ? new Date(test.createdAt).toLocaleDateString() : "—"}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-muted-foreground">VO₂ Max</p>
          <p className="font-medium">{test.maximumOxygenConsumption ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Yo-Yo L1</p>
          <p className="font-medium">{test.yoYoIntermittentRecoveryLevel1Distance ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Yo-Yo L2</p>
          <p className="font-medium">{test.yoYoIntermittentRecoveryLevel2Distance ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">10m Sprint</p>
          <p className="font-medium">{test.time10Meters ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">30m Sprint</p>
          <p className="font-medium">{test.time30Meters ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">CMJ</p>
          <p className="font-medium">{test.countermovementJumpHeight ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">RSI</p>
          <p className="font-medium">{test.reactiveStrengthIndex ?? "—"}</p>
        </div>
      </div>
    </div>
  );
}
