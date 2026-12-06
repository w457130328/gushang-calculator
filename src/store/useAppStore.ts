import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  cloneCharacter,
  createCharacter,
  DEFAULT_CHARACTER,
  DEFAULT_DETAIL_BASE,
  DEFAULT_DETAIL_TARGET,
  DEFAULT_EQUIPMENT_ROWS,
  DEFAULT_GEM_BASE,
  DEFAULT_GEM_UPGRADES,
  DEFAULT_SHOE_BASE_AGILITY,
  DEFAULT_TEAM,
} from '@/domain/defaults';
import {
  cloneMonsterConfig,
  DEFAULT_MONSTER_CONFIG,
  monsterId,
} from '@/domain/data/monsterConfig';
import { exportedStateSchema } from '@/domain/schema';
import type {
  CharacterInput,
  EquipmentCategory,
  EquipmentRow,
  GemUpgrade,
  MonsterDefinition,
  MonsterResistanceConfig,
  MonsterResistanceValue,
  SavedScheme,
} from '@/domain/types';

export type Theme = 'light' | 'dark';

interface AppState {
  character: CharacterInput;
  team: CharacterInput[];
  schemes: SavedScheme[];
  detailBase: CharacterInput;
  detailTarget: CharacterInput;
  gemBase: CharacterInput;
  gemUpgrades: GemUpgrade[];
  equipmentRows: Record<EquipmentCategory, EquipmentRow[]>;
  shoeBaseAgility: number;
  monsterConfig: MonsterResistanceConfig;
  theme: Theme;

  setCharacter: (next: CharacterInput) => void;
  updateCharacter: (patch: Partial<CharacterInput>) => void;
  resetCharacter: () => void;

  setTeamMember: (index: number, next: CharacterInput) => void;
  updateTeamMember: (index: number, patch: Partial<CharacterInput>) => void;
  copyTeamMember: (from: number, to: number) => void;
  applyToTeam: (patch: Partial<CharacterInput>) => void;
  resetTeam: () => void;

  saveScheme: (name: string) => void;
  loadScheme: (id: string) => void;
  deleteScheme: (id: string) => void;

  setDetailBase: (next: CharacterInput) => void;
  setDetailTarget: (next: CharacterInput) => void;
  resetDetail: () => void;

  setGemBase: (next: CharacterInput) => void;
  setGemUpgrades: (next: GemUpgrade[]) => void;
  addGemUpgrade: (upgrade: Omit<GemUpgrade, 'id'>) => void;
  updateGemUpgrade: (id: string, patch: Partial<GemUpgrade>) => void;
  removeGemUpgrade: (id: string) => void;
  resetGems: () => void;

  setEquipmentRows: (category: EquipmentCategory, rows: EquipmentRow[]) => void;
  updateEquipmentRow: (
    category: EquipmentCategory,
    id: string,
    patch: Partial<EquipmentRow>,
  ) => void;
  addEquipmentRow: (category: EquipmentCategory) => void;
  removeEquipmentRow: (category: EquipmentCategory, id: string) => void;
  setShoeBaseAgility: (value: number) => void;

  addMonsterLevel: (level: number, copyFromLevel?: number) => void;
  removeMonsterLevel: (level: number) => void;
  copyMonsterLevelValues: (fromLevel: number, toLevel: number) => void;
  clearMonsterLevel: (level: number) => void;
  addMonster: (definition: Omit<MonsterDefinition, 'id'>) => void;
  updateMonster: (id: string, patch: Partial<Omit<MonsterDefinition, 'id'>>) => void;
  removeMonster: (id: string) => void;
  setMonsterResistance: (level: number, id: string, patch: MonsterResistanceValue) => void;
  resetMonsterConfig: () => void;

  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;

  exportJSON: () => string;
  importJSON: (raw: string) => { ok: true } | { ok: false; error: string };
  resetAll: () => void;
}

const safeStorage: Storage = {
  get length() {
    try {
      return localStorage.length;
    } catch {
      return 0;
    }
  },
  clear() {
    try {
      localStorage.clear();
    } catch {
      /* ignore */
    }
  },
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  key(index) {
    try {
      return localStorage.key(index);
    } catch {
      return null;
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  },
};

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function newId(prefix: string): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function cloneTeam(team: CharacterInput[]): CharacterInput[] {
  const next = team.slice(0, 5).map(cloneCharacter);
  while (next.length < 5) {
    next.push(createCharacter());
  }
  return next;
}

function mergeCharacter(input: CharacterInput, patch: Partial<CharacterInput>): CharacterInput {
  return cloneCharacter({ ...input, ...patch });
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      character: cloneCharacter(DEFAULT_CHARACTER),
      team: cloneTeam(DEFAULT_TEAM),
      schemes: [],
      detailBase: cloneCharacter(DEFAULT_DETAIL_BASE),
      detailTarget: cloneCharacter(DEFAULT_DETAIL_TARGET),
      gemBase: cloneCharacter(DEFAULT_GEM_BASE),
      gemUpgrades: DEFAULT_GEM_UPGRADES.map((upgrade) => ({ ...upgrade })),
      equipmentRows: {
        weapon: DEFAULT_EQUIPMENT_ROWS.weapon.map((row) => ({ ...row })),
        shoe: DEFAULT_EQUIPMENT_ROWS.shoe.map((row) => ({ ...row })),
        ring: DEFAULT_EQUIPMENT_ROWS.ring.map((row) => ({ ...row })),
        earring: DEFAULT_EQUIPMENT_ROWS.earring.map((row) => ({ ...row })),
      },
      shoeBaseAgility: DEFAULT_SHOE_BASE_AGILITY,
      monsterConfig: cloneMonsterConfig(DEFAULT_MONSTER_CONFIG),
      theme: initialTheme(),

      setCharacter: (next) => set({ character: cloneCharacter(next) }),
      updateCharacter: (patch) =>
        set((state) => ({ character: mergeCharacter(state.character, patch) })),
      resetCharacter: () => set({ character: cloneCharacter(DEFAULT_CHARACTER) }),

      setTeamMember: (index, next) =>
        set((state) => {
          const team = cloneTeam(state.team);
          if (index >= 0 && index < team.length) team[index] = cloneCharacter(next);
          return { team };
        }),
      updateTeamMember: (index, patch) =>
        set((state) => {
          const team = cloneTeam(state.team);
          if (index >= 0 && index < team.length) {
            team[index] = mergeCharacter(team[index], patch);
          }
          return { team };
        }),
      copyTeamMember: (from, to) =>
        set((state) => {
          const team = cloneTeam(state.team);
          if (from >= 0 && from < team.length && to >= 0 && to < team.length && from !== to) {
            const name = team[to].name;
            team[to] = cloneCharacter({ ...team[from], name });
          }
          return { team };
        }),
      applyToTeam: (patch) =>
        set((state) => ({
          team: state.team.map((member) => mergeCharacter(member, patch)),
        })),
      resetTeam: () => set({ team: cloneTeam(DEFAULT_TEAM) }),

      saveScheme: (name) =>
        set((state) => {
          const now = Date.now();
          const scheme: SavedScheme = {
            id: newId('scheme'),
            name: name.trim() || `方案 ${state.schemes.length + 1}`,
            createdAt: now,
            updatedAt: now,
            character: cloneCharacter(state.character),
            team: cloneTeam(state.team),
          };
          return { schemes: [scheme, ...state.schemes].slice(0, 30) };
        }),
      loadScheme: (id) =>
        set((state) => {
          const scheme = state.schemes.find((item) => item.id === id);
          if (!scheme) return {};
          return {
            character: cloneCharacter(scheme.character),
            team: cloneTeam(scheme.team),
          };
        }),
      deleteScheme: (id) =>
        set((state) => ({ schemes: state.schemes.filter((scheme) => scheme.id !== id) })),

      setDetailBase: (next) => set({ detailBase: cloneCharacter(next) }),
      setDetailTarget: (next) => set({ detailTarget: cloneCharacter(next) }),
      resetDetail: () =>
        set({
          detailBase: cloneCharacter(DEFAULT_DETAIL_BASE),
          detailTarget: cloneCharacter(DEFAULT_DETAIL_TARGET),
        }),

      setGemBase: (next) => set({ gemBase: cloneCharacter(next) }),
      setGemUpgrades: (next) => set({ gemUpgrades: next.map((upgrade) => ({ ...upgrade })) }),
      addGemUpgrade: (upgrade) =>
        set((state) => ({
          gemUpgrades: [...state.gemUpgrades, { ...upgrade, id: newId('gem') }],
        })),
      updateGemUpgrade: (id, patch) =>
        set((state) => ({
          gemUpgrades: state.gemUpgrades.map((upgrade) =>
            upgrade.id === id ? { ...upgrade, ...patch } : upgrade,
          ),
        })),
      removeGemUpgrade: (id) =>
        set((state) => ({
          gemUpgrades: state.gemUpgrades.filter((upgrade) => upgrade.id !== id),
        })),
      resetGems: () =>
        set({
          gemBase: cloneCharacter(DEFAULT_GEM_BASE),
          gemUpgrades: DEFAULT_GEM_UPGRADES.map((upgrade) => ({ ...upgrade })),
        }),

      setEquipmentRows: (category, rows) =>
        set((state) => ({ equipmentRows: { ...state.equipmentRows, [category]: rows } })),
      updateEquipmentRow: (category, id, patch) =>
        set((state) => ({
          equipmentRows: {
            ...state.equipmentRows,
            [category]: state.equipmentRows[category].map((row) =>
              row.id === id ? { ...row, ...patch } : row,
            ),
          },
        })),
      addEquipmentRow: (category) =>
        set((state) => {
          const rows = state.equipmentRows[category];
          const next: EquipmentRow = {
            id: newId(category),
            name: `新${category === 'weapon' ? '武器' : category === 'shoe' ? '鞋子' : category === 'ring' ? '戒指' : '耳饰'}`,
            damage: 0,
            agility: 0,
            fixed: 0,
            price: 0,
          };
          return {
            equipmentRows: { ...state.equipmentRows, [category]: [...rows, next] },
          };
        }),
      removeEquipmentRow: (category, id) =>
        set((state) => ({
          equipmentRows: {
            ...state.equipmentRows,
            [category]: state.equipmentRows[category].filter((row) => row.id !== id),
          },
        })),
      setShoeBaseAgility: (value) => set({ shoeBaseAgility: value }),

      addMonsterLevel: (level, copyFromLevel) =>
        set((state) => {
          if (state.monsterConfig.levels.some((item) => item.level === level)) return {};
          const source =
            copyFromLevel !== undefined
              ? state.monsterConfig.levels.find((item) => item.level === copyFromLevel)
              : undefined;
          const values = source
            ? Object.fromEntries(
                Object.entries(source.values).map(([id, value]) => [id, { ...value }]),
              )
            : {};
          const levels = [...state.monsterConfig.levels, { level, values }].sort(
            (a, b) => a.level - b.level,
          );
          return { monsterConfig: { ...state.monsterConfig, levels } };
        }),
      removeMonsterLevel: (level) =>
        set((state) => ({
          monsterConfig: {
            ...state.monsterConfig,
            levels: state.monsterConfig.levels.filter((item) => item.level !== level),
          },
        })),
      copyMonsterLevelValues: (fromLevel, toLevel) =>
        set((state) => {
          const source = state.monsterConfig.levels.find((item) => item.level === fromLevel);
          if (!source) return {};
          return {
            monsterConfig: {
              ...state.monsterConfig,
              levels: state.monsterConfig.levels.map((item) =>
                item.level === toLevel
                  ? {
                      ...item,
                      values: Object.fromEntries(
                        Object.entries(source.values).map(([id, value]) => [id, { ...value }]),
                      ),
                    }
                  : item,
              ),
            },
          };
        }),
      clearMonsterLevel: (level) =>
        set((state) => ({
          monsterConfig: {
            ...state.monsterConfig,
            levels: state.monsterConfig.levels.map((item) =>
              item.level === level ? { ...item, values: {} } : item,
            ),
          },
        })),
      addMonster: (definition) =>
        set((state) => {
          const id = monsterId(definition.group, definition.name);
          if (state.monsterConfig.monsters.some((monster) => monster.id === id)) return {};
          return {
            monsterConfig: {
              ...state.monsterConfig,
              monsters: [...state.monsterConfig.monsters, { ...definition, id }],
            },
          };
        }),
      updateMonster: (id, patch) =>
        set((state) => {
          const current = state.monsterConfig.monsters.find((monster) => monster.id === id);
          if (!current) return {};
          const nextGroup = patch.group ?? current.group;
          const nextName = patch.name ?? current.name;
          const nextId = monsterId(nextGroup, nextName);
          if (
            nextId !== id &&
            state.monsterConfig.monsters.some((monster) => monster.id === nextId)
          ) {
            return {};
          }
          return {
            monsterConfig: {
              monsters: state.monsterConfig.monsters.map((monster) =>
                monster.id === id ? { ...monster, ...patch, id: nextId } : monster,
              ),
              levels: state.monsterConfig.levels.map((level) => {
                if (nextId === id) return level;
                const values = { ...level.values };
                if (values[id] !== undefined) {
                  values[nextId] = values[id];
                  delete values[id];
                }
                return { ...level, values };
              }),
            },
          };
        }),
      removeMonster: (id) =>
        set((state) => ({
          monsterConfig: {
            monsters: state.monsterConfig.monsters.filter((monster) => monster.id !== id),
            levels: state.monsterConfig.levels.map((level) => {
              const values = { ...level.values };
              delete values[id];
              return { ...level, values };
            }),
          },
        })),
      setMonsterResistance: (level, id, patch) =>
        set((state) => ({
          monsterConfig: {
            ...state.monsterConfig,
            levels: state.monsterConfig.levels.map((item) =>
              item.level === level
                ? {
                    ...item,
                    values: {
                      ...item.values,
                      [id]: { ...(item.values[id] ?? {}), ...patch },
                    },
                  }
                : item,
            ),
          },
        })),
      resetMonsterConfig: () =>
        set({ monsterConfig: cloneMonsterConfig(DEFAULT_MONSTER_CONFIG) }),

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      exportJSON: () => {
        const state = get();
        return JSON.stringify(
          {
            version: 1,
            character: state.character,
            team: state.team,
            schemes: state.schemes,
            detailBase: state.detailBase,
            detailTarget: state.detailTarget,
            monsterConfig: state.monsterConfig,
          },
          null,
          2,
        );
      },
      importJSON: (raw) => {
        let parsed: unknown;
        try {
          parsed = JSON.parse(raw);
        } catch {
          return { ok: false, error: '不是合法的 JSON 文件' };
        }
        const result = exportedStateSchema.safeParse(parsed);
        if (!result.success) {
          const issue = result.error.issues[0];
          const path = issue?.path.join('.') ?? '数据';
          return { ok: false, error: `${path}：${issue?.message ?? '格式不正确'}` };
        }
        const data = result.data;
        set({
          character: cloneCharacter(data.character as CharacterInput),
          team: data.team ? cloneTeam(data.team as CharacterInput[]) : get().team,
          schemes: (data.schemes as SavedScheme[] | undefined) ?? get().schemes,
          detailBase: data.detailBase
            ? cloneCharacter(data.detailBase as CharacterInput)
            : get().detailBase,
          detailTarget: data.detailTarget
            ? cloneCharacter(data.detailTarget as CharacterInput)
            : get().detailTarget,
          monsterConfig: data.monsterConfig
            ? cloneMonsterConfig(data.monsterConfig as MonsterResistanceConfig)
            : get().monsterConfig,
        });
        return { ok: true };
      },
      resetAll: () =>
        set({
          character: cloneCharacter(DEFAULT_CHARACTER),
          team: cloneTeam(DEFAULT_TEAM),
          schemes: [],
          detailBase: cloneCharacter(DEFAULT_DETAIL_BASE),
          detailTarget: cloneCharacter(DEFAULT_DETAIL_TARGET),
          gemBase: cloneCharacter(DEFAULT_GEM_BASE),
          gemUpgrades: DEFAULT_GEM_UPGRADES.map((upgrade) => ({ ...upgrade })),
          equipmentRows: {
            weapon: DEFAULT_EQUIPMENT_ROWS.weapon.map((row) => ({ ...row })),
            shoe: DEFAULT_EQUIPMENT_ROWS.shoe.map((row) => ({ ...row })),
            ring: DEFAULT_EQUIPMENT_ROWS.ring.map((row) => ({ ...row })),
            earring: DEFAULT_EQUIPMENT_ROWS.earring.map((row) => ({ ...row })),
          },
          shoeBaseAgility: DEFAULT_SHOE_BASE_AGILITY,
          monsterConfig: cloneMonsterConfig(DEFAULT_MONSTER_CONFIG),
        }),
    }),
    {
      name: 'gushang-calculator-v1',
      version: 3,
      storage: createJSONStorage(() => safeStorage),
      migrate: (persistedState, version) => {
        const previous = (persistedState ?? {}) as Record<string, unknown>;
        if (version < 2) {
          return {
            ...previous,
            character: cloneCharacter(DEFAULT_CHARACTER),
            team: cloneTeam(DEFAULT_TEAM),
            detailBase: cloneCharacter(DEFAULT_DETAIL_BASE),
            detailTarget: cloneCharacter(DEFAULT_DETAIL_TARGET),
            gemBase: cloneCharacter(DEFAULT_GEM_BASE),
            gemUpgrades: [],
            monsterConfig: cloneMonsterConfig(DEFAULT_MONSTER_CONFIG),
            shoeBaseAgility: DEFAULT_SHOE_BASE_AGILITY,
          };
        }
        if (version < 3) {
          // v2 里还留着旧的怪物种类，清空为纯空表
          return {
            ...previous,
            monsterConfig: cloneMonsterConfig(DEFAULT_MONSTER_CONFIG),
          };
        }
        return persistedState;
      },
      partialize: (state) => ({
        character: state.character,
        team: state.team,
        schemes: state.schemes,
        detailBase: state.detailBase,
        detailTarget: state.detailTarget,
        gemBase: state.gemBase,
        gemUpgrades: state.gemUpgrades,
        equipmentRows: state.equipmentRows,
        shoeBaseAgility: state.shoeBaseAgility,
        monsterConfig: state.monsterConfig,
        theme: state.theme,
      }),
    },
  ),
);
