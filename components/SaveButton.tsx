import { primaryButtonClass } from "./buttonStyles";

export default function SaveButton({ pending }: { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={primaryButtonClass}>
      {pending ? "저장 중..." : "저장"}
    </button>
  );
}
