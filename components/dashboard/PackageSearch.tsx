"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function PackageSearch({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="text"
      placeholder="🔍 Search packages..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full max-w-sm rounded-lg border px-4 py-2"
    />
  );
}