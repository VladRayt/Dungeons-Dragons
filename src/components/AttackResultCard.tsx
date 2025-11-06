interface AttackResultCardProps {
  label: string;
  icon: string;
  crit: boolean;
  success: boolean;
  hitRoll: number;
  hitTotal: number;
  total: number;
}

export function AttackResultCard({
  label,
  icon,
  crit,
  success,
  hitRoll,
  hitTotal,
  total,
}: AttackResultCardProps) {
  return (
    <div className="p-4 rounded bg-white/5 border border-neutral-700 mb-3">
      <p className="font-bold text-lg flex items-center gap-2">
        {icon} {label}
        {crit && <span className="text-red-400 font-bold">🔥 Critical!</span>}
        {success ? (
          <span className="ml-auto text-green-400 font-bold">SUCCESS</span>
        ) : (
          <span className="ml-auto text-red-400 font-bold">MISS</span>
        )}
      </p>
      <p>Hit Roll (actual): {hitRoll}</p>
      <p>Hit Roll (+): {hitTotal}</p>
      <p>Total Damage: {total}</p>
    </div>
  );
}
