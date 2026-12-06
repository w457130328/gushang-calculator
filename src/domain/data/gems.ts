import type { UpgradeStat } from '../types';

export interface GemPreset {
  key: string;
  label: string;
  stat: UpgradeStat;
  amount: number;
  hint: string;
}

export const GEM_PRESETS: GemPreset[] = [
  {
    key: 'weapon-sun',
    label: '武器太阳石',
    stat: 'weaponDamage',
    amount: 8,
    hint: '每颗约 +8 武器伤害',
  },
  {
    key: 'helmet-sun',
    label: '头盔太阳石',
    stat: 'otherDamage',
    amount: 8,
    hint: '每颗约 +8 其他装备伤害',
  },
  {
    key: 'damage-gem',
    label: '伤害宝石',
    stat: 'otherDamage',
    amount: 4,
    hint: '每颗约 +4 伤害',
  },
  {
    key: 'fixed-gem',
    label: '固伤宝石',
    stat: 'fixedDamage',
    amount: 4,
    hint: '每颗约 +4 装备固伤',
  },
  {
    key: 'agility-gem',
    label: '敏捷宝石',
    stat: 'agility',
    amount: 1,
    hint: '每颗约 +1 敏捷',
  },
  {
    key: 'fixed-rune',
    label: '固伤符石',
    stat: 'fixedRunes',
    amount: 1,
    hint: '每颗 +2 固伤（计算时 ×2）',
  },
];
