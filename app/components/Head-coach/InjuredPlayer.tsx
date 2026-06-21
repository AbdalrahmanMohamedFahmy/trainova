import { Progress } from "@/components/ui/progress";
import Image from "next/image";

type Props = {
  src: string;
  name: string;
  position: string;
  status: string;
  availability: string;
  injuryName: string;
  injuryDate: string;
  ExpectedReturn: string;
  percentageOfRecovery: number;
  degreeOfInjury: string;
};

export default function InjuredPlayer({
  src,
  name,
  position,
  status,
  availability,
  injuryName,
  injuryDate,
  ExpectedReturn,
  percentageOfRecovery,
  degreeOfInjury,
}: Props) {
  return (
    <div className="card-base bg-thirdbg">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <Image
            src={src}
            alt="Player Image"
            width={100}
            height={100}
            className="rounded-full object-cover"
          ></Image>
          <div>
            <div className="flex gap-4">
              <h2>{name}</h2>
              <p className="bg-blue-500/20 p-2 rounded-xl">{position}</p>
            </div>
            <p>{injuryName}</p>
          </div>
        </div>
        <p>{degreeOfInjury}</p>
      </div>
      <div className="flex justify-between">
        <div>
          <p>Injury Date: {injuryDate}</p>
        </div>

        <div>
          <p>Expected Return: {ExpectedReturn}</p>
        </div>
        <div>
          <p>status: {status}</p>
        </div>
      </div>
      <div>
        <div className="flex justify-between"><p>Recovery Progress </p>
        {percentageOfRecovery}%</div>
        <Progress
          value={percentageOfRecovery}
          color="bg-blue-400"
          className="w-full"
        />
      </div>
    </div>
  );
}
