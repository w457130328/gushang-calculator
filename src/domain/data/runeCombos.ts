import type { RuneComboKey, Sect } from '../types';

export interface RuneComboOption {
  key: RuneComboKey;
  label: string;
}

export const RUNE_COMBOS: RuneComboOption[] = [
  { key: 'none', label: '无' },
  { key: 'double2', label: '双2' },
  { key: 'double3', label: '双3' },
  { key: 'double4', label: '双4' },
  { key: 'single2single3', label: '单2单3' },
  { key: 'single2single4', label: '单2单4' },
  { key: 'single3single4', label: '单3单4' },
  { key: 'single2', label: '单2' },
  { key: 'single3', label: '单3' },
  { key: 'single4', label: '单4' },
];

export const RUNE_COMBO_LABELS: Record<RuneComboKey, string> = Object.fromEntries(
  RUNE_COMBOS.map((item) => [item.key, item.label]),
) as Record<RuneComboKey, string>;

export function runeComboBaseValues(level: number, sect: Sect): [number, number, number] {
  switch (sect) {
    case 'daughter':
      return [Math.floor(level * 0.2), Math.floor(level * 0.3), Math.floor(level * 0.4)];
    case 'earth':
      return [Math.floor(level * 0.12), Math.floor(level * 0.16), Math.floor(level * 0.25)];
    case 'putuo':
      return [Math.floor(level * 0.25), Math.floor(level * 0.33), Math.floor(level * 0.5)];
    case 'wudidong':
      return [Math.floor(level * 0.25), Math.floor(level / 3), Math.floor(level * 0.5)];
  }
}

export function runeComboBonus(level: number, combo: RuneComboKey, sect: Sect): number {
  const [two, three, four] = runeComboBaseValues(level, sect);
  switch (combo) {
    case 'none':
      return 0;
    case 'double2':
      return two * 2;
    case 'double3':
      return three * 2;
    case 'double4':
      return four * 2;
    case 'single2single3':
      return two + three;
    case 'single2single4':
      return two + four;
    case 'single3single4':
      return three + four;
    case 'single2':
      return two;
    case 'single3':
      return three;
    case 'single4':
      return four;
  }
}
