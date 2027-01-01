import type { ComponentProps } from "react";
import { fieldClass } from "./formStyles";

type Props = ComponentProps<"input"> & { label: string };

export default function AuthField({ label, ...inputProps }: Props) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      {label}
      <input {...inputProps} className={fieldClass} />
    </label>
  );
}
