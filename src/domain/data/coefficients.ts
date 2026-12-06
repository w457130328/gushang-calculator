import type { SchoolKey } from '../types';
import { SCHOOLS_BY_KEY } from './sects';

export interface SchoolCoefficients {
  /** 每点伤害换算成的基础伤害 */
  damage: number;
  /** 每点敏捷换算成的基础伤害 */
  agility: number;
  /** 每点装备固伤换算成的基础伤害 */
  fixed: number;
}

export const SCHOOL_COEFFICIENTS: Record<SchoolKey, SchoolCoefficients> = {
  daughterSkill: { damage: 0.18, agility: 0.5, fixed: 0.83 },
  daughterHidden: { damage: 0, agility: 0.3, fixed: 0.8 },
  earthWhite: { damage: 0.15, agility: 0.35, fixed: 0.5 },
  earthBlack: { damage: 0.15, agility: 0.35, fixed: 0.5 },
  wudidongDamage: { damage: 0.25, agility: 0.7, fixed: 1 },
  wudidongHeal: { damage: 0.125, agility: 0.7, fixed: 1 },
  putuo: { damage: 0.24, agility: 0.7, fixed: 1 },
};

export const EQUIPMENT_SCHOOLS: SchoolKey[] = [
  'daughterSkill',
  'daughterHidden',
  'earthWhite',
  'wudidongDamage',
  'putuo',
];

export function equipmentSchoolLabel(key: SchoolKey): string {
  const school = SCHOOLS_BY_KEY[key];
  if (key === 'earthWhite') return '地府';
  if (key === 'wudidongDamage') return '无底洞(秒)';
  return school.label;
}

/** 戒指/耳饰的伤害系数：普陀的灵饰伤害不计入固伤换算 */
export function accessoryDamageCoefficient(key: SchoolKey): number {
  if (key === 'putuo') return 0;
  return SCHOOL_COEFFICIENTS[key].damage;
}
