import { useState } from "react";
import type { WeaponType, DamageFormula, AttackResult } from "../types";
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
      const rolls: number[] = [
        ...Array.from({ length: f.base.count }, () => rollDie(f.base.sides)),
        ...(f.hunters
          ? Array.from({ length: f.hunters.count }, () =>
              rollDie(f.hunters!.sides)
            )
          : []),
        ...(f.gloomstalker
          ? Array.from({ length: f.gloomstalker.count }, () =>
              rollDie(f.gloomstalker!.sides)
            )
          : []),
        ...(f.zephyr
          ? Array.from({ length: f.zephyr.count }, () =>
              rollDie(f.zephyr!.sides)
            )
          : []),
      ];
      const total = rolls.reduce((a, b) => a + b, 0) + f.bonus + DEX_BONUS;
      const success = hitTotal >= creatureAC;
      results.push({ label, hitRoll, hitTotal, crit, success, total, rolls });
    }

    if (dreadfulStrike) {
      const hit = results.find((r) => r.success);
      if (hit) {
        const mult = hit.crit ? 2 : 1;
        const extra = Array.from({ length: 2 * mult }, () => rollDie(6)).reduce(
          (a, b) => a + b,
          0
        );
        hit.total += extra;
      }
    }
    setAttackResultsMain(results);
  };

  const rollSecondary = (): void => {
    const roll = rollDie(20);
    const crit = roll === 20;
    const hitTotal = roll + SECONDARY_HIT_BONUS;
    const success = hitTotal >= creatureAC;
    const dmg =
      Array.from({ length: crit ? 2 : 1 }, () => rollDie(8)).reduce(
        (a, b) => a + b,
        0
      ) + 10;
    setAttackResultsSecondary([
      {
        label: "Bite Attack",
        hitRoll: roll,
        hitTotal,
        crit,
        success,
        total: dmg,
      },
    ]);
  };

  const rollAll = (): void => {
    rollMain();
    if (hasSecondary && secondaryActive && includeSecondaryInRoll)
      rollSecondary();
    else setAttackResultsSecondary([]);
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
    getAttackIcon,
    totalMain,
    totalSec,
    totalCombined,
  };
}
