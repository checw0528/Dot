type SettingNameInputProps = {
  id: number;
  name: string;
  maxLength: number;
  isChanged: boolean;
  onChange: (name: string) => void;
};

// 평소에는 글자처럼 보이고, 누르면 바로 고칠 수 있는 이름 칸
export function SettingNameInput({
  id,
  name,
  maxLength,
  isChanged,
  onChange,
}: SettingNameInputProps) {
  return (
    <span className="flex min-w-0 flex-1 items-center gap-1">
      <input
        type="text"
        value={name}
        maxLength={maxLength}
        aria-label={`이름 수정 (${id}번)`}
        aria-invalid={name.trim() ? undefined : true}
        placeholder="이름을 입력해 주세요"
        onChange={(event) => onChange(event.target.value)}
        className="h-7.5 w-full min-w-0 rounded-lg border border-transparent bg-transparent px-2 text-(length:--fs-body-sub) leading-4.5 font-bold outline-none hover:border-(--border-default) focus:border-(--point-purple) aria-invalid:border-(--point-error)"
      />
      {isChanged && (
        <span className="shrink-0 text-(length:--fs-caption) font-medium text-(--point-purple-dark)">
          저장 전
        </span>
      )}
    </span>
  );
}
