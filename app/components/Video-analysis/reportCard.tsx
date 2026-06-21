import { FileText } from "lucide-react";

type Props = {
  namesOfTeams: string;
  time: string;
  status: string;
};
export default function ReportCard({ namesOfTeams, time, status }: Props) {
  return (
    <div className="flex justify-between items-center p-4 rounded-xl hover:bg-gray-400/10  ">
      <div className="flex gap-4 items-center ">
        <div className=" text-blue-600 bg-blue-600/20 p-2 rounded-xl">
          <FileText size={24}></FileText>
        </div>
        <div>
          <p className=" text-xl ">{namesOfTeams}</p>
          <span className="text-secondarytx">{time}</span>
        </div>
      </div>
<p className={`px-2 py-1 rounded-md text-xs font-bold ${status === 'Completed' ? 'bg-green-400/20 text-green-400' : 'bg-red-400/20 text-red-400'}`}>
  {status}
</p>    </div>
  );
}
