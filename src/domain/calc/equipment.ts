import {
  accessoryDamageCoefficient,
  SCHOOL_COEFFICIENTS,
} from '../data/coefficients';
import type { EquipmentCategory, EquipmentRow, SchoolKey } from '../types';

const floor = Math.floor;

export interface EquipmentValue {
  row: EquipmentRow;
  value: number;
  pricePerUnit: number | null;
}

export function equipmentValue(
  category: EquipmentCategory,
  row: EquipmentRow,
  school: SchoolKey,
  shoeBaseAgility: number,
): number {
  const coeff = SCHOOL_COEFFICIENTS[school];

  switch (category) {
    case 'weapon':
      return floor(coeff.damage * row.damage) + floor(coeff.agility * row.agility);
    case 'shoe':
      return (
        floor((shoeBaseAgility + row.agility) * coeff.agility) -
        floor(shoeBaseAgility * coeff.agility)
      );
    case 'ring':
    case 'earring':
      return (
        floor(accessoryDamageCoefficient(school) * row.damage) + floor(coeff.fixed * row.fixed)
      );
  }
}

export function equipmentValues(
  category: EquipmentCategory,
  rows: EquipmentRow[],
  school: SchoolKey,
  shoeBaseAgility: number,
): EquipmentValue[] {
  return rows.map((row) => {
    const value = equipmentValue(category, row, school, shoeBaseAgility);
    return {
      row,
      value,
      pricePerUnit: value > 0 ? row.price / value : null,
    };
  });
}

export function bestEquipmentId(values: EquipmentValue[]): string | null {
  let best: EquipmentValue | null = null;
  for (const value of values) {
    if (value.pricePerUnit === null) continue;
    if (!best || value.pricePerUnit < (best.pricePerUnit ?? Number.POSITIVE_INFINITY)) {
      best = value;
    }
  }
  return best?.row.id ?? null;
}
