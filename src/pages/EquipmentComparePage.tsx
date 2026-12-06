import { Plus, RotateCcw, Swords, Trash2 } from 'lucide-react';
import * as React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
import {
  bestEquipmentId,
  equipmentValues,
} from '@/domain/calc/equipment';
import {
  EQUIPMENT_SCHOOLS,
  equipmentSchoolLabel,
  SCHOOL_COEFFICIENTS,
} from '@/domain/data/coefficients';
import { DEFAULT_EQUIPMENT_ROWS, DEFAULT_SHOE_BASE_AGILITY } from '@/domain/defaults';
import type { EquipmentCategory, EquipmentRow, SchoolKey } from '@/domain/types';
import { useAppStore } from '@/store/useAppStore';
import { formatNumber, formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

function CellNumber({
  value,
  onChange,
  className,
  step = 1,
}: {
  value: number;
  onChange: (value: number) => void;
  className?: string;
  step?: number;
}) {
  return (
    <Input
      type="number"
      inputMode="decimal"
      step={step}
      value={value}
      className={cn('h-8 w-20 text-right tabular-nums', className)}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => onChange(event.target.value === '' ? 0 : Number(event.target.value))}
    />
  );
}

function EquipmentSection({
  category,
  title,
  description,
  rows,
  school,
  shoeBaseAgility,
  onAdd,
  onRemove,
  onUpdate,
}: {
  category: EquipmentCategory;
  title: string;
  description: string;
  rows: EquipmentRow[];
  school: SchoolKey;
  shoeBaseAgility: number;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, patch: Partial<EquipmentRow>) => void;
}) {
  const values = equipmentValues(category, rows, school, shoeBaseAgility);
  const bestId = bestEquipmentId(values);
  const showDamage = category !== 'shoe';
  const showAgility = category === 'weapon' || category === 'shoe';
  const showFixed = category === 'ring' || category === 'earring';

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onAdd}>
          <Plus className="h-3.5 w-3.5" />
          添加
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <Table className="w-auto min-w-[720px]">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">名称</TableHead>
              {showDamage ? <TableHead className="text-right">伤害</TableHead> : null}
              {showAgility ? <TableHead className="text-right">敏捷</TableHead> : null}
              {showFixed ? <TableHead className="text-right">固伤</TableHead> : null}
              <TableHead className="text-right">价格</TableHead>
              <TableHead className="text-right">提升</TableHead>
              <TableHead className="text-right">每单位价格</TableHead>
              <TableHead className="w-[50px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {values.map((value) => {
              const best = value.row.id === bestId;
              return (
                <TableRow key={value.row.id} className={cn(best && 'bg-success/[0.06]')}>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <Input
                        className="h-8 w-28"
                        value={value.row.name}
                        onChange={(event) => onUpdate(value.row.id, { name: event.target.value })}
                      />
                      {best ? <Badge variant="success">最划算</Badge> : null}
                    </div>
                  </TableCell>
                  {showDamage ? (
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <CellNumber
                          value={value.row.damage}
                          onChange={(damage) => onUpdate(value.row.id, { damage })}
                        />
                      </div>
                    </TableCell>
                  ) : null}
                  {showAgility ? (
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <CellNumber
                          value={value.row.agility}
                          onChange={(agility) => onUpdate(value.row.id, { agility })}
                        />
                      </div>
                    </TableCell>
                  ) : null}
                  {showFixed ? (
                    <TableCell className="text-right">
                      <div className="flex justify-end">
                        <CellNumber
                          value={value.row.fixed}
                          onChange={(fixed) => onUpdate(value.row.id, { fixed })}
                        />
                      </div>
                    </TableCell>
                  ) : null}
                  <TableCell className="text-right">
                    <div className="flex justify-end">
                      <CellNumber
                        value={value.row.price}
                        step={0.01}
                        onChange={(price) => onUpdate(value.row.id, { price })}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {formatNumber(value.value)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatPrice(value.pricePerUnit)}
                  </TableCell>
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`删除 ${value.row.name}`}
                      onClick={() => onRemove(value.row.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function EquipmentComparePage() {
  const equipmentRows = useAppStore((state) => state.equipmentRows);
  const shoeBaseAgility = useAppStore((state) => state.shoeBaseAgility);
  const setEquipmentRows = useAppStore((state) => state.setEquipmentRows);
  const updateEquipmentRow = useAppStore((state) => state.updateEquipmentRow);
  const addEquipmentRow = useAppStore((state) => state.addEquipmentRow);
  const removeEquipmentRow = useAppStore((state) => state.removeEquipmentRow);
  const setShoeBaseAgility = useAppStore((state) => state.setShoeBaseAgility);
  const [school, setSchool] = React.useState<SchoolKey>('earthWhite');

  const resetRows = () => {
    (Object.keys(DEFAULT_EQUIPMENT_ROWS) as EquipmentCategory[]).forEach((category) => {
      setEquipmentRows(
        category,
        DEFAULT_EQUIPMENT_ROWS[category].map((row) => ({ ...row })),
      );
    });
    setShoeBaseAgility(DEFAULT_SHOE_BASE_AGILITY);
  };

  return (
    <div>
      <PageHeader
        icon={Swords}
        title="装备对比"
        description="把藏宝阁候选装备填进来，用门派系数换算成固伤提升，再按价格算“每单位价格”，一眼看出哪件最划算。"
        actions={
          <Button type="button" variant="ghost" onClick={resetRows}>
            <RotateCcw className="h-4 w-4" />
            重置候选
          </Button>
        }
      />

      <Card className="mb-4">
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-1.5">
            <span className="text-sm font-medium">换算门派</span>
            <Select value={school} onChange={(event) => setSchool(event.target.value as SchoolKey)}>
              {EQUIPMENT_SCHOOLS.map((key) => (
                <option key={key} value={key}>
                  {equipmentSchoolLabel(key)}
                </option>
              ))}
            </Select>
            <p className="text-xs text-muted-foreground">切换门派会重算所有表格</p>
          </div>
          <NumberField
            label="脱鞋敏捷"
            value={shoeBaseAgility}
            onChange={setShoeBaseAgility}
            suffix="点"
            hint="鞋子对比的基准敏捷"
          />
          <div className="sm:col-span-2 xl:col-span-2">
            <div className="rounded-lg bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
              每单位价格 = 价格 ÷ 提升。数字越小越划算；提升为 0 时不参与“最划算”比较。普陀的灵饰伤害不计入固伤换算。
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <EquipmentSection
          category="weapon"
          title="武器"
          description="伤害 × 伤害系数 + 敏捷 × 敏捷系数。"
          rows={equipmentRows.weapon}
          school={school}
          shoeBaseAgility={shoeBaseAgility}
          onAdd={() => addEquipmentRow('weapon')}
          onRemove={(id) => removeEquipmentRow('weapon', id)}
          onUpdate={(id, patch) => updateEquipmentRow('weapon', id, patch)}
        />
        <EquipmentSection
          category="shoe"
          title="鞋子"
          description="按脱鞋敏捷计算敏捷增量。"
          rows={equipmentRows.shoe}
          school={school}
          shoeBaseAgility={shoeBaseAgility}
          onAdd={() => addEquipmentRow('shoe')}
          onRemove={(id) => removeEquipmentRow('shoe', id)}
          onUpdate={(id, patch) => updateEquipmentRow('shoe', id, patch)}
        />
        <EquipmentSection
          category="ring"
          title="戒指"
          description="伤害/固伤分别按系数折算后相加。"
          rows={equipmentRows.ring}
          school={school}
          shoeBaseAgility={shoeBaseAgility}
          onAdd={() => addEquipmentRow('ring')}
          onRemove={(id) => removeEquipmentRow('ring', id)}
          onUpdate={(id, patch) => updateEquipmentRow('ring', id, patch)}
        />
        <EquipmentSection
          category="earring"
          title="耳饰"
          description="伤害/固伤分别按系数折算后相加。"
          rows={equipmentRows.earring}
          school={school}
          shoeBaseAgility={shoeBaseAgility}
          onAdd={() => addEquipmentRow('earring')}
          onRemove={(id) => removeEquipmentRow('earring', id)}
          onUpdate={(id, patch) => updateEquipmentRow('earring', id, patch)}
        />
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>门派系数</CardTitle>
          <CardDescription>来自 Excel 装备对比页的系数表。</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Table className="min-w-[520px]">
            <TableHeader>
              <TableRow>
                <TableHead>门派</TableHead>
                <TableHead className="text-right">伤害系数</TableHead>
                <TableHead className="text-right">敏捷系数</TableHead>
                <TableHead className="text-right">固伤系数</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EQUIPMENT_SCHOOLS.map((key) => {
                const coeff = SCHOOL_COEFFICIENTS[key];
                return (
                  <TableRow key={key} className={cn(key === school && 'bg-primary/5')}>
                    <TableCell className="font-medium">{equipmentSchoolLabel(key)}</TableCell>
                    <TableCell className="text-right tabular-nums">{coeff.damage}</TableCell>
                    <TableCell className="text-right tabular-nums">{coeff.agility}</TableCell>
                    <TableCell className="text-right tabular-nums">{coeff.fixed}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
