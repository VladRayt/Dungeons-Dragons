export type WeaponType = "longbow" | "twohanded" | "singlehanded";

export interface DamageFormula {
  base: { count: number; sides: number };
  hunters: { count: number; sides: number } | null;
  gloomstalker: { count: number; sides: number } | null;
  zephyr: { count: number; sides: number } | null;
  bonus: number;
}

export interface AttackResult {
  label: string;
  hitRoll: number;
  hitTotal: number;
  crit: boolean;
  success: boolean;
  total: number;
  rolls?: number[];
}

export interface TooltipData {
  title: string;
  content: string;
}
