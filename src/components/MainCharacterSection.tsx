import type { WeaponType, TooltipData } from "../types";
import { CharacterCard } from "./CharacterCard";
import { Toggle, Radio, TooltipToggle } from "./FormControls";
import { TOOLTIPS } from "../data/tooltips";

interface MainCharacterSectionProps {
  mainName: string;
  mainPhoto: string;
  firstRound: boolean;
  setFirstRound: (value: boolean) => void;
  dreadfulStrike: boolean;
  setDreadfulStrike: (value: boolean) => void;
  huntersMark: boolean;
  setHuntersMark: (value: boolean) => void;
  zephyrStrike: boolean;
  setZephyrStrike: (value: boolean) => void;
  handleWeaponChange: (weapon: WeaponType) => void;
  weapon: WeaponType;
  rollAll: () => void;
  includeSecondaryInRoll: boolean;
  setIncludeSecondaryInRoll: (value: boolean) => void;
  setTooltip: (tooltip: TooltipData | null) => void;
}

export function MainCharacterSection({
  mainName,
  mainPhoto,
  firstRound,
  setFirstRound,
  dreadfulStrike,
  setDreadfulStrike,
  huntersMark,
  setHuntersMark,
  zephyrStrike,
  setZephyrStrike,
  handleWeaponChange,
  weapon,
  rollAll,
  includeSecondaryInRoll,
  setIncludeSecondaryInRoll,
  setTooltip,
}: MainCharacterSectionProps) {
  return (
    <div className="flex flex-col md:flex-row gap-6 mb-6">
      <CharacterCard name={mainName} photo={mainPhoto} />
      <div className="space-y-3">
        <Toggle
          label="First Round"
          checked={firstRound}
          onChange={() => setFirstRound(!firstRound)}
        />
        <TooltipToggle
          label="Dreadful Strike (3)"
          checked={dreadfulStrike}
          onChange={() => setDreadfulStrike(!dreadfulStrike)}
          onInfo={() => setTooltip(TOOLTIPS.dreadfulStrike)}
        />
        <TooltipToggle
          label="Hunter's Mark"
          checked={huntersMark}
          onChange={() => setHuntersMark(!huntersMark)}
          onInfo={() => setTooltip(TOOLTIPS.huntersMark)}
        />
        <TooltipToggle
          label="Zephyr Strike"
          checked={zephyrStrike}
          onChange={() => {
            const next = !zephyrStrike;
            setZephyrStrike(next);
            if (next) handleWeaponChange("longbow");
          }}
          onInfo={() => setTooltip(TOOLTIPS.zephyrStrike)}
        />
        <Radio
          name="weapon"
          label="Scimitar + Shortsword"
          checked={weapon === "twohanded"}
          onChange={() => handleWeaponChange("twohanded")}
        />
        <Radio
          name="weapon"
          label="Scimitar"
          checked={weapon === "singlehanded"}
          onChange={() => handleWeaponChange("singlehanded")}
        />
        <Radio
          name="weapon"
          label="Longbow (+2 Magic)"
          checked={weapon === "longbow"}
          onChange={() => handleWeaponChange("longbow")}
        />
        <Toggle
          label="Include 2nd Character"
          checked={includeSecondaryInRoll}
          onChange={() => setIncludeSecondaryInRoll(!includeSecondaryInRoll)}
        />
        <button
          onClick={rollAll}
          className="bg-black text-white px-6 py-2 rounded text-lg"
        >
          Roll
        </button>
      </div>
    </div>
  );
}
