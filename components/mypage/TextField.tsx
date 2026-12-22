type TextFieldProps = {
  label: string;
  name: string;
  defaultValue: string;
  placeholder: string;
};

export function TextField({ label, name, defaultValue, placeholder }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="leading-5 font-bold">{label}</span>
      <input
        name={name}
        type="text"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="input"
      />
    </label>
  );
}
