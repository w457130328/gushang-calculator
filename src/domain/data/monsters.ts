export interface MonsterEntry {
  group: string;
  name: string;
  resistance?: number;
  subResistance?: number;
  note?: string;
}

export const MONSTER_GROUPS = ['小鬼', '大鬼', '师门', '挖图', '普通妖', '变异妖', '铃铛'] as const;

export const MONSTERS: MonsterEntry[] = [
  { group: '小鬼', name: '马面', resistance: 9 },
  { group: '小鬼', name: '僵尸', resistance: 9 },
  { group: '小鬼', name: '牛头', resistance: 9 },
  { group: '小鬼', name: '骷髅怪', resistance: 9 },
  { group: '小鬼', name: '野鬼', resistance: 0 },
  { group: '小鬼', name: '小怪', resistance: 0 },
  { group: '小鬼', name: '变异马面', resistance: 3, note: '主怪/小怪 3' },

  { group: '大鬼', name: '鬼将', resistance: 5 },
  { group: '大鬼', name: '吸血鬼', resistance: 5 },
  { group: '大鬼', name: '幽灵', resistance: 5 },
  { group: '大鬼', name: '夜罗刹', resistance: 10 },
  { group: '大鬼', name: '炎魔神', resistance: 10 },
  { group: '大鬼', name: '小怪', resistance: 4 },
  { group: '大鬼', name: '怪物抗性', note: '按具体怪物选' },

  { group: '师门', name: '木桩', resistance: 15 },
  { group: '师门', name: '师门首席', resistance: 12, subResistance: 11, note: '主 12 / 副 11' },
  { group: '师门', name: '师门场景', resistance: 11 },

  { group: '挖图', name: '强盗', resistance: 0 },
  { group: '挖图', name: '贼王', resistance: 5, subResistance: 3, note: '主 5 / 副 3' },
  { group: '挖图', name: '挖图小怪', resistance: 0, subResistance: 0, note: '主 0 / 副 0' },

  { group: '普通妖', name: '主怪/小怪', resistance: 12 },
  { group: '普通妖', name: '变异小怪', resistance: 0 },
  { group: '普通妖', name: '爆炸', note: '抗性不明' },
  { group: '普通妖', name: '固抗怪', note: '抗性不明' },

  { group: '变异妖', name: '主副', resistance: 12 },
  { group: '变异妖', name: '控师', note: '抗性不明' },

  { group: '铃铛', name: '怯弱妖', resistance: 19 },
  { group: '铃铛', name: '迷幻妖', resistance: 19 },
  { group: '铃铛', name: '梦魇魔', resistance: 19 },
  { group: '铃铛', name: '巧智魔', resistance: 19 },
  { group: '铃铛', name: '小怪', resistance: 19 },
];

export function monstersByGroup(group: string): MonsterEntry[] {
  return MONSTERS.filter((monster) => monster.group === group);
}
