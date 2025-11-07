import { RotateCcw } from "lucide-react";

interface HeaderProps {
  totalCombined: number;
  onReset: () => void;
  isIOS: boolean;
  logoKey: number;
  logoAnimation: string;
  logoFallback: string;
}

export function Header({
  totalCombined,
  onReset,
  isIOS,
  logoKey,
  logoAnimation,
  logoFallback,
}: HeaderProps) {
  return (
    <div className="flex items-center justify-end relative">
      {/* LOGO - positioned absolutely in top-left corner */}
      <div className="absolute -left-10 -top-5 sm:-top-10 sm:-left-30 md:-left-20 w-[150px] sm:w-[360px] md:w-[252px] lg:w-[360px] pointer-events-auto z-10">
        {isIOS ? (
          <img
            src={logoFallback}
            alt="logo"
            width="360"
            height="360"
            className="rounded-md object-contain"
          />
        ) : (
          <video
            key={logoKey}
            src={logoAnimation}
            width="360"
            height="360"
            autoPlay
            muted
            playsInline
            onEnded={(e) => (e.target as HTMLVideoElement).pause()}
            className="rounded-md object-contain"
          />
        )}
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="bg-green-700/80 px-4 py-2 rounded-lg text-[12px] sm:text-base font-semibold">
          Combined Total Damage (SUCCESS only): {totalCombined}
        </div>
        <button
          onClick={onReset}
          className="bg-green-700/80 hover:bg-green-600/80 p-2 rounded-lg transition-colors"
          title="Reset to default settings"
        >
          <RotateCcw className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
        </button>
      </div>
    </div>
  );
}
