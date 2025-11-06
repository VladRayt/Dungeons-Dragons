interface CharacterCardProps {
  name: string;
  photo: string;
  onClick?: () => void;
  muted?: boolean;
  note?: string;
}

export function CharacterCard({
  name,
  photo,
  onClick,
  muted,
  note,
}: CharacterCardProps) {
  return (
    <div
      className={`flex flex-col items-center ${
        onClick ? "cursor-pointer" : ""
      }`}
      onClick={onClick}
    >
      <img
        src={photo}
        alt={name}
        className={`w-48 h-48 object-cover rounded-lg shadow-md ${
          muted ? "opacity-60" : ""
        }`}
      />
      <p className="font-semibold mt-2">{name}</p>
      {note && <p className="text-sm text-gray-400">{note}</p>}
    </div>
  );
}
