import { agilitySetByName, agilitySetValue } from '../data/agilitySets';
import { SCHOOL_COEFFICIENTS } from '../data/coefficients';
import { runeComboBaseValues } from '../data/runeCombos';
import type { SchoolKey, Sect } from '../types';

export type HoleType = 'none' | 'two' | 'three' | 'four';

export const HOLE_LABELS: Record<HoleType, string> = {
  none: '无孔装',
  two: '两孔',
  three: '三孔',
  four: '四孔',
};

export interface WaistShoeOption {
  fixedIncrease: number;
  hole: HoleType;
  agilitySet: string;
  pieces: 3 | 5;
  directAgility: number;
}

export interface WaistShoeValue {
  fixedPart: number;
  agilityPart: number;
  runePart: number;
  total: number;
}

const floor = Math.floor;

export function holeBonus(level: number, sect: Sect, hole: HoleType): number {
  const [two, three, four] = runeComboBaseValues(level, sect);
  switch (hole) {
    case 'none':
      return 0;
    case 'two':
      return two;
    case 'three':
      return three;
    case 'four':
      return four;
  }
}

export function calcWaistShoe(
  level: number,
  sect: Sect,
  school: SchoolKey,
  option: WaistShoeOption,
): WaistShoeValue {
  const coeff = SCHOOL_COEFFICIENTS[school];
  const fixedPart = floor(option.fixedIncrease * coeff.fixed);
  const set = option.agilitySet === '无' ? undefined : agilitySetByName(option.agilitySet);
  const agility = option.directAgility + (set ? agilitySetValue(level, set.kind, option.pieces) : 0);
  const agilityPart = floor(agility * coeff.agility);
  const runePart = holeBonus(level, sect, option.hole);

  return {
    fixedPart,
    agilityPart,
    runePart,
    total: fixedPart + agilityPart + runePart,
  };
}

export function waistShoeDelta(current: WaistShoeValue, next: WaistShoeValue): number {
  return next.total - current.total;
}
