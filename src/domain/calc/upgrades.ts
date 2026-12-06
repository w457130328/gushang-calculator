import { cloneCharacter } from '../defaults';
import type { CharacterInput, CharacterResult, GemUpgrade, UpgradeStat } from '../types';
import { calcCharacter, diffSchools, type SchoolResultDiff } from './character';

export const UPGRADE_STAT_LABELS: Record<UpgradeStat, string> = {
  agility: '敏捷',
  weaponDamage: '武器伤害',
  otherDamage: '其他装备伤害',
  fixedDamage: '装备固伤',
  fixedRunes: '固伤符石',
  magicTraining: '法修',
  shenmu: '神木符',
  guildTreasure: '帮派秘宝',
};

export function applyUpgrade(
  input: CharacterInput,
  stat: UpgradeStat,
  amount: number,
): CharacterInput {
  const next = cloneCharacter(input);
  const current = next[stat] as number;
  const value =
    stat === 'guildTreasure' ? Number((current + amount).toFixed(4)) : current + amount;
  return { ...next, [stat]: value };
}

export function applyGemUpgrades(base: CharacterInput, upgrades: GemUpgrade[]): CharacterInput {
  return upgrades.reduce(
    (input, upgrade) => applyUpgrade(input, upgrade.stat, upgrade.amount),
    cloneCharacter(base),
  );
}

export interface UpgradeDiff {
  before: CharacterResult;
  after: CharacterResult;
  schools: SchoolResultDiff[];
  statDeltas: { stat: UpgradeStat; label: string; delta: number }[];
}

export function diffCharacter(before: CharacterInput, after: CharacterInput): UpgradeDiff {
  const beforeResult = calcCharacter(before);
  const afterResult = calcCharacter(after);
  const stats: UpgradeStat[] = [
    'agility',
    'weaponDamage',
    'otherDamage',
    'fixedDamage',
    'fixedRunes',
    'magicTraining',
    'shenmu',
    'guildTreasure',
  ];

  return {
    before: beforeResult,
    after: afterResult,
    schools: diffSchools(beforeResult, afterResult),
    statDeltas: stats
      .map((stat) => ({
        stat,
        label: UPGRADE_STAT_LABELS[stat],
        delta: Number(((after[stat] as number) - (before[stat] as number)).toFixed(4)),
      }))
      .filter((item) => item.delta !== 0),
  };
}
