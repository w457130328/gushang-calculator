import { ArrowRight, Calculator, Info, Trash2, Users } from 'lucide-react';
import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { NAV_ITEMS } from '@/components/NavItems';
import { StatCard } from '@/components/StatCard';
import { calcTeam } from '@/domain/calc/character';
import { SECT_SHORT_LABELS } from '@/domain/data/sects';
import { useAppStore } from '@/store/useAppStore';
import { formatNumber } from '@/lib/format';
import { teamSlotName } from '@/lib/team';

export function HomePage() {
  const navigate = useNavigate();
  const team = useAppStore((state) => state.team);
  const schemes = useAppStore((state) => state.schemes);
  const loadScheme = useAppStore((state) => state.loadScheme);
  const deleteScheme = useAppStore((state) => state.deleteScheme);
  const teamResult = React.useMemo(() => calcTeam(team), [team]);

  const cards = NAV_ITEMS.slice(1);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-card to-accent/10 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge variant="default">Excel 6.0 逐项对齐</Badge>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            梦幻西游固伤计算器
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            7 种流派实时计算、0–25 抗性表、五开汇总和装备对比。默认空白 113 级模板，改一个数就能看到全套结果。
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/calculator">
                <Calculator className="h-4 w-4" />
                打开固伤计算
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/team">
                <Users className="h-4 w-4" />
                查看五开
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
          <StatCard label="功能页" value="9" hint="外加抗性配置，按等级维护怪物抗性" tone="primary" />
          <StatCard label="流派" value="7" hint="女儿技/暗、地府白/黑、无底洞秒/奶、普陀" tone="accent" />
          <StatCard
            label="数据"
            value="本地"
            hint="无账号、无后端，自动保存在浏览器"
            tone="success"
          />
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">功能入口</h2>
            <p className="text-sm text-muted-foreground">
              九个功能页 + 抗性配置，按 Excel 的用途一一对应。
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((item) => (
            <Link key={item.to} to={item.to} className="group">
              <Card className="h-full transition-colors hover:border-primary/40 hover:bg-primary/[0.03]">
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary group-hover:bg-primary/15">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>最近方案</CardTitle>
              <CardDescription>保存的角色与五开配置会出现在这里。</CardDescription>
            </div>
            <Badge variant="secondary">{schemes.length} 套</Badge>
          </CardHeader>
          <CardContent>
            {schemes.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                还没有保存的方案。在固伤计算页点“保存方案”即可。
              </div>
            ) : (
              <div className="space-y-2">
                {schemes.slice(0, 5).map((scheme) => (
                  <div
                    key={scheme.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/80 px-3 py-2"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 text-left"
                      onClick={() => {
                        loadScheme(scheme.id);
                        navigate('/calculator');
                      }}
                    >
                      <div className="truncate text-sm font-medium">{scheme.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {scheme.character.sect ? SECT_SHORT_LABELS[scheme.character.sect] : ''} ·{' '}
                        {new Date(scheme.updatedAt).toLocaleString('zh-CN')}
                      </div>
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`删除 ${scheme.name}`}
                      onClick={() => deleteScheme(scheme.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>五开概览</CardTitle>
              <CardDescription>当前 5 个角色的最大秒数合计。</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/team">
                详情
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="团队主输出" value={teamResult.mainTotal} tone="primary" />
              <StatCard label="团队备输出" value={teamResult.altTotal} tone="accent" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {teamResult.members.map((member, index) => (
                <Badge key={member.input.name ?? index} variant="secondary">
                  {teamSlotName(member.input.name, index)} ·{' '}
                  {member.configured ? SECT_SHORT_LABELS[member.input.sect] : '未设置'}
                </Badge>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              五开合计按各门派最大秒数计算：主输出 {formatNumber(teamResult.mainTotal)}，备输出{' '}
              {formatNumber(teamResult.altTotal)}。
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-accent/25 bg-accent/[0.04]">
        <CardContent className="flex items-start gap-3 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">准确性说明：</span>
            计算内核按 `固伤6.0.xlsx` 的公式实现，并用 Excel 重算结果做了逐项对照。原表个别单元格存在缓存值或引用笔误，已在
            <Link to="/about" className="mx-1 text-accent underline-offset-2 hover:underline">
              关于页
            </Link>
            记录。
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
