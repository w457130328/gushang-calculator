import { Gem, Plus, RotateCcw, Trash2 } from 'lucide-react';
import * as React from 'react';
import { CharacterForm } from '@/components/CharacterForm';
import { PageHeader } from '@/components/PageHeader';
import { UpgradeDiffTable } from '@/components/UpgradeDiffTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import {
  applyGemUpgrades,
  diffCharacter,
  UPGRADE_STAT_LABELS,
} from '@/domain/calc/upgrades';
import { GEM_PRESETS } from '@/domain/data/gems';
import type { UpgradeStat } from '@/domain/types';
import { useAppStore } from '@/store/useAppStore';
import { formatNumber } from '@/lib/format';

const STAT_OPTIONS = Object.entries(UPGRADE_STAT_LABELS) as [UpgradeStat, string][];

export function GemUpgradePage() {
  const base = useAppStore((state) => state.gemBase);
  const upgrades = useAppStore((state) => state.gemUpgrades);
  const setGemBase = useAppStore((state) => state.setGemBase);
  const addGemUpgrade = useAppStore((state) => state.addGemUpgrade);
  const updateGemUpgrade = useAppStore((state) => state.updateGemUpgrade);
  const removeGemUpgrade = useAppStore((state) => state.removeGemUpgrade);
  const setGemUpgrades = useAppStore((state) => state.setGemUpgrades);
  const resetGems = useAppStore((state) => state.resetGems);

  const target = React.useMemo(() => applyGemUpgrades(base, upgrades), [base, upgrades]);
  const diff = React.useMemo(() => diffCharacter(base, target), [base, target]);

  return (
    <div>
      <PageHeader
        icon={Gem}
        title="宝石提升"
        description="在基础配置上叠加宝石、符石等升级项，自动算升级后的 7 流派差值。数值是近似值，可按实际改成任意增量。"
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => setGemUpgrades([])}>
              <Trash2 className="h-4 w-4" />
              清空升级项
            </Button>
            <Button type="button" variant="ghost" onClick={resetGems}>
              <RotateCcw className="h-4 w-4" />
              重置
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_440px]">
        <Card>
          <CardHeader>
            <CardTitle>基础配置</CardTitle>
          </CardHeader>
          <CardContent>
            <CharacterForm value={base} onChange={setGemBase} compact showName />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>升级项</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {GEM_PRESETS.map((preset) => (
                  <Button
                    key={preset.key}
                    type="button"
                    variant="outline"
                    size="sm"
                    title={preset.hint}
                    onClick={() =>
                      addGemUpgrade({
                        label: preset.label,
                        stat: preset.stat,
                        amount: preset.amount,
                      })
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {preset.label}
                  </Button>
                ))}
              </div>

              {upgrades.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                  还没有升级项。点上面的预设，或添加一行自定义。
                </div>
              ) : (
                <div className="space-y-2">
                  {upgrades.map((upgrade) => (
                    <div
                      key={upgrade.id}
                      className="grid gap-2 rounded-lg border border-border/80 p-2 sm:grid-cols-[minmax(0,1fr)_120px_88px_32px] sm:items-center"
                    >
                      <Input
                        className="h-9"
                        value={upgrade.label}
                        onChange={(event) =>
                          updateGemUpgrade(upgrade.id, { label: event.target.value })
                        }
                        placeholder="升级项名称"
                      />
                      <Select
                        className="h-9"
                        value={upgrade.stat}
                        onChange={(event) =>
                          updateGemUpgrade(upgrade.id, {
                            stat: event.target.value as UpgradeStat,
                          })
                        }
                      >
                        {STAT_OPTIONS.map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </Select>
                      <Input
                        className="h-9 text-right tabular-nums"
                        type="number"
                        inputMode="decimal"
                        step={upgrade.stat === 'guildTreasure' ? 0.01 : 1}
                        value={upgrade.amount}
                        onChange={(event) =>
                          updateGemUpgrade(upgrade.id, {
                            amount: event.target.value === '' ? 0 : Number(event.target.value),
                          })
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`删除 ${upgrade.label}`}
                        onClick={() => removeGemUpgrade(upgrade.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  addGemUpgrade({ label: '自定义提升', stat: 'fixedDamage', amount: 0 })
                }
              >
                <Plus className="h-3.5 w-3.5" />
                添加一行
              </Button>

              <div className="rounded-lg bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                <div className="mb-1.5 font-medium text-foreground">升级后关键属性</div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary">武器伤害 {formatNumber(target.weaponDamage)}</Badge>
                  <Badge variant="secondary">其他伤害 {formatNumber(target.otherDamage)}</Badge>
                  <Badge variant="secondary">装备固伤 {formatNumber(target.fixedDamage)}</Badge>
                  <Badge variant="secondary">敏捷 {formatNumber(target.agility)}</Badge>
                  <Badge variant="secondary">固伤符石 {formatNumber(target.fixedRunes)}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>升级结果</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <UpgradeDiffTable diff={diff} />
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            预设按常见近似值：武器/头盔太阳石约 +8 伤害，伤害/固伤宝石约 +4，固伤符石每颗 +2 固伤。实际数值可直接改。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
