export type Sect = 'daughter' | 'earth' | 'putuo' | 'wudidong';

export type SchoolKey =
  | 'daughterSkill'
  | 'daughterHidden'
  | 'earthWhite'
  | 'earthBlack'
  | 'wudidongDamage'
  | 'wudidongHeal'
  | 'putuo';

export type Formation = 'heaven' | 'heavenBoost' | 'normal';

export type RuneComboKey =
  | 'none'
  | 'double2'
  | 'double3'
  | 'double4'
  | 'single2single3'
  | 'single2single4'
  | 'single3single4'
  | 'single2'
  | 'single3'
  | 'single4';

export type SchoolMode = 'main' | 'alt';

export type UpgradeStat =
  | 'agility'
  | 'weaponDamage'
  | 'otherDamage'
  | 'fixedDamage'
  | 'fixedRunes'
  | 'magicTraining'
  | 'shenmu'
  | 'guildTreasure';

export interface OtherDamageParts {
  helmet: number;
  ringMain: number;
  ringExtra: number;
  earringExtra: number;
  damageRunes: number;
  qianDan: number;
}

export interface FixedDamageParts {
  fixedRing: number;
  fixedEarring: number;
  bellStone: number;
  fixedBelt: number;
  fixedShoes: number;
}

export interface CharacterInput {
  name?: string;
  sect: Sect;
  level: number;
  skill: number;
  agility: number;
  weaponDamage: number;
  otherDamage: number;
  fixedDamage: number;
  runeCombo: RuneComboKey;
  hiddenWeapon: number;
  hiddenWeaponHit: number;
  formation: Formation;
  fixedRunes: number;
  magicTraining: number;
  shenmu: number;
  guildTreasure: number;
  monsterResistance: number;
  otherDamageParts?: OtherDamageParts;
  fixedDamageParts?: FixedDamageParts;
}

export interface SchoolResult {
  key: SchoolKey;
  label: string;
  sect: Sect;
  mode: SchoolMode;
  maxTargets: number;
  targets: number;
  main: number | null;
  sub: number | null;
  total: number | null;
  error?: string;
}

export interface CharacterResult {
  input: CharacterInput;
  schools: Record<SchoolKey, SchoolResult>;
  schoolList: SchoolResult[];
  mainSchool: SchoolKey;
  altSchool?: SchoolKey;
}

export interface TeamMemberResult {
  input: CharacterInput;
  result: CharacterResult;
  configured: boolean;
}

export interface TeamResult {
  members: TeamMemberResult[];
  mainTotal: number;
  altTotal: number;
}

export interface ResistanceRow {
  resistance: number;
  schools: Record<SchoolKey, SchoolResult>;
}

export interface EquipmentRow {
  id: string;
  name: string;
  damage: number;
  agility: number;
  fixed: number;
  price: number;
}

export type EquipmentCategory = 'weapon' | 'shoe' | 'ring' | 'earring';

export interface GemUpgrade {
  id: string;
  label: string;
  stat: UpgradeStat;
  amount: number;
}

export interface SavedScheme {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  character: CharacterInput;
  team: CharacterInput[];
}

export interface MonsterDefinition {
  id: string;
  group: string;
  name: string;
  note?: string;
}

export interface MonsterResistanceValue {
  resistance?: number;
  subResistance?: number;
}

export interface MonsterResistanceLevel {
  level: number;
  values: Record<string, MonsterResistanceValue>;
}

export interface MonsterResistanceConfig {
  monsters: MonsterDefinition[];
  levels: MonsterResistanceLevel[];
}
