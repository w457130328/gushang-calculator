export interface MonsterEntry {
  group: string;
  name: string;
  resistance?: number;
  subResistance?: number;
  note?: string;
}

export const MONSTER_GROUPS = ['小鬼', '大鬼', '师门', '挖图', '普通妖', '变异妖', '铃铛'] as const;

/**
 * 只保留怪物种类（分组 + 名称 + 备注）。
 * 抗性数值不再内置：按等级在“抗性配置”页维护。
 */
export const MONSTERS: MonsterEntry[] = [
  { group: '小鬼', name: '马面' },
  { group: '小鬼', name: '僵尸' },
  { group: '小鬼', name: '牛头' },
  { group: '小鬼', name: '骷髅怪' },
  { group: '小鬼', name: '野鬼' },
  { group: '小鬼', name: '小怪' },
  { group: '小鬼', name: '变异马面', note: '主怪/小怪' },

  { group: '大鬼', name: '鬼将' },
  { group: '大鬼', name: '吸血鬼' },
  { group: '大鬼', name: '幽灵' },
  { group: '大鬼', name: '夜罗刹' },
  { group: '大鬼', name: '炎魔神' },
  { group: '大鬼', name: '小怪' },
  { group: '大鬼', name: '怪物抗性', note: '按具体怪物选' },

  { group: '师门', name: '木桩' },
  { group: '师门', name: '师门首席', note: '主/副抗性不同' },
  { group: '师门', name: '师门场景' },

  { group: '挖图', name: '强盗' },
  { group: '挖图', name: '贼王', note: '主/副抗性不同' },
  { group: '挖图', name: '挖图小怪', note: '主/副抗性不同' },

  { group: '普通妖', name: '主怪/小怪' },
  { group: '普通妖', name: '变异小怪' },
  { group: '普通妖', name: '爆炸', note: '抗性不明' },
  { group: '普通妖', name: '固抗怪', note: '抗性不明' },

  { group: '变异妖', name: '主副' },
  { group: '变异妖', name: '控师', note: '抗性不明' },

  { group: '铃铛', name: '怯弱妖' },
  { group: '铃铛', name: '迷幻妖' },
  { group: '铃铛', name: '梦魇魔' },
  { group: '铃铛', name: '巧智魔' },
  { group: '铃铛', name: '小怪' },
];

export function monstersByGroup(group: string): MonsterEntry[] {
  return MONSTERS.filter((monster) => monster.group === group);
}
