import { fieldClass } from "./formStyles";

export default function LinkInput() {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      링크
      <input
        type="url"
        name="url"
        required
        placeholder="https://example.com"
        className={fieldClass}
      />
    </label>
  );
}
