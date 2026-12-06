import { Download, PencilLine, Shield } from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { MonsterPicker } from '@/components/MonsterPicker';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NumberField } from '@/components/ui/number-field';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { calcResistanceTable, isBlankCharacter } from '@/domain/calc/character';
import { getSchool, SCHOOL_KEYS, schoolsForSect, SECT_LABELS } from '@/domain/data/sects';
import { useAppStore } from '@/store/useAppStore';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

export function ResistancePage() {
  const character = useAppStore((state) => state.character);
  const updateCharacter = useAppStore((state) => state.updateCharacter);
  const selected = schoolsForSect(character.sect);
  const mainMax = getSchool(selected.main).maxTargets(character.skill);
  const [targets, setTargets] = React.useState(mainMax);
  const rows = React.useMemo(
    () => calcResistanceTable(character, targets),
    [character, targets],
  );

  const exportCsv = () => {
    const header = [
      '抗性',
      ...SCHOOL_KEYS.flatMap((key) => {
        const label = getSchool(key).label;
        return [`${label}主秒`, `${label}副秒`];
      }),
    ];
    const body = rows.map((row) => [
      row.resistance,
      ...SCHOOL_KEYS.flatMap((key) => {
        const school = row.schools[key];
        if (school.error) return ['错误', '错误'];
        return [school.main ?? '', school.sub ?? ''];
      }),
    ]);
    const csv = `\ufeff${[header, ...body].map((line) => line.join(',')).join('\n')}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `抗性伤害表-${targets}秒.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHeader
        icon={Shield}
        title="抗性计算"
        description="用当前角色输入，展开怪物法抗 0–25 时 7 种流派的主秒/副秒。当前抗性行会高亮，方便对照 Excel 的抗性表。"
        actions={
          <>
            <Button asChild variant="outline">
              <Link to="/calculator">
                <PencilLine className="h-4 w-4" />
                编辑角色输入
              </Link>
            </Button>
            <Button type="button" variant="outline" onClick={exportCsv}>
              <Download className="h-4 w-4" />
              导出 CSV
            </Button>
          </>
        }
      />

      {isBlankCharacter(character) ? (
        <Card className="mb-4 border-warning/30 bg-warning/[0.05]">
          <CardContent className="p-4 text-sm leading-relaxed text-muted-foreground">
            当前角色还是空白 113 级模板，表内显示的是公式常数；先到
            <Link to="/calculator" className="mx-1 text-accent underline-offset-2 hover:underline">
              固伤计算
            </Link>
            填写等级/技能/敏捷/装备。
          </CardContent>
        </Card>
      ) : null}

      <Card className="mb-4">
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary">{SECT_LABELS[character.sect]}</Badge>
              <Badge variant="outline">{character.level} 级</Badge>
              <Badge variant="outline">技能 {character.skill}</Badge>
              <Badge variant="outline">门派上限 {mainMax} 秒</Badge>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              角色输入与固伤计算页共用，改完这里也可以回计算页继续调。
            </p>
          </div>
          <NumberField
            label="实际秒数"
            value={targets}
            onChange={setTargets}
            min={1}
            hint="用于所有门派；超过上限的门派显示错误"
          />
          <div className="flex items-end">
            <Button type="button" variant="outline" onClick={() => setTargets(mainMax)}>
              重置为最大秒数
            </Button>
          </div>
          <NumberField
            label="怪物抗性"
            value={character.monsterResistance}
            onChange={(monsterResistance) => updateCharacter({ monsterResistance })}
            suffix="法抗"
            hint="表中对应行会高亮"
          />
          <div className="sm:col-span-2 xl:col-span-4">
            <MonsterPicker
              level={character.level}
              onPick={(monsterResistance) => updateCharacter({ monsterResistance })}
              className="max-w-md"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>抗性 0–25 伤害表</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table className="min-w-[1250px]">
            <TableHeader>
              <TableRow>
                <TableHead
                  rowSpan={2}
                  className="sticky left-0 z-10 bg-card text-center text-foreground"
                >
                  抗性
                </TableHead>
                {SCHOOL_KEYS.map((key) => (
                  <TableHead key={key} colSpan={2} className="text-center text-foreground">
                    {getSchool(key).label}
                  </TableHead>
                ))}
              </TableRow>
              <TableRow>
                {SCHOOL_KEYS.flatMap((key) => [
                  <TableHead key={`${key}-main`} className="text-right">
                    主秒
                  </TableHead>,
                  <TableHead key={`${key}-sub`} className="text-right">
                    副秒
                  </TableHead>,
                ])}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const active = row.resistance === character.monsterResistance;
                return (
                  <TableRow
                    key={row.resistance}
                    className={cn(active && 'bg-primary/10 hover:bg-primary/10')}
                  >
                    <TableCell
                      className={cn(
                        'sticky left-0 z-10 bg-card text-center font-medium tabular-nums',
                        active && 'bg-primary/10 text-primary',
                      )}
                    >
                      {row.resistance}
                    </TableCell>
                    {SCHOOL_KEYS.flatMap((key) => {
                      const school = row.schools[key];
                      if (school.error) {
                        return [
                          <TableCell key={`${key}-main`} colSpan={2} className="text-center">
                            <Badge variant="destructive">错误</Badge>
                          </TableCell>,
                        ];
                      }
                      return [
                        <TableCell key={`${key}-main`} className="text-right tabular-nums">
                          {formatNumber(school.main)}
                        </TableCell>,
                        <TableCell
                          key={`${key}-sub`}
                          className="text-right tabular-nums text-muted-foreground"
                        >
                          {formatNumber(school.sub)}
                        </TableCell>,
                      ];
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            “错误”表示实际秒数超过该门派技能上限；“—”表示只秒 1 个目标，没有副秒。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
