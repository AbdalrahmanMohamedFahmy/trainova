import { cn } from "@/lib/utils";

type Props = {
  status: string;
  title: string;
  description: string;
};
export default function TacticalRecommendationCard({
  status,
  title,
  description,
}: Props) {
  return (
    <div className=" rectangle-base hover-glow-white items-start">
      <div 
        className={cn(
            
          "text-xs font-bold px-2 py-1 rounded w-fit mb-2 " ,
          status === "CRITICAL" && "text-red-500 bg-red-500/10",
          status === "HIGH" && "text-orange-500 bg-orange-500/10",
          status === "MEDIUM" && "text-yellow-500 bg-yellow-500/10",
        )}
      >
        {status}
      </div>
      <div>
        <h3 className="">{title}</h3>
        <p className="text-secondarytx">{description}</p>
      </div>
    </div>
  );
}
