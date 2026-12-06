import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { CharacterResult, Sect } from '@/domain/types';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

export interface ResultTableProps {
  result: CharacterResult;
  highlightSect?: Sect;
  showTargets?: boolean;
}

export function ResultTable({ result, highlightSect, showTargets = true }: ResultTableProps) {
  return (
    <div>
      <Table className="min-w-[480px] [&_td]:px-2 [&_th]:px-2">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[110px]">流派</TableHead>
            {showTargets ? <TableHead className="text-right">最多秒</TableHead> : null}
            <TableHead className="text-right">主秒</TableHead>
            <TableHead className="text-right">副秒</TableHead>
            <TableHead className="text-right">总输出</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {result.schoolList.map((school) => {
            const active = highlightSect === school.sect;
            return (
              <TableRow
                key={school.key}
                className={cn(active && 'bg-primary/5 hover:bg-primary/10', school.error && 'text-destructive')}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={cn('h-1.5 w-1.5 rounded-full', active ? 'bg-primary' : 'bg-border')} />
                    <span className={cn('font-medium', active && 'text-foreground')}>{school.label}</span>
                    {active ? (
                      <Badge variant={school.mode === 'main' ? 'default' : 'accent'} className="ml-1">
                        {school.mode === 'main' ? '主' : '备'}
                      </Badge>
                    ) : null}
                  </div>
                </TableCell>
                {showTargets ? (
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {school.maxTargets}
                  </TableCell>
                ) : null}
                <TableCell className="text-right font-medium tabular-nums">
                  {school.error ? <Badge variant="destructive">{school.error}</Badge> : formatNumber(school.main)}
                </TableCell>
                <TableCell className="text-right tabular-nums text-muted-foreground">
                  {school.error ? <Badge variant="destructive">{school.error}</Badge> : formatNumber(school.sub)}
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums text-accent">
                  {school.error ? <Badge variant="destructive">{school.error}</Badge> : formatNumber(school.total)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        每行按各自目标数计算；“错误”表示实际秒数超过该门派的技能上限。
      </p>
    </div>
  );
}
