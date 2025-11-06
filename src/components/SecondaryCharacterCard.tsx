interface SecondaryCharacterCardProps {
  name: string;
  photo: string;
  photoInactive: string;
  isActive: boolean;
  onClick: () => void;
  totalDamage?: number;
}

export function SecondaryCharacterCard({
  name,
  photo,
  photoInactive,
  isActive,
  onClick,
  totalDamage,
}: SecondaryCharacterCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-neutral-900/90 rounded-xl overflow-hidden shadow-2xl h-[260px] border border-neutral-700/50 cursor-pointer hover:border-green-700/50 transition-all relative ${
        !isActive ? "opacity-60" : ""
      }`}
    >
      {/* Active/Inactive Badge - top right */}
      <div className="absolute top-3 right-3 z-10">
        <span
          className={`text-xs px-3 py-1 rounded-full font-semibold ${
            isActive
              ? "bg-green-700/60 text-green-300 border border-green-600/50"
              : "bg-neutral-800/80 text-gray-400 border border-neutral-700/50"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      {/* HEADER WITH PHOTO, NAME, TOTAL DAMAGE */}
      <div className="flex items-start gap-4 p-4 h-full">
        {/* Photo on the left */}
        <img
          src={isActive ? photo : photoInactive}
          alt={name}
          className="w-[100px] h-[100px] object-cover rounded-lg shadow-lg flex-shrink-0"
        />

        {/* Name and Total Damage on the right */}
        <div className="flex flex-col gap-3 pt-1">
          <h2 className="font-bold text-white text-md pr-16">{name}</h2>
          {totalDamage !== undefined && (
            <div className="bg-green-900/50 px-3 py-2 rounded-lg border border-green-700/50">
              <p className="text-sm font-semibold text-green-300">
                Total Damage : {totalDamage}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
