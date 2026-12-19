interface ProgressBarProps {
  value: number;
  max: number;
  slim?: boolean;
  label?: string;
}

export function ProgressBar({ value, max, slim = false, label }: ProgressBarProps) {
  const safeMax = max <= 0 ? 1 : max;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div
      className={`progress-track${slim ? ' slim' : ''}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `進捗 ${pct}%`}
    >
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
