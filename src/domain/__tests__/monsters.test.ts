import { describe, expect, it } from 'vitest';
import {
  DEFAULT_MONSTER_CONFIG,
  getMonsterLevel,
  getMonsterValue,
  monsterId,
} from '../data/monsterConfig';

describe('怪物抗性配置', () => {
  it('内置 175 级参考表，113 级留空', () => {
    const level175 = getMonsterLevel(DEFAULT_MONSTER_CONFIG, 175);
    const level113 = getMonsterLevel(DEFAULT_MONSTER_CONFIG, 113);

    expect(level175).toBeDefined();
    expect(level113).toBeDefined();
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 175, monsterId('小鬼', '马面'))?.resistance).toBe(9);
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 175, monsterId('大鬼', '鬼将'))?.resistance).toBe(5);
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 175, monsterId('铃铛', '小怪'))?.resistance).toBe(19);
    expect(getMonsterValue(DEFAULT_MONSTER_CONFIG, 113, monsterId('小鬼', '马面'))).toBeUndefined();
    expect(Object.keys(level113?.values ?? {})).toHaveLength(0);
  });

  it('同名怪物在不同分组下 id 不冲突', () => {
    expect(monsterId('小鬼', '小怪')).not.toBe(monsterId('大鬼', '小怪'));
    expect(monsterId('小鬼', '小怪')).toBe('小鬼|小怪');
  });
});
