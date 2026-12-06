import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { CharacterResult, SchoolResult } from '@/domain/types';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/cn';

function SchoolCard({ school, tone }: { school: SchoolResult; tone: 'primary' | 'accent' }) {
  return (
    <Card className={cn('overflow-hidden', tone === 'primary' ? 'border-primary/40' : 'border-accent/30')}>
      <div className="flex items-center justify-between gap-2 border-b border-border/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className={cn('h-2 w-2 rounded-full', tone === 'primary' ? 'bg-primary' : 'bg-accent')} />
          <span className="text-sm font-semibold">{school.label}</span>
        </div>
        <Badge variant={tone === 'primary' ? 'default' : 'accent'}>
          {tone === 'primary' ? '主流派' : '备用'}
        </Badge>
      </div>
      {school.error ? (
        <div className="px-4 py-4 text-sm text-destructive">{school.error}：秒数超过上限</div>
      ) : (
        <div className="grid grid-cols-3 divide-x divide-border/60">
          <div className="px-3 py-3 text-center">
            <div className="text-[11px] text-muted-foreground">主秒</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums">{formatNumber(school.main)}</div>
          </div>
          <div className="px-3 py-3 text-center">
            <div className="text-[11px] text-muted-foreground">副秒</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums">{formatNumber(school.sub)}</div>
          </div>
          <div className="px-3 py-3 text-center">
            <div className="text-[11px] text-muted-foreground">总输出</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
              {formatNumber(school.total)}
            </div>
          </div>
        </div>
      )}
      <div className="border-t border-border/60 px-4 py-1.5 text-[11px] text-muted-foreground">
        最多秒 {school.maxTargets} · 当前按 {school.targets} 个目标
      </div>
    </Card>
  );
}

export function ResultSummary({ result }: { result: CharacterResult }) {
  const main = result.schools[result.mainSchool];
  const alt = result.altSchool ? result.schools[result.altSchool] : undefined;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <SchoolCard school={main} tone="primary" />
      {alt ? <SchoolCard school={alt} tone="accent" /> : null}
    </div>
  );
}
