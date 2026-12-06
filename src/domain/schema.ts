import { z } from 'zod';

export const otherDamagePartsSchema = z.object({
  helmet: z.number().min(0),
  ringMain: z.number().min(0),
  ringExtra: z.number().min(0),
  earringExtra: z.number().min(0),
  damageRunes: z.number().min(0),
  qianDan: z.number().min(0),
});

export const fixedDamagePartsSchema = z.object({
  fixedRing: z.number().min(0),
  fixedEarring: z.number().min(0),
  bellStone: z.number().min(0),
  fixedBelt: z.number().min(0),
  fixedShoes: z.number().min(0),
});

export const characterSchema = z.object({
  name: z.string().max(40).optional(),
  sect: z.enum(['daughter', 'earth', 'putuo', 'wudidong']),
  level: z.number().min(0).max(999),
  skill: z.number().min(0).max(999),
  agility: z.number().min(0).max(99999),
  weaponDamage: z.number().min(0).max(99999),
  otherDamage: z.number().min(0).max(99999),
  fixedDamage: z.number().min(0).max(99999),
  runeCombo: z.enum([
    'none',
    'double2',
    'double3',
    'double4',
    'single2single3',
    'single2single4',
    'single3single4',
    'single2',
    'single3',
    'single4',
  ]),
  hiddenWeapon: z.number().min(0).max(99999),
  hiddenWeaponHit: z.number().min(0).max(99999),
  formation: z.enum(['heaven', 'heavenBoost', 'normal']),
  fixedRunes: z.number().min(0).max(999),
  magicTraining: z.number().min(0).max(999),
  shenmu: z.number().min(0).max(99999),
  guildTreasure: z.number().min(0).max(1),
  monsterResistance: z.number().min(0).max(100),
  otherDamageParts: otherDamagePartsSchema.optional(),
  fixedDamageParts: fixedDamagePartsSchema.optional(),
});

export const teamSchema = z.array(characterSchema).min(1).max(5);

export const schemeSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(40),
  createdAt: z.number(),
  updatedAt: z.number(),
  character: characterSchema,
  team: teamSchema,
});

export const monsterDefinitionSchema = z.object({
  id: z.string().min(1),
  group: z.string().min(1).max(20),
  name: z.string().min(1).max(40),
  note: z.string().max(80).optional(),
});

export const monsterResistanceValueSchema = z.object({
  resistance: z.number().min(0).max(100).optional(),
  subResistance: z.number().min(0).max(100).optional(),
});

export const monsterResistanceLevelSchema = z.object({
  level: z.number().min(0).max(999),
  values: z.record(z.string(), monsterResistanceValueSchema),
});

export const monsterResistanceConfigSchema = z.object({
  monsters: z.array(monsterDefinitionSchema),
  levels: z.array(monsterResistanceLevelSchema),
});

export const exportedStateSchema = z
  .object({
    version: z.literal(1).optional(),
    character: characterSchema,
    team: teamSchema.optional(),
    schemes: z.array(schemeSchema).optional(),
    detailBase: characterSchema.optional(),
    detailTarget: characterSchema.optional(),
    monsterConfig: monsterResistanceConfigSchema.optional(),
  })
  .passthrough();

export type CharacterSchema = z.infer<typeof characterSchema>;
