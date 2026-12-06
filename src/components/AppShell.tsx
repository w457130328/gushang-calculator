import { Database, Gem, Info, Menu, ShieldCheck, type LucideIcon } from 'lucide-react';
import * as React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { NAV_ITEMS, MOBILE_NAV } from '@/components/NavItems';
import { DataDialog } from '@/components/DataDialog';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/cn';

function NavRow({
  to,
  label,
  description,
  icon: Icon,
  end,
  onNavigate,
}: {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
  end?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
          isActive
            ? 'bg-primary/12 text-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', isActive && 'text-primary')} />
          <span className="min-w-0">
            <span className="block font-medium leading-tight">{label}</span>
            <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground">
              {description}
            </span>
          </span>
        </>
      )}
    </NavLink>
  );
}

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/80 bg-card/70 backdrop-blur lg:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Gem className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide">固伤 6.0</div>
            <div className="text-[11px] text-muted-foreground">梦幻西游 · 计算器</div>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4 scrollbar-thin">
          {NAV_ITEMS.map((item) => (
            <NavRow key={item.to} {...item} />
          ))}
        </nav>

        <div className="space-y-2 border-t border-border/80 p-3">
          <DataDialog
            trigger={
              <Button variant="outline" className="w-full justify-start gap-2">
                <Database className="h-4 w-4" />
                数据与备份
              </Button>
            }
          />
          <div className="flex items-center justify-between rounded-lg px-1">
            <span className="text-xs text-muted-foreground">主题</span>
            <ThemeToggle />
          </div>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                isActive && 'text-foreground',
              )
            }
          >
            <Info className="h-3.5 w-3.5" />
            关于与数据说明
          </NavLink>
          <p className="flex items-center gap-1.5 px-2 text-[11px] leading-relaxed text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" />
            数据只存本机浏览器
          </p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border/80 bg-background/85 px-4 backdrop-blur lg:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setDrawerOpen(true)}
            aria-label="打开菜单"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <NavLink to="/" className="flex items-center gap-2 text-sm font-semibold">
            <Gem className="h-4 w-4 text-primary" />
            固伤 6.0
          </NavLink>
          <ThemeToggle />
        </header>

        <main className="mx-auto w-full min-w-0 max-w-7xl px-4 py-5 pb-24 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-card/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 py-2.5 text-[11px] transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-muted-foreground"
          >
            <Menu className="h-4 w-4" />
            更多
          </button>
        </div>
      </nav>

      <Dialog open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DialogContent className="left-0 top-0 h-[100dvh] max-h-[100dvh] w-[86vw] max-w-sm -translate-x-0 -translate-y-0 rounded-none rounded-r-2xl p-0">
          <DialogHeader className="border-b border-border/80 p-4 pr-12">
            <DialogTitle className="flex items-center gap-2 text-base">
              <Gem className="h-4 w-4 text-primary" />
              固伤 6.0
            </DialogTitle>
            <DialogDescription>选择功能页</DialogDescription>
          </DialogHeader>
          <div className="h-[calc(100dvh-8rem)] space-y-0.5 overflow-y-auto p-2 scrollbar-thin">
            {NAV_ITEMS.map((item) => (
              <NavRow key={item.to} {...item} onNavigate={() => setDrawerOpen(false)} />
            ))}
            <NavLink
              to="/about"
              onClick={() => setDrawerOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Info className="h-4 w-4" />
              关于与数据说明
            </NavLink>
          </div>
          <div className="flex items-center justify-between border-t border-border/80 p-3">
            <DataDialog
              trigger={
                <Button variant="outline" size="sm" className="gap-2">
                  <Database className="h-4 w-4" />
                  数据与备份
                </Button>
              }
            />
            <ThemeToggle />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
