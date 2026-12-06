import { Footprints } from 'lucide-react';
import * as React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NumberField } from '@/components/ui/number-field';
import { Select } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AGILITY_SETS, agilitySetValue } from '@/domain/data/agilitySets';
import {
  EQUIPMENT_SCHOOLS,
  equipmentSchoolLabel,
  SCHOOL_COEFFICIENTS,
} from '@/domain/data/coefficients';
import type { SchoolKey } from '@/domain/types';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

export function AgilitySetPage() {
  const [level, setLevel] = React.useState(175);
  const [school, setSchool] = React.useState<SchoolKey>('daughterSkill');
  const coeff = SCHOOL_COEFFICIENTS[school];

  const rows = React.useMemo(
    () =>
      AGILITY_SETS.map((set) => {
        const three = agilitySetValue(level, set.kind, 3);
        const five = agilitySetValue(level, set.kind, 5);
        return {
          set,
          three,
          five,
          threeDamage: Math.floor(three * coeff.agility),
          fiveDamage: Math.floor(five * coeff.agility),
        };
      }),
    [level, coeff.agility],
  );

  const bestThree = Math.max(...rows.map((row) => row.threeDamage));
  const bestFive = Math.max(...rows.map((row) => row.fiveDamage));
  const bestFiveRow = rows.find((row) => row.fiveDamage === bestFive);
  const bestThreeRow = rows.find((row) => row.threeDamage === bestThree);

  return (
    <div>
      <PageHeader
        icon={Footprints}
        title="敏捷套"
        description="按等级和门派换算三件套/五件套的敏捷与基础伤害，用来快速选套装。"
      />

      <Card className="mb-4">
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <NumberField label="等级" value={level} onChange={setLevel} suffix="级" />
          <div className="space-y-1.5">
            <span className="text-sm font-medium">换算门派</span>
            <Select value={school} onChange={(event) => setSchool(event.target.value as SchoolKey)}>
              {EQUIPMENT_SCHOOLS.map((key) => (
                <option key={key} value={key}>
                  {equipmentSchoolLabel(key)}
                </option>
              ))}
            </Select>
            <p className="text-xs text-muted-foreground">敏捷系数 {coeff.agility}</p>
          </div>
          <StatCard
            label="三件套最高"
            value={`${bestThreeRow?.set.name ?? '—'}`}
            hint={`${formatNumber(bestThree)} 基础伤害`}
            tone="primary"
          />
          <StatCard
            label="五件套最高"
            value={`${bestFiveRow?.set.name ?? '—'}`}
            hint={`${formatNumber(bestFive)} 基础伤害`}
            tone="accent"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>套装对比</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table className="min-w-[720px]">
            <TableHeader>
              <TableRow>
                <TableHead>套装</TableHead>
                <TableHead className="text-right">三件敏捷</TableHead>
                <TableHead className="text-right">五件敏捷</TableHead>
                <TableHead className="text-right">三件基础伤害</TableHead>
                <TableHead className="text-right">五件基础伤害</TableHead>
                <TableHead className="text-right">五件 − 三件</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const isBestThree = row.threeDamage === bestThree;
                const isBestFive = row.fiveDamage === bestFive;
                return (
                  <TableRow
                    key={row.set.name}
                    className={cn((isBestThree || isBestFive) && 'bg-success/[0.05]')}
                  >
                    <TableCell className="font-medium">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {row.set.name}
                        {isBestThree ? <Badge variant="success">三件最高</Badge> : null}
                        {isBestFive ? <Badge variant="accent">五件最高</Badge> : null}
                      </div>
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatNumber(row.three)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatNumber(row.five)}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatNumber(row.threeDamage)}
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums text-accent">
                      {formatNumber(row.fiveDamage)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-success">
                      +{formatNumber(row.fiveDamage - row.threeDamage)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            基础伤害 = INT(敏捷 × 门派敏捷系数)，只含敏捷换算；选完套装后把敏捷填回固伤计算页才能看到最终伤害。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
