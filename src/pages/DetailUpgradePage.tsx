import { ArrowLeftRight, Copy, RotateCcw, TrendingUp } from 'lucide-react';
import * as React from 'react';
import { CharacterForm } from '@/components/CharacterForm';
import { PageHeader } from '@/components/PageHeader';
import { UpgradeDiffTable } from '@/components/UpgradeDiffTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { applyUpgrade, diffCharacter } from '@/domain/calc/upgrades';
import { SECT_LABELS } from '@/domain/data/sects';
import type { UpgradeStat } from '@/domain/types';
import { cloneCharacter } from '@/domain/defaults';
import { useAppStore } from '@/store/useAppStore';

const QUICK_UPGRADES: { label: string; stat: UpgradeStat; amount: number }[] = [
  { label: '+10 敏捷', stat: 'agility', amount: 10 },
  { label: '+10 武器伤害', stat: 'weaponDamage', amount: 10 },
  { label: '+10 其他装备伤害', stat: 'otherDamage', amount: 10 },
  { label: '+10 装备固伤', stat: 'fixedDamage', amount: 10 },
  { label: '+1 固伤符石', stat: 'fixedRunes', amount: 1 },
  { label: '+1 法修', stat: 'magicTraining', amount: 1 },
  { label: '+1 神木符', stat: 'shenmu', amount: 1 },
  { label: '+1% 帮派秘宝', stat: 'guildTreasure', amount: 0.01 },
];

export function DetailUpgradePage() {
  const base = useAppStore((state) => state.detailBase);
  const target = useAppStore((state) => state.detailTarget);
  const setDetailBase = useAppStore((state) => state.setDetailBase);
  const setDetailTarget = useAppStore((state) => state.setDetailTarget);
  const resetDetail = useAppStore((state) => state.resetDetail);
  const diff = React.useMemo(() => diffCharacter(base, target), [base, target]);

  return (
    <div>
      <PageHeader
        icon={TrendingUp}
        title="细节提升"
        description="左右两份配置，评估换词条、补法修、加符石后的 7 流派变化。任何字段都能改，预设按钮只是快捷方式。"
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => setDetailTarget(cloneCharacter(base))}>
              <Copy className="h-4 w-4" />
              复制提升前
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setDetailBase(target);
                setDetailTarget(base);
              }}
            >
              <ArrowLeftRight className="h-4 w-4" />
              交换
            </Button>
            <Button type="button" variant="ghost" onClick={resetDetail}>
              <RotateCcw className="h-4 w-4" />
              重置
            </Button>
          </>
        }
      />

      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium">快捷提升（加到“提升后”）：</span>
            {QUICK_UPGRADES.map((item) => (
              <Button
                key={item.label}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDetailTarget(applyUpgrade(target, item.stat, item.amount))}
              >
                {item.label}
              </Button>
            ))}
            <span className="text-xs text-muted-foreground">
              想减回来就直接改“提升后”的对应字段。
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2">
            <CardTitle>提升前</CardTitle>
            <Badge variant="secondary">{SECT_LABELS[base.sect]}</Badge>
          </CardHeader>
          <CardContent>
            <CharacterForm value={base} onChange={setDetailBase} compact showName />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2">
            <CardTitle>提升后</CardTitle>
            <Badge variant="accent">{SECT_LABELS[target.sect]}</Badge>
          </CardHeader>
          <CardContent>
            <CharacterForm value={target} onChange={setDetailTarget} compact showName />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>提升结果</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <UpgradeDiffTable diff={diff} />
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            差值按“提升后 − 提升前”计算；绿色为提升，红色为下降。数值与固伤计算页共用同一套内核。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
