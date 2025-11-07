import { useState } from "react";
import type { WeaponType, DamageFormula, AttackResult, DiceRoll } from "../types";
import { DEX_BONUS, SECONDARY_HIT_BONUS } from "../constants";

interface UseAttackRollsProps {
  weapon: WeaponType;
  firstRound: boolean;
  huntersMark: boolean;
  zephyrStrike: boolean;
  dreadfulStrike: boolean;
  creatureAC: number;
  secondaryActive: boolean;
  includeSecondaryInRoll: boolean;
  hasSecondary: boolean;
}

export function useAttackRolls({
  weapon,
  firstRound,
  huntersMark,
  zephyrStrike,
  dreadfulStrike,
  creatureAC,
  secondaryActive,
  includeSecondaryInRoll,
  hasSecondary,
}: UseAttackRollsProps) {
  const [attackResultsMain, setAttackResultsMain] = useState<AttackResult[]>(
    []
  );
  const [attackResultsSecondary, setAttackResultsSecondary] = useState<
    AttackResult[]
  >([]);

  const rollDie = (s: number): number => Math.floor(Math.random() * s) + 1;

  const getMainHitBonus = (): number => (weapon === "longbow" ? 9 : 7);

  const getAttackLabels = (): string[] =>
    firstRound
      ? weapon === "longbow"
        ? ["1st attack", "2nd attack", "Gloomstalker Attack"]
        : weapon === "twohanded"
        ? [
            "1st attack",
            "2nd attack",
            "Gloomstalker Attack",
            "Shortsword attack",
          ]
        : ["1st attack", "2nd attack", "Gloomstalker Attack"]
      : weapon === "longbow"
      ? ["1st attack", "2nd attack"]
      : weapon === "twohanded"
      ? ["1st attack", "2nd attack", "Shortsword attack"]
      : ["1st attack", "2nd attack"];

  const getMainDamageFormula = (
    crit: boolean,
    label: string,
    isZephyr: boolean
  ): DamageFormula => {
    const isLongbow = weapon === "longbow";
    const baseDie = isLongbow ? 8 : 6;
    const mult = crit ? 2 : 1;
    return {
      base: { count: 1 * mult, sides: baseDie },
      hunters: huntersMark ? { count: 1 * mult, sides: 6 } : null,
      gloomstalker:
        firstRound && label === "Gloomstalker Attack"
          ? { count: 1 * mult, sides: 8 }
          : null,
      zephyr: isZephyr ? { count: 1 * mult, sides: 8 } : null,
      bonus: isLongbow ? 2 : 0,
    };
  };

  const rollMain = (): void => {
    const labels = getAttackLabels();
    const results: AttackResult[] = [];
    for (let i = 0; i < labels.length; i++) {
      const label = labels[i];
      const roll1 = rollDie(20);
      let hitRoll = roll1;
      if (zephyrStrike && i === 0) {
        const roll2 = rollDie(20);
        hitRoll = Math.max(roll1, roll2);
      }
      const crit = hitRoll === 20;
      const hitTotal = hitRoll + getMainHitBonus();
      const f = getMainDamageFormula(crit, label, zephyrStrike && i === 0);

      // Generate dice breakdown with actual values
      const diceBreakdown: DiceRoll[] = [];

      // Base damage
      const baseRolls = Array.from({ length: f.base.count }, () => rollDie(f.base.sides));
      baseRolls.forEach(value => {
        diceBreakdown.push({ label: "Base", diceType: `d${f.base.sides}`, value });
      });

      // Hunter's Mark
      const huntersRolls = f.hunters
        ? Array.from({ length: f.hunters.count }, () => rollDie(f.hunters!.sides))
        : [];
      huntersRolls.forEach(value => {
        diceBreakdown.push({ label: "Htmk", diceType: `d${f.hunters!.sides}`, value });
      });

      // Gloomstalker
      const gloomstalkerRolls = f.gloomstalker
        ? Array.from({ length: f.gloomstalker.count }, () => rollDie(f.gloomstalker!.sides))
        : [];
      gloomstalkerRolls.forEach(value => {
        diceBreakdown.push({ label: "Gloom", diceType: `d${f.gloomstalker!.sides}`, value });
      });

      // Zephyr Strike
      const zephyrRolls = f.zephyr
        ? Array.from({ length: f.zephyr.count }, () => rollDie(f.zephyr!.sides))
        : [];
      zephyrRolls.forEach(value => {
        diceBreakdown.push({ label: "Zeph", diceType: `d${f.zephyr!.sides}`, value });
      });

      const rolls = [...baseRolls, ...huntersRolls, ...gloomstalkerRolls, ...zephyrRolls];
      const total = rolls.reduce((a, b) => a + b, 0) + f.bonus + DEX_BONUS;
      const success = hitTotal >= creatureAC;

      results.push({
        label,
        hitRoll,
        hitTotal,
        crit,
        success,
        total,
        rolls,
        diceBreakdown,
        hasDreadfulStrike: false
      });
    }

    // Apply Dreadful Strike to first successful hit
    if (dreadfulStrike) {
      const hit = results.find((r) => r.success);
      if (hit) {
        const mult = hit.crit ? 2 : 1;
        const dreadfulRolls = Array.from({ length: 2 * mult }, () => rollDie(6));
        const extra = dreadfulRolls.reduce((a, b) => a + b, 0);

        // Add Dreadful Strike dice to breakdown
        dreadfulRolls.forEach(value => {
          hit.diceBreakdown?.push({ label: "Dstk", diceType: "d6", value });
        });

        hit.total += extra;
        hit.hasDreadfulStrike = true;
      }
    }
    setAttackResultsMain(results);
  };

  const rollSecondary = (): void => {
    const roll = rollDie(20);
    const crit = roll === 20;
    const hitTotal = roll + SECONDARY_HIT_BONUS;
    const success = hitTotal >= creatureAC;

    // Generate dice breakdown
    const diceBreakdown: DiceRoll[] = [];
    const damageRolls = Array.from({ length: crit ? 2 : 1 }, () => rollDie(8));
    damageRolls.forEach(value => {
      diceBreakdown.push({ label: "Base", diceType: "d8", value });
    });

    const dmg = damageRolls.reduce((a, b) => a + b, 0) + 10;

    setAttackResultsSecondary([
      {
        label: "Bite Attack",
        hitRoll: roll,
        hitTotal,
        crit,
        success,
        total: dmg,
        diceBreakdown,
        hasDreadfulStrike: false
      },
    ]);
  };

  const rollAll = (): void => {
    rollMain();
    if (hasSecondary && secondaryActive && includeSecondaryInRoll)
      rollSecondary();
    else setAttackResultsSecondary([]);
  };

  const clearResults = (): void => {
    setAttackResultsMain([]);
    setAttackResultsSecondary([]);
  };

  const getAttackIcon = (label: string): string =>
    weapon === "longbow" ? "🏹" : label.includes("Bite") ? "🦷" : "⚔️";

  const totalMain = attackResultsMain
    .filter((r) => r.success)
    .reduce((a, b) => a + b.total, 0);
  const totalSec = attackResultsSecondary
    .filter((r) => r.success)
    .reduce((a, b) => a + b.total, 0);
  const totalCombined = totalMain + totalSec;

  return {
    attackResultsMain,
    attackResultsSecondary,
    rollAll,
    clearResults,
    getAttackIcon,
    totalMain,
    totalSec,
    totalCombined,
  };
}
