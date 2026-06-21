import { Field, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";

type Props = {
  label: string;
  value: number;
};

export function ProgressBar({ label, value }: Props) {

  const progressColor =
    value < 33
      ? "[&>div]:bg-red-500"
      : value < 66
      ? "[&>div]:bg-yellow-500"
      : "[&>div]:bg-blue-500";

  return (
    <Field className="w-full ">
      <FieldLabel htmlFor="progress-upload">
        <p>{label}</p>
        <span className="ml-auto">{value}%</span>
      </FieldLabel>

      <Progress
        value={value}
        id="progress-upload"
        className={progressColor}
      />
    </Field>
  );
}