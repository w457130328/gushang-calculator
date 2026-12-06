import * as React from 'react';
import { Collapsible } from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NumberField } from '@/components/ui/number-field';
import { Segmented } from '@/components/ui/segmented';
import { Select } from '@/components/ui/select';
import { RUNE_COMBOS } from '@/domain/data/runeCombos';
import { FORMATIONS, SECTS, SECT_SHORT_LABELS } from '@/domain/data/sects';
import {
  DEFAULT_FIXED_DAMAGE_PARTS,
  DEFAULT_OTHER_DAMAGE_PARTS,
} from '@/domain/defaults';
import type {
  CharacterInput,
  FixedDamageParts,
  Formation,
  OtherDamageParts,
  RuneComboKey,
  Sect,
} from '@/domain/types';
import { MonsterPicker } from './MonsterPicker';

export interface CharacterFormProps {
  value: CharacterInput;
  onChange: (next: CharacterInput) => void;
  compact?: boolean;
  showName?: boolean;
  className?: string;
}

function SectionTitle({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/70 pb-2">
      <h4 className="text-sm font-semibold tracking-wide text-foreground">{children}</h4>
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
  hint,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="space-y-1.5">
        <Label>{label}</Label>
        <Select value={value} onChange={(event) => onChange(event.target.value)}>
          {children}
        </Select>
        {hint ? <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
      </div>
    </div>
  );
}

export function CharacterForm({
  value,
  onChange,
  compact = false,
  showName = false,
  className,
}: CharacterFormProps) {
  const update = (patch: Partial<CharacterInput>) => onChange({ ...value, ...patch });

  const otherParts = value.otherDamageParts ?? DEFAULT_OTHER_DAMAGE_PARTS;
  const fixedParts = value.fixedDamageParts ?? DEFAULT_FIXED_DAMAGE_PARTS;

  const updateOtherPart = (key: keyof OtherDamageParts, amount: number) => {
    const next = { ...otherParts, [key]: amount };
    const total = Object.values(next).reduce((sum, item) => sum + item, 0);
    onChange({ ...value, otherDamageParts: next, otherDamage: total });
  };

  const updateFixedPart = (key: keyof FixedDamageParts, amount: number) => {
    const next = { ...fixedParts, [key]: amount };
    const total = Object.values(next).reduce((sum, item) => sum + item, 0);
    onChange({ ...value, fixedDamageParts: next, fixedDamage: total });
  };

  const gridClass = compact
    ? 'grid gap-3 sm:grid-cols-2'
    : 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={className}>
      <div className="space-y-5">
        <section className="space-y-3">
          <SectionTitle hint="改动即时重算">基础</SectionTitle>
          <div className="space-y-3">
            {showName ? (
              <div className="space-y-1.5">
                <Label>角色名</Label>
                <Input
                  value={value.name ?? ''}
                  placeholder="例如：队长、队员1"
                  maxLength={40}
                  onChange={(event) => update({ name: event.target.value })}
                />
              </div>
            ) : null}
            <div className="space-y-1.5">
              <Label>门派</Label>
              <Segmented<Sect>
                options={SECTS.map((sect) => ({
                  value: sect,
                  label: SECT_SHORT_LABELS[sect],
                }))}
                value={value.sect}
                onChange={(sect) => update({ sect })}
              />
            </div>
            <div className={gridClass}>
              <NumberField label="等级" value={value.level} onChange={(level) => update({ level })} suffix="级" />
              <NumberField label="技能" value={value.skill} onChange={(skill) => update({ skill })} suffix="级" />
              <NumberField label="敏捷" value={value.agility} onChange={(agility) => update({ agility })} suffix="点" />
              <SelectField
                label="阵法"
                value={value.formation}
                onChange={(formation) => update({ formation: formation as Formation })}
                hint="女儿天阵 1.25 / 扶阵 1.28；其他门派天阵 1.15"
              >
                {FORMATIONS.map((formation) => (
                  <option key={formation.key} value={formation.key}>
                    {formation.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <SectionTitle hint="装备与符石">伤害来源</SectionTitle>
          <div className={gridClass}>
            <NumberField
              label="武器伤害"
              value={value.weaponDamage}
              onChange={(weaponDamage) => update({ weaponDamage })}
            />
            <NumberField
              label="其他装备伤害"
              value={value.otherDamage}
              onChange={(otherDamage) => update({ otherDamage })}
              hint="头盔、灵饰、符石等合计"
            />
            <NumberField
              label="装备固伤"
              value={value.fixedDamage}
              onChange={(fixedDamage) => update({ fixedDamage })}
              hint="固伤戒指、耳饰、钟灵石等合计"
            />
            <SelectField
              label="符石组合"
              value={value.runeCombo}
              onChange={(runeCombo) => update({ runeCombo: runeCombo as RuneComboKey })}
              hint="按等级和门派换算孔装加成"
            >
              {RUNE_COMBOS.map((combo) => (
                <option key={combo.key} value={combo.key}>
                  {combo.label}
                </option>
              ))}
            </SelectField>
          </div>
        </section>

        <section className="space-y-3">
          <SectionTitle hint="暗器、法修与增益">细节</SectionTitle>
          <div className={gridClass}>
            <NumberField
              label="暗器"
              value={value.hiddenWeapon}
              onChange={(hiddenWeapon) => update({ hiddenWeapon })}
              hint="女儿技/暗都会吃到暗器伤害"
            />
            <NumberField
              label="暗器命中"
              value={value.hiddenWeaponHit}
              onChange={(hiddenWeaponHit) => update({ hiddenWeaponHit })}
              hint="女儿暗的装备伤害部分"
            />
            <NumberField
              label="固伤符石"
              value={value.fixedRunes}
              onChange={(fixedRunes) => update({ fixedRunes })}
              suffix="颗"
              hint="每颗 +2 固伤"
            />
            <NumberField
              label="法修"
              value={value.magicTraining}
              onChange={(magicTraining) => update({ magicTraining })}
              suffix="级"
              hint="与目标法抗共同决定倍率"
            />
            <NumberField
              label="神木符"
              value={value.shenmu}
              onChange={(shenmu) => update({ shenmu })}
              hint="打多少加多少"
            />
            <NumberField
              label="帮派秘宝"
              value={value.guildTreasure}
              onChange={(guildTreasure) => update({ guildTreasure })}
              step={0.01}
              max={1}
              hint="0.01 = 1%"
            />
            <NumberField
              label="怪物抗性"
              value={value.monsterResistance}
              onChange={(monsterResistance) => update({ monsterResistance })}
              suffix="法抗"
              hint="影响法修倍率"
            />
            <div className="space-y-1.5">
              <Label>按怪物选择</Label>
              <MonsterPicker
                level={value.level}
                onPick={(monsterResistance) => update({ monsterResistance })}
              />
              <p className="text-xs leading-relaxed text-muted-foreground">
                仅填入主抗性；主副不同时请按需要手动调整
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <SectionTitle hint="可选，改分项会自动更新上面的总数">分项明细</SectionTitle>
          <div className="space-y-2">
            <Collapsible title="其他装备伤害分项">
              <div className="grid gap-3 sm:grid-cols-2">
                <NumberField
                  label="头盔/发钗"
                  value={otherParts.helmet}
                  onChange={(amount) => updateOtherPart('helmet', amount)}
                />
                <NumberField
                  label="戒指主属性"
                  value={otherParts.ringMain}
                  onChange={(amount) => updateOtherPart('ringMain', amount)}
                />
                <NumberField
                  label="戒指附加"
                  value={otherParts.ringExtra}
                  onChange={(amount) => updateOtherPart('ringExtra', amount)}
                />
                <NumberField
                  label="耳饰附加"
                  value={otherParts.earringExtra}
                  onChange={(amount) => updateOtherPart('earringExtra', amount)}
                />
                <NumberField
                  label="伤害符石"
                  value={otherParts.damageRunes}
                  onChange={(amount) => updateOtherPart('damageRunes', amount)}
                />
                <NumberField
                  label="乾元丹"
                  value={otherParts.qianDan}
                  onChange={(amount) => updateOtherPart('qianDan', amount)}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                分项合计：{Object.values(otherParts).reduce((sum, item) => sum + item, 0)}
              </p>
            </Collapsible>

            <Collapsible title="装备固伤分项">
              <div className="grid gap-3 sm:grid-cols-2">
                <NumberField
                  label="固伤戒指"
                  value={fixedParts.fixedRing}
                  onChange={(amount) => updateFixedPart('fixedRing', amount)}
                />
                <NumberField
                  label="固伤耳饰"
                  value={fixedParts.fixedEarring}
                  onChange={(amount) => updateFixedPart('fixedEarring', amount)}
                />
                <NumberField
                  label="钟灵石"
                  value={fixedParts.bellStone}
                  onChange={(amount) => updateFixedPart('bellStone', amount)}
                />
                <NumberField
                  label="固伤腰带"
                  value={fixedParts.fixedBelt}
                  onChange={(amount) => updateFixedPart('fixedBelt', amount)}
                />
                <NumberField
                  label="固伤鞋子"
                  value={fixedParts.fixedShoes}
                  onChange={(amount) => updateFixedPart('fixedShoes', amount)}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                分项合计：{Object.values(fixedParts).reduce((sum, item) => sum + item, 0)}
              </p>
            </Collapsible>
          </div>
        </section>
      </div>
    </div>
  );
}
