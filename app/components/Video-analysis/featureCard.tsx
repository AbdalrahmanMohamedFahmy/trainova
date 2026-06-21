import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
type Props = {
  title: string;
  description: string;
  Icon: LucideIcon;
  color:string,
  bgcolor:string
};
export default function FeatureCard({ title, description, Icon,color,bgcolor }: Props) {
  return (
    <div className={cn("bg-secondarybg text-secondarytx flex flex-col items-center space-y-2 p-4 rounded-xl", "hover-glow-white")}>
      <div className={cn("icon-container", color, bgcolor)}>
        <Icon className="" size={24} />
      </div>
      <h3 className=" font-bold text-xl">{title}</h3>
      <p>{description}</p>
    </div>
  );
}
