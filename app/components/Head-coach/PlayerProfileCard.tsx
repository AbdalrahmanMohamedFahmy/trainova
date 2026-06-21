import Image from "next/image";

type Props = {
  src: string;
  name: string;
  position: string;
  age: number;
  status: string;
  rating: number;
  height: number;
  weight: number;
  goals: number;
  minutesPlayed: number;
};

export default function PlayerProfileCard({
  src,
  name,
  position,
  status,
  rating,
  age,
  height,
  weight,
  goals,
  minutesPlayed,
}: Props) {
  const statusColor =
    status === "Available"
      ? "bg-green-500/10 text-green-500"
      : status === "Injured"
      ? "bg-red-500/10 text-red-500"
      : "bg-amber-500/10 text-amber-500";

  return (
    <div className="card-base hover-glow-white flex gap-8 items-center">

      {/* Player Image */}
      <div className="relative">
        <Image
          src={src}
          alt={name}
          width={160}
          height={160}
          className="rounded-2xl object-cover border border-border"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 w-full">

        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="h2">{name}</h2>

            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-mutedtx">
                {position}
              </span>

              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor}`}
              >
                {status}
              </span>
            </div>
          </div>

          {/* Rating Box */}
          <div className="bg-activebg px-6 py-3 rounded-xl text-center">
            <p className="text-xs text-mutedtx">Rating</p>
            <p className="text-2xl font-semibold text-activetx">
              {rating}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-5 gap-4">

          <Stat label="Age" value={age} />
          <Stat label="Height" value={`${height} cm`} />
          <Stat label="Weight" value={`${weight} kg`} />
          <Stat label="Goals" value={goals} />
          <Stat label="Minutes" value={minutesPlayed} />

        </div>
      </div>
    </div>
  );
}

/* Reusable Stat Component */
function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-surfacebg p-4 rounded-xl border border-border flex flex-col items-center">
      <p className="text-xs text-mutedtx">{label}</p>
      <p className="text-lg font-semibold text-secondarytx mt-1">
        {value}
      </p>
    </div>
  );
}