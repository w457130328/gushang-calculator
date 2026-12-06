import { describe, expect, it } from 'vitest';
import {
  DEFAULT_MONSTER_CONFIG,
  getMonsterLevel,
  getMonsterValue,
  monsterId,
} from '../data/monsterConfig';

describe('怪物抗性配置', () => {
  it('默认只保留 113/175 空表，不内置任何抗性数值', () => {
    const level175 = getMonsterLevel(DEFAULT_MONSTER_CONFIG, 175);
    const level113 = getMonsterLevel(DEFAULT_MONSTER_CONFIG, 113);

    expect(level175).toBeDefined();
    expect(level113).toBeDefined();
    expect(Object.keys(level175?.values ?? {})).toHaveLength(0);
    expect(Object.keys(level113?.values ?? {})).toHaveLength(0);
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 175, monsterId('小鬼', '马面'))).toBeUndefined();
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 113, monsterId('小鬼', '马面'))).toBeUndefined();
    expect(DEFAULT_MONSTER_CONFIG.monsters.length).toBeGreaterThan(0);
  });

  it('同名怪物在不同分组下 id 不冲突', () => {
    expect(monsterId('小鬼', '小怪')).not.toBe(monsterId('大鬼', '小怪'));
    expect(monsterId('小鬼', '小怪')).toBe('小鬼|小怪');
  });
});
