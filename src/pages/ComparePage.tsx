import { ArrowRight, Swords } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { COMPARE_ITEMS } from '@/components/NavItems';

export function ComparePage() {
  return (
    <div>
      <PageHeader
        icon={Swords}
        title="对比工具"
        description="抗性表、提升差值、装备单价、套装和腰鞋对比都在这里。"
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {COMPARE_ITEMS.map((item) => (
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
    </div>
  );
}
