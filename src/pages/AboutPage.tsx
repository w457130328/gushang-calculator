import { Database, Info, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DataDialog } from '@/components/DataDialog';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        icon={Info}
        title="关于与数据说明"
        description="这个工程的目标只有两条：数字和 Excel 对得上，用起来比 Excel 方便。"
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>项目来源</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              计算内核按 <span className="font-medium text-foreground">`固伤6.0.xlsx`</span>{' '}
              的公式实现，覆盖固伤计算、抗性计算、五开固伤、细节提升、宝石提升、装备对比、敏捷套、固伤腰鞋和公式说明。
            </p>
            <p>
              结果用 Excel 重算后的数值做了逐项对照：113 级固伤计算样例、175 级队长样例、五开 175 样例和抗性 9
              行都已纳入自动化测试。应用默认本身是空白模板，不预填 175 数据。
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary">React 19</Badge>
              <Badge variant="secondary">TypeScript</Badge>
              <Badge variant="secondary">Vite</Badge>
              <Badge variant="secondary">Tailwind</Badge>
              <Badge variant="secondary">Vitest</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>准确性说明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">以公式为准：</span>
              xlsx 里的缓存值有几处与公式不一致，因此验收以 Excel 重新计算后的结果为准，而不是文件里的旧缓存。
            </p>
            <p>
              <span className="font-medium text-foreground">已修正的引用：</span>
              抗性计算 C17 原公式引用了 B6（武器伤害）而不是 B3（技能），已按 B3 实现；固伤计算 T19/U19
              的分灵引用疑似互换，已按门派正确系数实现，并用重算结果核对。
            </p>
            <p>
              <span className="font-medium text-foreground">对比页的口径：</span>
              细节提升/宝石提升原表存在硬编码和过期单元格，这里用同一套计算内核做“提升前 → 提升后”的通用差值，保留原表用途但更易核对。
            </p>
            <p>
              如果你希望某个页面严格复刻原表的某处特殊写法，把单元格或截图发我，我按你的口径改。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>数据与隐私</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              所有配置只保存在当前浏览器的 localStorage，没有账号、没有后端、没有统计脚本。换设备或清理浏览器数据后需要重新导入。
            </p>
            <p className="flex items-start gap-2">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              可以在“数据与备份”里导出/导入 JSON；导出的文件由你自己保管。
            </p>
            <DataDialog
              trigger={
                <Button type="button" variant="outline">
                  <Database className="h-4 w-4" />
                  数据与备份
                </Button>
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>使用建议</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p>
              · 先用<span className="font-medium text-foreground">固伤计算</span>
              调好角色，再用抗性/五开/对比页做衍生计算；输入是共用的。
            </p>
            <p>
              · 想看“少秒几个目标会多多少伤害”，切到<span className="font-medium text-foreground">
                从马面开始
              </span>
              ，填主/副秒数。
            </p>
            <p>
              · 五开页固定 5 个槽位；编辑某个槽位时可以用“通用字段应用到全部”批量改等级/敏捷/装备。
            </p>
            <p>
              · 怪物抗性按等级维护：先在<Link to="/monster-config" className="mx-1 text-accent underline-offset-2 hover:underline">
                抗性配置
              </Link>
              页添加等级/怪物并填数值，再把计算页等级调到对应等级，“按怪物选择”就会读取那张表。
            </p>
            <p>
              · 公式细节在<Link to="/formula" className="mx-1 text-accent underline-offset-2 hover:underline">
                固伤公式
              </Link>
              页；有疑问先看那里。
            </p>
            <p className="pt-2 text-xs">版本 0.1.0 · 2026-12-06</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
