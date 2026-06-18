import { getStatusColors } from '@/lib/mock-data';

type StatusBadgeProps = {
  label: string;
  type: string;
};

export default function StatusBadge({ label, type }: StatusBadgeProps) {
  const { fg, bg } = getStatusColors(type);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${fg} ${bg}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full bg-current`} />
      {label}
    </span>
  );
}
