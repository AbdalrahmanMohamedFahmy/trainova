import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
type Props = {
  number: number;
  src: string;
  name: string;
  position: string;
  status: string;
  rating: number;
  age: number;
  apps: number;
  goals: number;
  assists: number;
  availability: string;
};

export default function PlayerCard({
  src,
  name,
  position,
  status,
  rating,
  age,
  apps,
  goals,
  assists,
  availability,
}: Props) {
  return (
    <div className="rectangle-base hover-glow-white   items-start  ">
      <div className="img">
        <Image
          src={src}
          alt={name}
          width={80}
          height={80}
          className="  object-cover rounded-lg"
        />
      </div>
      <div className="content flex flex-col w-full">
        <div className="top flex justify-between items-center  border-b border-secondarytx/50 pb-4 mb-4">
          <div>
            <h3 className="text-lg font-semibold">{name}</h3>
            <div className="flex gap-4">
              {" "}
              <p className=" bg-blue-500/10 text-blue-500 p-2 rounded-lg">{position}</p>
              <p className={cn("p-2 rounded-lg", status==="Fit"?"text-green-500 bg-green-500/16":"text-red-500 bg-red-500/16")}>{status}</p>
            </div>
          </div>
          <div>
            <p className="text-sm ">Rating</p>
            <p className="text-lg font-semibold">{rating}</p>
          </div>
        </div>
        <div className="bottom flex justify-between items-center ">
          <div className="flex flex-col items-center">
            <p>Age</p>
            <p className="text-sm ">{age}</p>
          </div>
          <div className="flex flex-col items-center">
            <p>Apps</p>
            <p className="text-sm ">{apps}</p>
          </div>
          <div className="flex flex-col items-center">
            <p>Goals</p>
            <p className="text-sm ">{goals}</p>
          </div>
          <div className="flex flex-col items-center">
            <p>Assists</p>
            <p className="text-sm ">{assists}</p>
          </div>
        </div>
        <div className="footer flex justify-between items-center mt-4">
          <p
            className={cn(
              "text-sm",
              availability === "Available" ? "text-green-500" : "text-red-500",
            )}
          >
            {availability}
          </p>
          <Link
            className="bg-secondarytx/30 hover:bg-secondarytx/50 text-white px-4 py-2 rounded-md text-sm"
            href="/player-profile"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
