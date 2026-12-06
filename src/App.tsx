import { useEffect } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { AboutPage } from '@/pages/AboutPage';
import { AgilitySetPage } from '@/pages/AgilitySetPage';
import { CalculatorPage } from '@/pages/CalculatorPage';
import { ComparePage } from '@/pages/ComparePage';
import { DetailUpgradePage } from '@/pages/DetailUpgradePage';
import { EquipmentComparePage } from '@/pages/EquipmentComparePage';
import { FormulaPage } from '@/pages/FormulaPage';
import { GemUpgradePage } from '@/pages/GemUpgradePage';
import { HomePage } from '@/pages/HomePage';
import { MonsterConfigPage } from '@/pages/MonsterConfigPage';
import { ResistancePage } from '@/pages/ResistancePage';
import { TeamPage } from '@/pages/TeamPage';
import { WaistShoePage } from '@/pages/WaistShoePage';
import { useAppStore } from '@/store/useAppStore';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-2xl font-semibold">页面不存在</h1>
      <p className="text-sm text-muted-foreground">这个地址没有对应的功能页。</p>
      <Button asChild>
        <Link to="/">回到首页</Link>
      </Button>
    </div>
  );
}

export default function App() {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);

  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="calculator" element={<CalculatorPage />} />
          <Route path="resistance" element={<ResistancePage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="detail" element={<DetailUpgradePage />} />
          <Route path="gem" element={<GemUpgradePage />} />
          <Route path="equipment" element={<EquipmentComparePage />} />
          <Route path="agility" element={<AgilitySetPage />} />
          <Route path="waist-shoes" element={<WaistShoePage />} />
          <Route path="formula" element={<FormulaPage />} />
          <Route path="monster-config" element={<MonsterConfigPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
