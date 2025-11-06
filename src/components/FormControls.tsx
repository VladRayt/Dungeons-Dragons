interface TooltipToggleProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  onInfo: () => void;
}

export function TooltipToggle({
  label,
  checked,
  onChange,
  onInfo,
}: TooltipToggleProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
      <button
        onClick={onInfo}
        type="button"
        className="ml-1 text-amber-400 hover:text-amber-300 text-lg"
      >
        📜
      </button>
    </label>
  );
}

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

interface RadioProps {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}

export function Radio({ name, label, checked, onChange }: RadioProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}
