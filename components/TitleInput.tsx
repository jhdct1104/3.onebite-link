import { fieldClass } from "./formStyles";

export default function TitleInput() {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      제목
      <input
        type="text"
        name="title"
        placeholder="비워두면 페이지 제목을 사용합니다"
        className={fieldClass}
      />
    </label>
  );
}
