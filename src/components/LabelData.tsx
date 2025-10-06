type LabelDataProps = {
  label: string;
  data: string | number | undefined;
};

export default function LabelData({
  label,
  data
}: LabelDataProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-base font-bold text-gray-700">{label}</label>
      <span className="text-sm text-gray-600">{data}</span>
    </div>
  );
}