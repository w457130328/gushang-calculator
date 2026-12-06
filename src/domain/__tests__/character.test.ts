import { describe, expect, it } from 'vitest';
import { calcCharacter, calcCharacterWithTargets, calcResistanceTable, calcTeam } from '../calc/character';
import {
  createCharacter,
  DEFAULT_CHARACTER,
  DEFAULT_TEAM,
  EXCEL_LEADER_SAMPLE,
  EXCEL_SAMPLE_TEAM,
} from '../defaults';
import type { SchoolKey } from '../types';

const SAMPLE = createCharacter({
  name: 'Excel 固伤计算样例',
  sect: 'earth',
  level: 113,
  skill: 125,
  agility: 200,
  weaponDamage: 528,
  otherDamage: 30,
  fixedDamage: 144,
  runeCombo: 'double3',
  hiddenWeapon: 120,
  hiddenWeaponHit: 100,
  formation: 'heaven',
  fixedRunes: 1,
  magicTraining: 13,
  shenmu: 0,
  guildTreasure: 0,
  monsterResistance: 9,
});

const sampleExpected: Record<SchoolKey, { max: number; main: number; sub: number; total: number }> =
  {
    daughterSkill: { max: 6, main: 882, sub: 603, total: 3897 },
    daughterHidden: { max: 6, main: 855, sub: 576, total: 3735 },
    earthWhite: { max: 6, main: 894, sub: 615, total: 3969 },
    earthBlack: { max: 6, main: 975, sub: 696, total: 4455 },
    wudidongDamage: { max: 4, main: 1091, sub: 812, total: 3527 },
    wudidongHeal: { max: 4, main: 678, sub: 399, total: 1875 },
    putuo: { max: 4, main: 1090, sub: 811, total: 3523 },
  };

const leaderExpected: Record<SchoolKey, { max: number; main: number; sub: number; total: number }> =
  {
    daughterSkill: { max: 7, main: 2037, sub: 1744, total: 12501 },
    daughterHidden: { max: 7, main: 1455, sub: 1162, total: 8427 },
    earthWhite: { max: 7, main: 2453, sub: 2160, total: 15413 },
    earthBlack: { max: 7, main: 2585, sub: 2292, total: 16337 },
    wudidongDamage: { max: 5, main: 2807, sub: 2514, total: 12863 },
    wudidongHeal: { max: 5, main: 1822, sub: 1529, total: 7938 },
    putuo: { max: 5, main: 2794, sub: 2501, total: 12798 },
  };

describe('calcCharacter - Excel 固伤计算样例', () => {
  const result = calcCharacter(SAMPLE);

  for (const [key, expected] of Object.entries(sampleExpected) as [
    SchoolKey,
    (typeof sampleExpected)[SchoolKey],
  ][]) {
    it(`${key} 与 Excel 一致`, () => {
      const school = result.schools[key];
      expect(school.maxTargets).toBe(expected.max);
      expect(school.main).toBe(expected.main);
      expect(school.sub).toBe(expected.sub);
      expect(school.total).toBe(expected.total);
      expect(school.error).toBeUndefined();
    });
  }
});

describe('calcCharacter - Excel 队长样例', () => {
  const result = calcCharacter(EXCEL_LEADER_SAMPLE);

  for (const [key, expected] of Object.entries(leaderExpected) as [
    SchoolKey,
    (typeof leaderExpected)[SchoolKey],
  ][]) {
    it(`${key} 与 Excel 一致`, () => {
      const school = result.schools[key];
      expect(school.maxTargets).toBe(expected.max);
      expect(school.main).toBe(expected.main);
      expect(school.sub).toBe(expected.sub);
      expect(school.total).toBe(expected.total);
    });
  }
});

describe('calcCharacterWithTargets - 从马面开始', () => {
  const result = calcCharacterWithTargets(EXCEL_LEADER_SAMPLE, 1, 2);
  const expected: Record<SchoolKey, { main: number; sub: number | null; total: number }> = {
    daughterSkill: { main: 3023, sub: null, total: 3023 },
    daughterHidden: { main: 1897, sub: 1604, total: 3501 },
    earthWhite: { main: 3673, sub: null, total: 3673 },
    earthBlack: { main: 3668, sub: 2292, total: 5960 },
    wudidongDamage: { main: 4404, sub: null, total: 4404 },
    wudidongHeal: { main: 2542, sub: 2249, total: 4791 },
    putuo: { main: 4380, sub: null, total: 4380 },
  };

  for (const [key, value] of Object.entries(expected) as [
    SchoolKey,
    (typeof expected)[SchoolKey],
  ][]) {
    it(`${key} 与 Excel 马面表一致`, () => {
      const school = result.schools[key];
      expect(school.main).toBe(value.main);
      expect(school.sub).toBe(value.sub);
      expect(school.total).toBe(value.total);
    });
  }
});

describe('calcTeam - 五开默认配置', () => {
  const team = calcTeam(EXCEL_SAMPLE_TEAM);

  it('5 个角色的主/备总输出与 Excel 一致', () => {
    expect(team.members.map((member) => member.result.schools[member.result.mainSchool].total)).toEqual([
      12863, 15126, 15126, 15413, 15413,
    ]);
    expect(
      team.members.map((member) => {
        const alt = member.result.altSchool;
        return alt ? member.result.schools[alt].total : 0;
      }),
    ).toEqual([7938, 11059, 11059, 16337, 16337]);
    expect(team.mainTotal).toBe(73941);
    expect(team.altTotal).toBe(62730);
  });
});

describe('calcResistanceTable - 抗性 9、实际秒数 6', () => {
  const rows = calcResistanceTable(SAMPLE, 6);
  const row = rows.find((item) => item.resistance === 9);

  it('高抗性行与 Excel 抗性计算一致', () => {
    expect(row).toBeDefined();
    expect(row?.schools.daughterSkill.main).toBe(882);
    expect(row?.schools.daughterSkill.sub).toBe(603);
    expect(row?.schools.daughterHidden.main).toBe(855);
    expect(row?.schools.daughterHidden.sub).toBe(576);
    expect(row?.schools.earthWhite.main).toBe(894);
    expect(row?.schools.earthWhite.sub).toBe(615);
    expect(row?.schools.earthBlack.main).toBe(975);
    expect(row?.schools.earthBlack.sub).toBe(696);
    expect(row?.schools.wudidongDamage.error).toBe('错误');
    expect(row?.schools.wudidongHeal.error).toBe('错误');
    expect(row?.schools.putuo.error).toBe('错误');
  });
});

describe('默认空白模板', () => {
  it('单角色默认是 113 级空白，不内置 175 数据', () => {
    expect(DEFAULT_CHARACTER.level).toBe(113);
    expect(DEFAULT_CHARACTER.skill).toBe(0);
    expect(DEFAULT_CHARACTER.agility).toBe(0);
    expect(DEFAULT_CHARACTER.weaponDamage).toBe(0);
    expect(DEFAULT_CHARACTER.otherDamage).toBe(0);
    expect(DEFAULT_CHARACTER.fixedDamage).toBe(0);
    expect(DEFAULT_CHARACTER.magicTraining).toBe(0);
    expect(DEFAULT_CHARACTER.guildTreasure).toBe(0);
  });

  it('五开默认 5 个槽位都是空白', () => {
    expect(DEFAULT_TEAM).toHaveLength(5);
    for (const member of DEFAULT_TEAM) {
      expect(member.level).toBe(113);
      expect(member.skill).toBe(0);
      expect(member.agility).toBe(0);
      expect(member.weaponDamage).toBe(0);
      expect(member.otherDamage).toBe(0);
      expect(member.fixedDamage).toBe(0);
      expect(member.guildTreasure).toBe(0);
    }
  });

  it('空白五开不计入团队合计', () => {
    const team = calcTeam(DEFAULT_TEAM);
    expect(team.members.every((member) => !member.configured)).toBe(true);
    expect(team.mainTotal).toBe(0);
    expect(team.altTotal).toBe(0);
  });
});
