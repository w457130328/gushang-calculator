import type {
  MonsterDefinition,
  MonsterResistanceConfig,
  MonsterResistanceLevel,
  MonsterResistanceValue,
} from '../types';
import { MONSTERS } from './monsters';

export function monsterId(group: string, name: string): string {
  return `${group}|${name}`;
}

export const DEFAULT_MONSTERS: MonsterDefinition[] = MONSTERS.map((monster) => ({
  id: monsterId(monster.group, monster.name),
  group: monster.group,
  name: monster.name,
  note: monster.note,
}));

const values175: Record<string, MonsterResistanceValue> = Object.fromEntries(
  MONSTERS.map((monster) => [
    monsterId(monster.group, monster.name),
    { resistance: monster.resistance, subResistance: monster.subResistance },
  ]),
);

export const DEFAULT_MONSTER_CONFIG: MonsterResistanceConfig = {
  monsters: DEFAULT_MONSTERS,
  levels: [
    // 用户目前在 113 级，先留一张空表，方便在配置页直接录入
    { level: 113, values: {} },
    // Excel 里现成的 175 级参考表
    { level: 175, values: values175 },
  ],
};

export function cloneMonsterConfig(config: MonsterResistanceConfig): MonsterResistanceConfig {
  return {
    monsters: config.monsters.map((monster) => ({ ...monster })),
    levels: config.levels.map((level) => ({
      level: level.level,
      values: Object.fromEntries(
        Object.entries(level.values).map(([id, value]) => [id, { ...value }]),
      ),
    })),
  };
}

export function getMonsterLevel(
  config: MonsterResistanceConfig,
  level: number,
): MonsterResistanceLevel | undefined {
  return config.levels.find((item) => item.level === level);
}

export function getMonsterValue(
  config: MonsterResistanceConfig,
  level: number,
  id: string,
): MonsterResistanceValue | undefined {
  return getMonsterLevel(config, level)?.values[id];
}

export function createEmptyMonsterValues(): Record<string, MonsterResistanceValue> {
  return {};
}
