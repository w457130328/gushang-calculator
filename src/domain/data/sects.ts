import type { Formation, SchoolKey, SchoolMode, Sect } from '../types';

export const SECTS: Sect[] = ['daughter', 'earth', 'putuo', 'wudidong'];

export const SECT_LABELS: Record<Sect, string> = {
  daughter: '女儿村',
  earth: '阴曹地府',
  putuo: '普陀山',
  wudidong: '无底洞',
};

export const SECT_SHORT_LABELS: Record<Sect, string> = {
  daughter: '女儿',
  earth: '地府',
  putuo: '普陀',
  wudidong: '无底洞',
};

export const FORMATIONS: { key: Formation; label: string }[] = [
  { key: 'heaven', label: '天阵' },
  { key: 'heavenBoost', label: '天阵扶阵' },
  { key: 'normal', label: '普通阵' },
];

export const FORMATION_LABELS: Record<Formation, string> = {
  heaven: '天阵',
  heavenBoost: '天阵扶阵',
  normal: '普通阵',
};

export interface SchoolDefinition {
  key: SchoolKey;
  label: string;
  shortLabel: string;
  sect: Sect;
  mode: SchoolMode;
  maxTargets: (skill: number) => number;
}

const daughterMaxTargets = (skill: number) =>
  skill >= 150 ? 7 : skill >= 125 ? 6 : skill >= 100 ? 5 : skill >= 75 ? 4 : skill >= 50 ? 3 : 2;

const putuoMaxTargets = (skill: number) =>
  skill >= 180 ? 6 : skill >= 135 ? 5 : skill >= 90 ? 4 : skill >= 45 ? 3 : 2;

const wudidongMaxTargets = (skill: number) =>
  skill >= 140 ? 5 : skill >= 105 ? 4 : skill >= 70 ? 3 : 2;

export const SCHOOL_DEFINITIONS: SchoolDefinition[] = [
  {
    key: 'daughterSkill',
    label: '女儿(技)',
    shortLabel: '女儿技',
    sect: 'daughter',
    mode: 'main',
    maxTargets: daughterMaxTargets,
  },
  {
    key: 'daughterHidden',
    label: '女儿(暗)',
    shortLabel: '女儿暗',
    sect: 'daughter',
    mode: 'alt',
    maxTargets: daughterMaxTargets,
  },
  {
    key: 'earthWhite',
    label: '地府(白)',
    shortLabel: '地府白',
    sect: 'earth',
    mode: 'main',
    maxTargets: daughterMaxTargets,
  },
  {
    key: 'earthBlack',
    label: '地府(黑)',
    shortLabel: '地府黑',
    sect: 'earth',
    mode: 'alt',
    maxTargets: daughterMaxTargets,
  },
  {
    key: 'wudidongDamage',
    label: '无底洞(秒)',
    shortLabel: '无底洞秒',
    sect: 'wudidong',
    mode: 'main',
    maxTargets: wudidongMaxTargets,
  },
  {
    key: 'wudidongHeal',
    label: '无底洞(奶)',
    shortLabel: '无底洞奶',
    sect: 'wudidong',
    mode: 'alt',
    maxTargets: wudidongMaxTargets,
  },
  {
    key: 'putuo',
    label: '普陀',
    shortLabel: '普陀',
    sect: 'putuo',
    mode: 'main',
    maxTargets: putuoMaxTargets,
  },
];

export const SCHOOLS_BY_KEY = Object.fromEntries(
  SCHOOL_DEFINITIONS.map((school) => [school.key, school]),
) as Record<SchoolKey, SchoolDefinition>;

export const SCHOOL_KEYS = SCHOOL_DEFINITIONS.map((school) => school.key);

export function getSchool(key: SchoolKey): SchoolDefinition {
  return SCHOOLS_BY_KEY[key];
}

export function schoolsForSect(sect: Sect): { main: SchoolKey; alt?: SchoolKey } {
  switch (sect) {
    case 'daughter':
      return { main: 'daughterSkill', alt: 'daughterHidden' };
    case 'earth':
      return { main: 'earthWhite', alt: 'earthBlack' };
    case 'wudidong':
      return { main: 'wudidongDamage', alt: 'wudidongHeal' };
    case 'putuo':
      return { main: 'putuo' };
  }
}

export function formationMultiplier(formation: Formation, sect: Sect): number {
  if (sect === 'daughter') {
    if (formation === 'heaven') return 1.25;
    if (formation === 'heavenBoost') return 1.28;
    return 1;
  }
  return formation === 'normal' ? 1 : 1.15;
}
