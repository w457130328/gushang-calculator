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

const EMPTY_VALUES: Record<string, MonsterResistanceValue> = {};

export const DEFAULT_MONSTER_CONFIG: MonsterResistanceConfig = {
  monsters: DEFAULT_MONSTERS,
  levels: [
    // 默认只保留空表，抗性数值由用户在“抗性配置”页按等级录入
    { level: 113, values: { ...EMPTY_VALUES } },
    { level: 175, values: { ...EMPTY_VALUES } },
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
