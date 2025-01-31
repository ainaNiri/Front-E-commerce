import { FieldError } from "react-hook-form";

type TextAreaFieldProps = {
  label: string;
  type?: string;
  register: any;
  name: string;
  error?: FieldError;
  rows: number;
};

const TextAreaField = ({
  label,
  type = "text",
  register,
  name,
  error,
  rows,
}: TextAreaFieldProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs text-gray-500">{label}</label>
      <textarea
        type={type}
        {...register(name)}
        className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
        rows={rows}
      />
      {error?.message && (
        <p className="text-xs text-red-400">{error.message.toString()}</p>
      )}
    </div>
  );
};

export default TextAreaField;
