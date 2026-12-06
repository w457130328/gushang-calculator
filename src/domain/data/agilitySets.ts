export type AgilitySetKind = 'third' | 'quarter15' | 'quarter10' | 'fifth10' | 'sixth5';

export interface AgilitySetDefinition {
  name: string;
  kind: AgilitySetKind;
}

export const AGILITY_SETS: AgilitySetDefinition[] = [
  { name: '修罗傀儡妖', kind: 'third' },
  { name: '猫灵', kind: 'quarter15' },
  { name: '巴蛇', kind: 'quarter15' },
  { name: '机关鸟', kind: 'quarter15' },
  { name: '雾中仙', kind: 'quarter15' },
  { name: '画魂', kind: 'quarter15' },
  { name: '吸血鬼', kind: 'quarter10' },
  { name: '幽灵', kind: 'quarter10' },
  { name: '凤凰', kind: 'quarter10' },
  { name: '风伯', kind: 'fifth10' },
  { name: '雷鸟人', kind: 'fifth10' },
  { name: '兔子怪', kind: 'fifth10' },
  { name: '虾兵', kind: 'sixth5' },
  { name: '狼', kind: 'sixth5' },
  { name: '狐狸精', kind: 'sixth5' },
  { name: '大蝙蝠', kind: 'sixth5' },
  { name: '骷髅怪', kind: 'sixth5' },
  { name: '赌徒', kind: 'sixth5' },
];

export function agilitySetValue(level: number, kind: AgilitySetKind, pieces: 3 | 5): number {
  switch (kind) {
    case 'third':
      return pieces === 3 ? Math.floor(level / 3 + 5) : Math.floor(level / 3 + 15);
    case 'quarter15':
      return pieces === 3 ? Math.floor(level / 4 + 15) : Math.floor(level / 4 + 25);
    case 'quarter10':
      return pieces === 3 ? Math.floor(level / 4 + 10) : Math.floor(level / 4 + 15);
    case 'fifth10':
      return pieces === 3 ? Math.floor(level / 5 + 10) : Math.floor(level / 5 + 15);
    case 'sixth5':
      return pieces === 3 ? Math.floor(level / 6 + 5) : Math.floor(level / 6 + 10);
  }
}

export function agilitySetByName(name: string): AgilitySetDefinition | undefined {
  return AGILITY_SETS.find((set) => set.name === name);
}
