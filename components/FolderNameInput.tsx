import { fieldClass } from "./formStyles";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function FolderNameInput({ value, onChange }: Props) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      폴더 이름
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={30}
        autoFocus
        placeholder="예: 여행"
        className={fieldClass}
      />
    </label>
  );
}
