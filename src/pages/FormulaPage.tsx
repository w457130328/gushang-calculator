import { BookOpen, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getSchool, SCHOOL_KEYS, SECT_LABELS, SECT_SHORT_LABELS } from '@/domain/data/sects';
import type { SchoolKey } from '@/domain/types';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/cn';

const FORMULA_ROWS: Record<
  SchoolKey,
  { skill: string; agility: string; damage: string; fixed: string; combo: string; note: string }
> = {
  daughterSkill: {
    skill: '技能² / 400 + 技能 / 2',
    agility: '敏捷 × 0.5',
    damage: '(武器 + 其他) × 0.18',
    fixed: '装备固伤 × 0.83',
    combo: '法修后加',
    note: '暗器伤害计入；副秒使用与主秒相同的分灵',
  },
  daughterHidden: {
    skill: '技能 / 2',
    agility: '敏捷 × 0.3',
    damage: '暗器命中 + 50',
    fixed: '装备固伤 × 0.8',
    combo: '法修后加',
    note: '暗器伤害计入；副秒使用与主秒相同的分灵',
  },
  earthWhite: {
    skill: '技能 × 1.5 + 30',
    agility: '敏捷 × 0.35',
    damage: '(武器 + 其他) × 0.15',
    fixed: '装备固伤 × 0.5',
    combo: '计入基础',
    note: '副秒分灵固定为 1',
  },
  earthBlack: {
    skill: '(技能 × 1.5 + 30) × 1.3',
    agility: '敏捷 × 0.35',
    damage: '(武器 + 其他) × 0.15',
    fixed: '装备固伤 × 0.5',
    combo: '计入基础',
    note: '副秒分灵固定为 1',
  },
  wudidongDamage: {
    skill: '(技能 × 1.5 + 20) × 2',
    agility: '敏捷 × 0.7',
    damage: '(武器 + 其他) × 0.125 × 2',
    fixed: '装备固伤 × 1',
    combo: '计入基础',
    note: '副秒使用与主秒相同的分灵',
  },
  wudidongHeal: {
    skill: '技能 × 1.5 + 20',
    agility: '敏捷 × 0.7',
    damage: '(武器 + 其他) / 8',
    fixed: '装备固伤 × 1',
    combo: '计入基础',
    note: '计算后 ×0.7；主秒再加 (武器 + 其他) × 0.5，副秒不加',
  },
  putuo: {
    skill: '技能 × 3 + 50',
    agility: '敏捷 × 0.7',
    damage: '武器 × 0.24',
    fixed: '装备固伤 × 1',
    combo: '计入基础',
    note: '副秒使用与主秒相同的分灵',
  },
};

export function FormulaPage() {
  const sect = useAppStore((state) => state.character.sect);

  return (
    <div>
      <PageHeader
        icon={BookOpen}
        title="固伤公式"
        description="7 种流派的输入换算、分灵/聚伤、阵法和法修规则速查。当前门派会在表中高亮。"
      />

      <Card className="mb-4 border-accent/25 bg-accent/[0.04]">
        <CardContent className="flex items-start gap-3 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div className="text-sm leading-relaxed text-muted-foreground">
            当前门派：<span className="font-medium text-foreground">{SECT_LABELS[sect]}</span>
            。公式与 `固伤6.0.xlsx` 的“固伤公式”页对应；所有取整按 Excel 的 INT
            逐层实现。原表几处缓存值/引用笔误已按重算结果和公式意图修正，详见
            <Link to="/about" className="mx-1 text-accent underline-offset-2 hover:underline">
              关于页
            </Link>
            。
          </div>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader>
          <CardTitle>流派输入换算</CardTitle>
          <CardDescription>这些部分先相加，再进入分灵、阵法、法修等后续步骤。</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Table className="min-w-[980px]">
            <TableHeader>
              <TableRow>
                <TableHead>流派</TableHead>
                <TableHead>技能</TableHead>
                <TableHead>敏捷</TableHead>
                <TableHead>装备伤害</TableHead>
                <TableHead>装备固伤</TableHead>
                <TableHead>符石组合</TableHead>
                <TableHead>备注</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SCHOOL_KEYS.map((key) => {
                const row = FORMULA_ROWS[key];
                const active = getSchool(key).sect === sect;
                return (
                  <TableRow key={key} className={cn(active && 'bg-primary/5')}>
                    <TableCell className="font-medium">{getSchool(key).label}</TableCell>
                    <TableCell>{row.skill}</TableCell>
                    <TableCell>{row.agility}</TableCell>
                    <TableCell>{row.damage}</TableCell>
                    <TableCell>{row.fixed}</TableCell>
                    <TableCell>{row.combo}</TableCell>
                    <TableCell className="whitespace-normal text-xs leading-relaxed text-muted-foreground">
                      {row.note}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>分灵 / 聚伤</CardTitle>
            <CardDescription>目标数越多，副秒衰减；地府是聚伤，目标越少主秒越高。</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Table className="min-w-[520px]">
              <TableHeader>
                <TableRow>
                  <TableHead>门派</TableHead>
                  <TableHead>主秒</TableHead>
                  <TableHead>副秒</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{SECT_SHORT_LABELS.daughter}</TableCell>
                  <TableCell>1.1 − 目标数 × 0.1，下限 0.6</TableCell>
                  <TableCell>同主秒</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>{SECT_SHORT_LABELS.wudidong}</TableCell>
                  <TableCell>1.1 − 目标数 × 0.1，下限 0.6</TableCell>
                  <TableCell>同主秒</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>{SECT_SHORT_LABELS.putuo}</TableCell>
                  <TableCell>1.1 − 目标数 × 0.1，下限 0.55</TableCell>
                  <TableCell>同主秒</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>{SECT_SHORT_LABELS.earth}</TableCell>
                  <TableCell>max(1, 1 + (最大秒数 − 目标数) × 0.1)</TableCell>
                  <TableCell>固定为 1</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              “常规”表按各门派最大秒数；“从马面开始”可以手动指定主/副秒数。地府在目标数少于上限时主秒会放大。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>阵法</CardTitle>
            <CardDescription>女儿与其他门派的天阵倍率不同。</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Table className="min-w-[420px]">
              <TableHeader>
                <TableRow>
                  <TableHead>门派</TableHead>
                  <TableHead className="text-right">天阵</TableHead>
                  <TableHead className="text-right">天阵扶阵</TableHead>
                  <TableHead className="text-right">普通阵</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{SECT_SHORT_LABELS.daughter}</TableCell>
                  <TableCell className="text-right">1.25</TableCell>
                  <TableCell className="text-right">1.28</TableCell>
                  <TableCell className="text-right">1</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>地府 / 普陀 / 无底洞</TableCell>
                  <TableCell className="text-right">1.15</TableCell>
                  <TableCell className="text-right">1.15</TableCell>
                  <TableCell className="text-right">1</TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">法修倍率：</span>
                1 + (法修 − 目标法抗) × 2%
              </p>
              <p>
                <span className="font-medium text-foreground">法修加成：</span>
                (法修 − 目标法抗) × 5
              </p>
              <p>
                <span className="font-medium text-foreground">固伤符石：</span>每颗 +2 固伤
              </p>
              <p>
                <span className="font-medium text-foreground">神木符：</span>打多少加多少
              </p>
              <p>
                <span className="font-medium text-foreground">帮派秘宝：</span>最后乘 (1 + 帮派秘宝)
              </p>
              <p>
                <span className="font-medium text-foreground">主秒额外：</span>
                大多数流派加 INT((武器伤害 + 其他装备伤害) / 2)；无底洞奶加 INT((武器 + 其他) ×
                0.5)，副秒都不加。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
