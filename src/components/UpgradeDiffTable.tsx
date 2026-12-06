import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { UpgradeDiff } from '@/domain/calc/upgrades';
import { formatDelta, formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

function DeltaText({ value }: { value: number }) {
  return (
    <span
      className={cn(
        'font-semibold tabular-nums',
        value > 0 && 'text-success',
        value < 0 && 'text-destructive',
        value === 0 && 'text-muted-foreground',
      )}
    >
      {formatDelta(value)}
    </span>
  );
}

export function UpgradeDiffTable({ diff }: { diff: UpgradeDiff }) {
  return (
    <div>
      <Table className="min-w-[900px]">
        <TableHeader>
          <TableRow>
            <TableHead>流派</TableHead>
            <TableHead className="text-right">主秒（前 → 后）</TableHead>
            <TableHead className="text-right">Δ主秒</TableHead>
            <TableHead className="text-right">副秒（前 → 后）</TableHead>
            <TableHead className="text-right">Δ副秒</TableHead>
            <TableHead className="text-right">总输出（前 → 后）</TableHead>
            <TableHead className="text-right">Δ总输出</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {diff.schools.map((school) => (
            <TableRow key={school.key}>
              <TableCell className="font-medium">{school.label}</TableCell>
              <TableCell className="text-right tabular-nums text-muted-foreground">
                {formatNumber(school.before.main)} → {formatNumber(school.after.main)}
              </TableCell>
              <TableCell className="text-right">
                <DeltaText value={school.mainDelta} />
              </TableCell>
              <TableCell className="text-right tabular-nums text-muted-foreground">
                {formatNumber(school.before.sub)} → {formatNumber(school.after.sub)}
              </TableCell>
              <TableCell className="text-right">
                <DeltaText value={school.subDelta} />
              </TableCell>
              <TableCell className="text-right tabular-nums text-muted-foreground">
                {formatNumber(school.before.total)} → {formatNumber(school.after.total)}
              </TableCell>
              <TableCell className="text-right">
                <DeltaText value={school.totalDelta} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-muted-foreground">字段变化：</span>
        {diff.statDeltas.length === 0 ? (
          <Badge variant="secondary">暂无变化</Badge>
        ) : (
          diff.statDeltas.map((item) => (
            <Badge key={item.stat} variant={item.delta > 0 ? 'success' : 'destructive'}>
              {item.label} {formatDelta(item.delta)}
            </Badge>
          ))
        )}
      </div>
    </div>
  );
}
