import Image from "next/image";

type Props = {
  src: string;
  name: string;
  injuryName: string;
  checkupDate: string;
};

export default function UpcomingCheckup({
  src,
  name,
  injuryName,
  checkupDate,
}: Props) {
  return (
    <div className="rectangle-base bg-thirdbg justify-between">
      <div className="flex gap-4">
        <Image
          src={src}
          alt="Player Image"
            width={100}
            height={100}
            className="rounded-full object-cover"
        ></Image>
        <div>
          <h3>{name}</h3>
          <p>{injuryName}</p>
        </div>
      </div>{" "}
      <p>Checkup Date: {checkupDate}</p>
    </div>
  );
}
