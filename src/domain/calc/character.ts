import { runeComboBonus } from '../data/runeCombos';
import {
  formationMultiplier,
  getSchool,
  SCHOOL_KEYS,
  schoolsForSect,
  type SchoolDefinition,
} from '../data/sects';
import type {
  CharacterInput,
  CharacterResult,
  ResistanceRow,
  SchoolKey,
  SchoolResult,
  TeamResult,
  Sect,
} from '../types';

const floor = Math.floor;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundDown2(value: number): number {
  return floor(value * 100) / 100;
}

function scalingFor(sect: Sect, targets: number, maxTargets: number): number {
  switch (sect) {
    case 'daughter':
      return clamp(1.1 - targets * 0.1, 0.6, 1);
    case 'earth':
      return Math.max(1, 1 + (maxTargets - targets) * 0.1);
    case 'putuo':
      return clamp(1.1 - targets * 0.1, 0.55, 1);
    case 'wudidong':
      return clamp(1.1 - targets * 0.1, 0.6, 1);
  }
}

function baseForSchool(input: CharacterInput, school: SchoolDefinition): number {
  const { skill, agility, weaponDamage, otherDamage, fixedDamage, hiddenWeapon, hiddenWeaponHit } =
    input;
  const combo = runeComboBonus(input.level, input.runeCombo, school.sect);
  const weaponAndOther = weaponDamage + otherDamage;
  const hidden = floor((hiddenWeapon * hiddenWeapon) / 150) + hiddenWeapon;

  switch (school.key) {
    case 'daughterSkill':
      return (
        floor((skill * skill) / 400) +
        floor(skill / 2) +
        floor(agility * 0.5) +
        floor(weaponAndOther * 0.18) +
        floor(fixedDamage * 0.83) +
        hidden
      );
    case 'daughterHidden':
      return (
        floor(skill / 2) +
        floor(agility * 0.3) +
        hiddenWeaponHit +
        50 +
        floor(fixedDamage * 0.8) +
        hidden
      );
    case 'earthWhite':
      return (
        floor(skill * 1.5) +
        30 +
        floor(agility * 0.35) +
        floor(weaponAndOther * 0.15) +
        floor(fixedDamage * 0.5) +
        combo
      );
    case 'earthBlack':
      return (
        floor((floor(skill * 1.5) + 30) * 1.3) +
        floor(agility * 0.35) +
        floor(weaponAndOther * 0.15) +
        floor(fixedDamage * 0.5) +
        combo
      );
    case 'putuo':
      return (
        skill * 3 +
        50 +
        floor(agility * 0.7) +
        floor(weaponDamage * 0.24) +
        fixedDamage +
        combo
      );
    case 'wudidongDamage':
      return (
        floor(skill * 1.5 + 20) * 2 +
        floor(agility * 0.7) +
        floor(weaponAndOther * 0.125) * 2 +
        fixedDamage +
        combo
      );
    case 'wudidongHeal':
      return (
        floor(skill * 1.5 + 20) +
        floor(agility * 0.7) +
        floor(weaponAndOther / 8) +
        fixedDamage +
        combo
      );
  }
}

interface PipelineContext {
  base: number;
  scaling: number;
  formation: number;
  fixedRuneAdd: number;
  magicMultiplier: number;
  magicFlat: number;
  shenmu: number;
  mainExtra: number;
  comboBonus: number;
  guildMultiplier: number;
}

function daughterDamage(ctx: PipelineContext, isMain: boolean): number {
  const scaled = roundDown2(ctx.scaling * ctx.formation);
  const inside = floor(ctx.base * scaled + ctx.fixedRuneAdd);
  const value =
    inside * ctx.magicMultiplier +
    ctx.magicFlat +
    ctx.shenmu +
    (isMain ? ctx.mainExtra : 0) +
    ctx.comboBonus;
  return floor(floor(value) * ctx.guildMultiplier);
}

function standardDamage(ctx: PipelineContext, isMain: boolean, useScaling: boolean): number {
  const scaling = useScaling ? ctx.scaling : 1;
  const a = floor(ctx.base * scaling);
  const b = floor(a * ctx.formation);
  const value =
    (b + ctx.fixedRuneAdd) * ctx.magicMultiplier +
    ctx.magicFlat +
    ctx.shenmu +
    (isMain ? ctx.mainExtra : 0);
  return floor(floor(value) * ctx.guildMultiplier);
}

function healDamage(ctx: PipelineContext, isMain: boolean): number {
  const a = floor(ctx.base * ctx.scaling);
  const b = floor(a * ctx.formation);
  const magic = floor((b + ctx.fixedRuneAdd) * ctx.magicMultiplier + ctx.magicFlat);
  const value = magic * 0.7 + ctx.shenmu + (isMain ? ctx.mainExtra : 0);
  return floor(value * ctx.guildMultiplier);
}

export function calcSchool(
  input: CharacterInput,
  schoolKey: SchoolKey,
  targetsInput: number,
): SchoolResult {
  const school = getSchool(schoolKey);
  const maxTargets = school.maxTargets(input.skill);
  const targets = Math.max(1, Math.floor(targetsInput));

  if (targets > maxTargets) {
    return {
      key: school.key,
      label: school.label,
      sect: school.sect,
      mode: school.mode,
      maxTargets,
      targets,
      main: null,
      sub: null,
      total: null,
      error: '错误',
    };
  }

  const scaling = scalingFor(school.sect, targets, maxTargets);
  const comboBonus = runeComboBonus(input.level, input.runeCombo, school.sect);
  const ctx: PipelineContext = {
    base: baseForSchool(input, school),
    scaling,
    formation: formationMultiplier(input.formation, school.sect),
    fixedRuneAdd: input.fixedRunes * 2,
    magicMultiplier: (input.magicTraining - input.monsterResistance) * 0.02 + 1,
    magicFlat: (input.magicTraining - input.monsterResistance) * 5,
    shenmu: input.shenmu,
    mainExtra: floor((input.weaponDamage + input.otherDamage) / 2),
    comboBonus,
    guildMultiplier: 1 + input.guildTreasure,
  };

  let main: number;
  let sub: number | null;

  switch (school.key) {
    case 'daughterSkill':
    case 'daughterHidden':
      main = daughterDamage(ctx, true);
      sub = targets > 1 ? daughterDamage(ctx, false) : null;
      break;
    case 'earthWhite':
    case 'earthBlack':
      main = standardDamage(ctx, true, true);
      sub = targets > 1 ? standardDamage(ctx, false, false) : null;
      break;
    case 'putuo':
    case 'wudidongDamage':
      main = standardDamage(ctx, true, true);
      sub = targets > 1 ? standardDamage(ctx, false, true) : null;
      break;
    case 'wudidongHeal':
      main = healDamage(ctx, true);
      sub = targets > 1 ? healDamage(ctx, false) : null;
      break;
  }

  const total = main + (targets - 1) * (sub ?? 0);

  return {
    key: school.key,
    label: school.label,
    sect: school.sect,
    mode: school.mode,
    maxTargets,
    targets,
    main,
    sub,
    total,
  };
}

function buildResult(input: CharacterInput, targetsBySchool: Record<SchoolKey, number>): CharacterResult {
  const schools = Object.fromEntries(
    SCHOOL_KEYS.map((key) => [key, calcSchool(input, key, targetsBySchool[key])]),
  ) as Record<SchoolKey, SchoolResult>;

  const selected = schoolsForSect(input.sect);

  return {
    input,
    schools,
    schoolList: SCHOOL_KEYS.map((key) => schools[key]),
    mainSchool: selected.main,
    altSchool: selected.alt,
  };
}

export function calcCharacter(input: CharacterInput): CharacterResult {
  const targets = Object.fromEntries(
    SCHOOL_KEYS.map((key) => [key, getSchool(key).maxTargets(input.skill)]),
  ) as Record<SchoolKey, number>;
  return buildResult(input, targets);
}

export function calcCharacterWithTargets(
  input: CharacterInput,
  mainTargets: number,
  altTargets: number,
): CharacterResult {
  const targets = Object.fromEntries(
    SCHOOL_KEYS.map((key) => [
      key,
      getSchool(key).mode === 'alt' ? altTargets : mainTargets,
    ]),
  ) as Record<SchoolKey, number>;
  return buildResult(input, targets);
}

export function isBlankCharacter(input: CharacterInput): boolean {
  return (
    input.runeCombo === 'none' &&
    input.skill === 0 &&
    input.agility === 0 &&
    input.weaponDamage === 0 &&
    input.otherDamage === 0 &&
    input.fixedDamage === 0 &&
    input.hiddenWeapon === 0 &&
    input.hiddenWeaponHit === 0 &&
    input.fixedRunes === 0 &&
    input.magicTraining === 0 &&
    input.shenmu === 0 &&
    input.guildTreasure === 0
  );
}

export function calcTeam(team: CharacterInput[]): TeamResult {
  const members = team.map((input) => ({
    input,
    result: calcCharacter(input),
    configured: !isBlankCharacter(input),
  }));
  const mainTotal = members.reduce(
    (sum, member) =>
      sum +
      (member.configured ? (member.result.schools[member.result.mainSchool].total ?? 0) : 0),
    0,
  );
  const altTotal = members.reduce((sum, member) => {
    const alt = member.result.altSchool;
    return (
      sum + (member.configured && alt ? (member.result.schools[alt].total ?? 0) : 0)
    );
  }, 0);

  return { members, mainTotal, altTotal };
}

export function calcResistanceTable(input: CharacterInput, targets: number): ResistanceRow[] {
  return Array.from({ length: 26 }, (_, resistance) => {
    const next: CharacterInput = { ...input, monsterResistance: resistance };
    const schools = Object.fromEntries(
      SCHOOL_KEYS.map((key) => [key, calcSchool(next, key, targets)]),
    ) as Record<SchoolKey, SchoolResult>;
    return { resistance, schools };
  });
}

export function diffSchools(before: CharacterResult, after: CharacterResult): SchoolResultDiff[] {
  return SCHOOL_KEYS.map((key) => {
    const a = before.schools[key];
    const b = after.schools[key];
    return {
      key,
      label: a.label,
      before: a,
      after: b,
      mainDelta: (b.main ?? 0) - (a.main ?? 0),
      subDelta: (b.sub ?? 0) - (a.sub ?? 0),
      totalDelta: (b.total ?? 0) - (a.total ?? 0),
    };
  });
}

export interface SchoolResultDiff {
  key: SchoolKey;
  label: string;
  before: SchoolResult;
  after: SchoolResult;
  mainDelta: number;
  subDelta: number;
  totalDelta: number;
}
