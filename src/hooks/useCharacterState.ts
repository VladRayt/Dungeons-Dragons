import { useState } from "react";
import type { WeaponType, TooltipData } from "../types";

export function useCharacterState() {
  const [creatureAC, setCreatureAC] = useState<number>(15);
  const [firstRound, setFirstRound] = useState<boolean>(true);
  const [dreadfulStrike, setDreadfulStrike] = useState<boolean>(true);
  const [huntersMark, setHuntersMark] = useState<boolean>(true);
  const [zephyrStrike, setZephyrStrike] = useState<boolean>(false);
  const [weapon, setWeapon] = useState<WeaponType>("longbow");

  const [secondaryActive, setSecondaryActive] = useState<boolean>(false);
  const [includeSecondaryInRoll, setIncludeSecondaryInRoll] =
    useState<boolean>(true);

  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [errorPopup, setErrorPopup] = useState<string | null>(null);
  const [logoKey, setLogoKey] = useState<number>(0);

  const handleWeaponChange = (newWeapon: WeaponType): void => {
    if (
      zephyrStrike &&
      (newWeapon === "twohanded" || newWeapon === "singlehanded")
    ) {
      setErrorPopup(
        "Deselect Zephyr Strike before making this selection. Zephyr Strike is reserved for Longbow attacks."
      );
      return;
    }
    setWeapon(newWeapon);
  };

  const triggerLogoAnimation = () => {
    setLogoKey((k) => k + 1);
  };

  return {
    creatureAC,
    setCreatureAC,
    firstRound,
    setFirstRound,
    dreadfulStrike,
    setDreadfulStrike,
    huntersMark,
    setHuntersMark,
    zephyrStrike,
    setZephyrStrike,
    weapon,
    handleWeaponChange,
    secondaryActive,
    setSecondaryActive,
    includeSecondaryInRoll,
    setIncludeSecondaryInRoll,
    tooltip,
    setTooltip,
    errorPopup,
    setErrorPopup,
    logoKey,
    triggerLogoAnimation,
  };
}
