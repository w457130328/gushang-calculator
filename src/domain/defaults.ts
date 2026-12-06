import type {
  CharacterInput,
  EquipmentCategory,
  EquipmentRow,
  FixedDamageParts,
  GemUpgrade,
  OtherDamageParts,
} from './types';

export const DEFAULT_OTHER_DAMAGE_PARTS: OtherDamageParts = {
  helmet: 0,
  ringMain: 0,
  ringExtra: 0,
  earringExtra: 0,
  damageRunes: 0,
  qianDan: 0,
};

export const DEFAULT_FIXED_DAMAGE_PARTS: FixedDamageParts = {
  fixedRing: 0,
  fixedEarring: 0,
  bellStone: 0,
  fixedBelt: 0,
  fixedShoes: 0,
};

const BASE_CHARACTER: CharacterInput = {
  sect: 'wudidong',
  level: 113,
  skill: 0,
  agility: 0,
  weaponDamage: 0,
  otherDamage: 0,
  fixedDamage: 0,
  runeCombo: 'none',
  hiddenWeapon: 0,
  hiddenWeaponHit: 0,
  formation: 'heaven',
  fixedRunes: 0,
  magicTraining: 0,
  shenmu: 0,
  guildTreasure: 0,
  monsterResistance: 0,
  otherDamageParts: { ...DEFAULT_OTHER_DAMAGE_PARTS },
  fixedDamageParts: { ...DEFAULT_FIXED_DAMAGE_PARTS },
};

export function cloneCharacter(input: CharacterInput): CharacterInput {
  return {
    ...input,
    otherDamageParts: input.otherDamageParts
      ? { ...input.otherDamageParts }
      : { ...DEFAULT_OTHER_DAMAGE_PARTS },
    fixedDamageParts: input.fixedDamageParts
      ? { ...input.fixedDamageParts }
      : { ...DEFAULT_FIXED_DAMAGE_PARTS },
  };
}

export function createCharacter(overrides: Partial<CharacterInput> = {}): CharacterInput {
  return cloneCharacter({ ...BASE_CHARACTER, ...overrides });
}

export const DEFAULT_CHARACTER = createCharacter();

export const EXCEL_SAMPLE_CHARACTER = createCharacter({
  name: 'Excel 固伤计算样例',
  sect: 'earth',
  level: 113,
  skill: 125,
  agility: 200,
  weaponDamage: 528,
  otherDamage: 30,
  fixedDamage: 144,
  runeCombo: 'double3',
  hiddenWeapon: 120,
  hiddenWeaponHit: 100,
  formation: 'heaven',
  fixedRunes: 1,
  magicTraining: 13,
  shenmu: 0,
  guildTreasure: 0,
  monsterResistance: 9,
});

const SAMPLE_175_BASE: Partial<CharacterInput> = {
  level: 175,
  skill: 150,
  agility: 2000,
  weaponDamage: 500,
  otherDamage: 80,
  fixedDamage: 80,
  runeCombo: 'double4',
  hiddenWeaponHit: 0,
  formation: 'heaven',
  fixedRunes: 0,
  magicTraining: 25,
  shenmu: 0,
  guildTreasure: 0.01,
  monsterResistance: 0,
};

export const EXCEL_LEADER_SAMPLE = createCharacter({
  ...SAMPLE_175_BASE,
  name: '队长样例',
  sect: 'wudidong',
  hiddenWeapon: 0,
});

export const EXCEL_SAMPLE_TEAM: CharacterInput[] = [
  createCharacter({ ...SAMPLE_175_BASE, name: '队长', sect: 'wudidong', hiddenWeapon: 0 }),
  createCharacter({ ...SAMPLE_175_BASE, name: '队员1', sect: 'daughter', hiddenWeapon: 160 }),
  createCharacter({ ...SAMPLE_175_BASE, name: '队员2', sect: 'daughter', hiddenWeapon: 160 }),
  createCharacter({ ...SAMPLE_175_BASE, name: '队员3', sect: 'earth', hiddenWeapon: 0 }),
  createCharacter({ ...SAMPLE_175_BASE, name: '队员4', sect: 'earth', hiddenWeapon: 0 }),
];

export const DEFAULT_TEAM: CharacterInput[] = Array.from({ length: 5 }, () =>
  createCharacter(),
);

export const DEFAULT_DETAIL_BASE = createCharacter({ name: '提升前' });
export const DEFAULT_DETAIL_TARGET = createCharacter({ name: '提升后' });

export const DEFAULT_GEM_BASE = createCharacter({ name: '宝石提升' });
export const DEFAULT_GEM_UPGRADES: GemUpgrade[] = [];

const equipmentRow = (
  id: string,
  name: string,
  damage: number,
  agility: number,
  fixed: number,
  price: number,
): EquipmentRow => ({ id, name, damage, agility, fixed, price });

export const DEFAULT_EQUIPMENT_ROWS: Record<EquipmentCategory, EquipmentRow[]> = {
  weapon: [
    equipmentRow('weapon-1', '武器1', 450, 10, 0, 10),
    equipmentRow('weapon-2', '武器2', 470, 20, 0, 15),
    equipmentRow('weapon-3', '武器3', 490, 30, 0, 20),
  ],
  shoe: [
    equipmentRow('shoe-1', '鞋子1', 0, 48, 0, 10),
    equipmentRow('shoe-2', '鞋子2', 0, 49, 0, 10),
    equipmentRow('shoe-3', '鞋子3', 0, 50, 0, 10),
  ],
  ring: [
    equipmentRow('ring-1', '戒指1', 20, 0, 3, 10),
    equipmentRow('ring-2', '戒指2', 30, 0, 4, 10),
    equipmentRow('ring-3', '戒指3', 40, 0, 6, 10),
  ],
  earring: [
    equipmentRow('earring-1', '耳饰1', 0, 0, 15, 10),
    equipmentRow('earring-2', '耳饰2', 0, 0, 20, 10),
    equipmentRow('earring-3', '耳饰3', 0, 0, 25, 10),
  ],
};

export const DEFAULT_MAIN_TARGETS = 1;
export const DEFAULT_ALT_TARGETS = 2;
export const DEFAULT_SHOE_BASE_AGILITY = 0;
