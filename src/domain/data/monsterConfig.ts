import type {
  MonsterResistanceConfig,
  MonsterResistanceLevel,
  MonsterResistanceValue,
} from '../types';

export function monsterId(group: string, name: string): string {
  return `${group}|${name}`;
}

const EMPTY_VALUES: Record<string, MonsterResistanceValue> = {};

export const DEFAULT_MONSTER_CONFIG: MonsterResistanceConfig = {
  // 不内置任何怪物种类；在“抗性配置”页自行添加
  monsters: [],
  levels: [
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
