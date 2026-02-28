export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 mb-3">
      <label className="text-sm text-gray-600">{label}</label>
      {children}
    </div>
  );
}
