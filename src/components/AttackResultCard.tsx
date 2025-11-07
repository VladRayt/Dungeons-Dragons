import type { DiceRoll } from "../types";

interface AttackResultCardProps {
  label: string;
  icon: string;
  crit: boolean;
  success: boolean;
  hitRoll: number;
  hitTotal: number;
  total: number;
  diceBreakdown?: DiceRoll[];
  hasDreadfulStrike?: boolean;
}

export function AttackResultCard({
  label,
  icon,
  crit,
  success,
  hitRoll,
  hitTotal,
  total,
  diceBreakdown,
  hasDreadfulStrike,
}: AttackResultCardProps) {
  return (
    <div className="bg-neutral-900/90 p-3 rounded-xl border border-neutral-700/50 animate-fadeIn hover:scale-[1.02] transition-transform duration-200 h-[280px] flex flex-col">
      {/* HEADER */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-white text-sm flex items-center gap-1 flex-1">
          <span className="text-base">{icon}</span>
          <span className="truncate">{label}</span>
          {hasDreadfulStrike && (
            <span className="text-orange-400 flex items-center gap-0.5">
              <span className="text-sm">⚡</span>
            </span>
          )}
        </h3>
        {success ? (
          <span className="text-green-400 font-semibold px-2 py-0.5 bg-green-700/30 rounded-full text-xs border border-green-600/50 whitespace-nowrap">
            Success
          </span>
        ) : (
          <span className="text-red-400 font-semibold px-2 py-0.5 bg-red-700/30 rounded-full text-xs border border-red-600/50 whitespace-nowrap">
            Miss
          </span>
        )}
      </div>

      {/* STATS */}
      <div className="space-y-2 text-sm mb-2">
        <div className="flex items-center justify-between border-b border-neutral-700/30">
          <span className="text-gray-300 flex items-center gap-1 text-xs">
            <span className="text-white">|</span> Hit Roll
          </span>
          <span className="font-bold text-white flex items-center gap-1 text-sm">
            {hitRoll}
            {crit && <span className="text-orange-400 text-xs">🔥</span>}
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-neutral-700/30">
          <span className="text-white text-xs">Hit Roll (+)</span>
          <span className="font-bold text-white text-sm">{hitTotal}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white text-xs">Total Damage</span>
          <span className="font-bold text-white text-sm">{total}</span>
        </div>
      </div>

      {/* DICE BREAKDOWN */}
      {diceBreakdown && diceBreakdown.length > 0 && (
        <div className="pt-1 border-t border-neutral-700/30 flex-1 overflow-y-auto">
          <p className="text-xs text-gray-400 mb-2 font-semibold">
            Dice Breakdown:
          </p>
          <div className="flex flex-wrap gap-1">
            {diceBreakdown.map((dice, idx) => {
              const bgColor =
                dice.label === "Base"
                  ? "bg-blue-700/60 text-blue-200"
                  : dice.label === "Htmk"
                  ? "bg-purple-700/60 text-purple-200"
                  : dice.label === "Dstk"
                  ? "bg-orange-700/60 text-orange-200"
                  : dice.label === "Gloom"
                  ? "bg-green-700/60 text-green-200"
                  : dice.label === "Zeph"
                  ? "bg-cyan-700/60 text-cyan-200"
                  : "bg-neutral-700/60 text-gray-200";

              return (
                <span
                  key={idx}
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold ${bgColor} border border-white/10`}
                >
                  {dice.label} {dice.diceType}: {dice.value}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
