type ToolFieldChipsProps = {
  fields: string[];
  selectedFields: string[];
  onChange: (selectedFields: string[]) => void;
};

export function ToolFieldChips({ fields, selectedFields, onChange }: ToolFieldChipsProps) {
  const handleClick = (field: string) => {
    onChange(
      selectedFields.includes(field)
        ? selectedFields.filter((selected) => selected !== field)
        : [...selectedFields, field],
    );
  };

  return (
    <div className="col-span-4 flex flex-wrap gap-1">
      {fields.map((field) => (
        <button
          key={field}
          type="button"
          aria-pressed={selectedFields.includes(field)}
          onClick={() => handleClick(field)}
          className="h-5 cursor-pointer rounded-lg border border-(--border-default) bg-(--bg-default) px-(--space-xs) text-(--text-sub) aria-pressed:border-(--bg-charcoal) aria-pressed:bg-(--bg-charcoal) aria-pressed:text-(--text-inverse)"
        >
          {field}
        </button>
      ))}
    </div>
  );
}
