import {
  BookOpen,
  Calculator,
  Footprints,
  Gem,
  Home,
  Settings2,
  Shield,
  Shirt,
  Swords,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '首页', description: '总览与快捷入口', icon: Home, end: true },
  { to: '/calculator', label: '固伤计算', description: '单角色 7 流派计算', icon: Calculator },
  { to: '/resistance', label: '抗性计算', description: '0–25 抗性伤害表', icon: Shield },
  { to: '/team', label: '五开固伤', description: '5 个角色与团队合计', icon: Users },
  { to: '/detail', label: '细节提升', description: '改词条前后的差值', icon: TrendingUp },
  { to: '/gem', label: '宝石提升', description: '宝石与符石升级', icon: Gem },
  { to: '/equipment', label: '装备对比', description: '每点固伤的单价', icon: Swords },
  { to: '/agility', label: '敏捷套', description: '三件/五件套对比', icon: Footprints },
  { to: '/waist-shoes', label: '固伤腰鞋', description: '换腰鞋的基础伤害差', icon: Shirt },
  { to: '/formula', label: '固伤公式', description: '公式与系数速查', icon: BookOpen },
  { to: '/monster-config', label: '抗性配置', description: '按等级维护怪物抗性', icon: Settings2 },
];

export const MOBILE_NAV: NavItem[] = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[3],
  { to: '/compare', label: '对比', description: '对比工具入口', icon: Swords },
];

export const COMPARE_ITEMS = [
  NAV_ITEMS[2],
  NAV_ITEMS[4],
  NAV_ITEMS[5],
  NAV_ITEMS[6],
  NAV_ITEMS[7],
  NAV_ITEMS[8],
  NAV_ITEMS[9],
];
