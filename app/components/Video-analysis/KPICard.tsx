import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
type Props = {
  title: string;
  value: number|string;
  color?: string;
  bgcolor?: string;
  Icon: LucideIcon;
  description?: string;
};

export default function KPICard({
  title,
  value,
  Icon,
  description,
  color,
  bgcolor,
}: Props) {
  return (
    <div className={cn(" card-base", "hover-glow-white","col-span-12 md:col-span-6 lg:col-span-3")}>
      <div className="space-y-2">
        <div className="flex justify-between">
          <h3>{title}</h3>
          <div
            className={cn(
              "icon-container",
              "bg-secondarytx/20",
              color,
              bgcolor,
            )}
          >
            <Icon className="" size={24} />
          </div>
        </div>
        <div>
          {" "}
          <p className=" font-bold text-xl">{value}</p>
          {description && <p>{description}</p>}
        </div>
      </div>
    </div>
  );
}
