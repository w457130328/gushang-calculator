import { ArrowLeftRight, Shirt } from 'lucide-react';
import * as React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NumberField } from '@/components/ui/number-field';
import { Select } from '@/components/ui/select';
import {
  calcWaistShoe,
  type HoleType,
  HOLE_LABELS,
  type WaistShoeOption,
  type WaistShoeValue,
} from '@/domain/calc/waistShoe';
import { AGILITY_SETS } from '@/domain/data/agilitySets';
import {
  EQUIPMENT_SCHOOLS,
  equipmentSchoolLabel,
} from '@/domain/data/coefficients';
import { getSchool } from '@/domain/data/sects';
import type { SchoolKey } from '@/domain/types';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

interface PairState {
  current: WaistShoeOption;
  next: WaistShoeOption;
}

function OptionForm({
  title,
  option,
  onChange,
}: {
  title: string;
  option: WaistShoeOption;
  onChange: (next: WaistShoeOption) => void;
}) {
  const update = (patch: Partial<WaistShoeOption>) => onChange({ ...option, ...patch });

  return (
    <div className="space-y-3 rounded-lg border border-border/80 p-3">
      <div className="text-sm font-medium">{title}</div>
      <div className="grid grid-cols-2 gap-3">
        <NumberField
          label="固伤增加"
          value={option.fixedIncrease}
          onChange={(fixedIncrease) => update({ fixedIncrease })}
          hint="装备上的固伤"
        />
        <NumberField
          label="装备敏捷"
          value={option.directAgility}
          onChange={(directAgility) => update({ directAgility })}
          hint="鞋子填鞋子敏捷；腰带通常 0"
        />
        <div className="space-y-1.5">
          <span className="text-sm font-medium">孔装</span>
          <Select
            value={option.hole}
            onChange={(event) => update({ hole: event.target.value as HoleType })}
          >
            {(Object.keys(HOLE_LABELS) as HoleType[]).map((hole) => (
              <option key={hole} value={hole}>
                {HOLE_LABELS[hole]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1.5">
          <span className="text-sm font-medium">敏捷套</span>
          <Select
            value={option.agilitySet}
            onChange={(event) => update({ agilitySet: event.target.value })}
          >
            <option value="无">无</option>
            {AGILITY_SETS.map((set) => (
              <option key={set.name} value={set.name}>
                {set.name}
              </option>
            ))}
          </Select>
        </div>
        {option.agilitySet !== '无' ? (
          <div className="col-span-2 space-y-1.5">
            <span className="text-sm font-medium">套装件数</span>
            <Select
              value={String(option.pieces)}
              onChange={(event) => update({ pieces: Number(event.target.value) as 3 | 5 })}
            >
              <option value="3">三件套</option>
              <option value="5">五件套</option>
            </Select>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Breakdown({ value }: { value: WaistShoeValue }) {
  return (
    <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/35 p-3 text-xs">
      <div className="text-muted-foreground">固伤部分</div>
      <div className="text-right tabular-nums">{formatNumber(value.fixedPart)}</div>
      <div className="text-muted-foreground">敏捷部分</div>
      <div className="text-right tabular-nums">{formatNumber(value.agilityPart)}</div>
      <div className="text-muted-foreground">孔装部分</div>
      <div className="text-right tabular-nums">{formatNumber(value.runePart)}</div>
      <div className="border-t border-border/70 pt-2 font-medium">合计</div>
      <div className="border-t border-border/70 pt-2 text-right font-semibold tabular-nums text-accent">
        {formatNumber(value.total)}
      </div>
    </div>
  );
}

function WaistShoeCard({
  title,
  description,
  pair,
  onChange,
  level,
  sect,
  school,
}: {
  title: string;
  description: string;
  pair: PairState;
  onChange: (next: PairState) => void;
  level: number;
  sect: ReturnType<typeof getSchool>['sect'];
  school: SchoolKey;
}) {
  const current = calcWaistShoe(level, sect, school, pair.current);
  const next = calcWaistShoe(level, sect, school, pair.next);
  const delta = next.total - current.total;

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>{title}</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <Badge variant={delta > 0 ? 'success' : delta < 0 ? 'destructive' : 'secondary'}>
          差值 {delta > 0 ? '+' : ''}
          {formatNumber(delta)}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <OptionForm
              title="替换前"
              option={pair.current}
              onChange={(option) => onChange({ ...pair, current: option })}
            />
            <Breakdown value={current} />
          </div>
          <div className="space-y-3">
            <OptionForm
              title="替换后"
              option={pair.next}
              onChange={(option) => onChange({ ...pair, next: option })}
            />
            <Breakdown value={next} />
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange({ current: pair.next, next: pair.current })}
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          交换前后
        </Button>
      </CardContent>
    </Card>
  );
}

const DEFAULT_BELT: PairState = {
  current: { fixedIncrease: 100, hole: 'four', agilitySet: '修罗傀儡妖', pieces: 3, directAgility: 0 },
  next: { fixedIncrease: 100, hole: 'four', agilitySet: '无', pieces: 3, directAgility: 0 },
};

const DEFAULT_SHOE: PairState = {
  current: { fixedIncrease: 100, hole: 'four', agilitySet: '修罗傀儡妖', pieces: 3, directAgility: 50 },
  next: { fixedIncrease: 100, hole: 'four', agilitySet: '无', pieces: 3, directAgility: 50 },
};

export function WaistShoePage() {
  const [level, setLevel] = React.useState(113);
  const [school, setSchool] = React.useState<SchoolKey>('putuo');
  const [belt, setBelt] = React.useState<PairState>(DEFAULT_BELT);
  const [shoe, setShoe] = React.useState<PairState>(DEFAULT_SHOE);
  const sect = getSchool(school).sect;

  return (
    <div>
      <PageHeader
        icon={Shirt}
        title="固伤腰鞋"
        description="比较换腰带/鞋子、换孔装、换敏捷套带来的基础伤害变化。数值是近似口径，最终以固伤计算页为准。"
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
            <p className="text-xs text-muted-foreground">孔装按 {equipmentSchoolLabel(school)} 的系数</p>
          </div>
          <div className="sm:col-span-2">
            <div className="rounded-lg bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
              孔装部分按门派孔装系数计算；敏捷套按三件/五件套换算；固伤增加按门派固伤系数折算。默认是 Excel 腰鞋示例的“三件套 → 无套装”对比。
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <WaistShoeCard
          title="固伤腰带"
          description="换腰带、孔装或敏捷套时，基础伤害怎么变。"
          pair={belt}
          onChange={setBelt}
          level={level}
          sect={sect}
          school={school}
        />
        <WaistShoeCard
          title="固伤鞋子"
          description="鞋子自带敏捷，默认填 50；换鞋时直接改装备敏捷。"
          pair={shoe}
          onChange={setShoe}
          level={level}
          sect={sect}
          school={school}
        />
      </div>

      <p className={cn('mt-4 text-xs leading-relaxed text-muted-foreground')}>
        说明：这里只算“基础伤害”的近似变化，不包含法修、阵法、分灵等后续倍率；要得到最终主秒/副秒，请把变化后的属性填回固伤计算页。
      </p>
    </div>
  );
}
