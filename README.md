# 固伤计算器 6.0

梦幻西游固伤计算器的 React 前端工程，仿照 `固伤6.0.xlsx` 的 9 个功能页实现。目标是两条：**数字和 Excel 对得上**，**用起来比 Excel 方便**（手机能开、自动保存、即时重算、对比一眼可见）。

## 功能

| 页面 | 路由 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 九宫格快捷入口、最近方案、五开概览 |
| 固伤计算 | `/calculator` | 单角色 7 流派；常规最大秒数 + 从马面开始自定义秒数 |
| 抗性计算 | `/resistance` | 0–25 抗性 × 7 流派主秒/副秒，可导出 CSV |
| 抗性配置 | `/monster-config` | 按等级维护怪物种类与抗性；默认 113/175 空表，不内置怪物和数值 |
| 五开固伤 | `/team` | 固定 5 槽位、主/备流派、团队合计、通用字段批量应用 |
| 细节提升 | `/detail` | 提升前/提升后两份配置，7 流派差值 |
| 宝石提升 | `/gem` | 基础配置 + 宝石/符石升级行 |
| 装备对比 | `/equipment` | 武器/鞋子/戒指/耳饰，每单位价格与“最划算”高亮 |
| 敏捷套 | `/agility` | 18 套三件/五件套敏捷与基础伤害 |
| 固伤腰鞋 | `/waist-shoes` | 换腰带/鞋子/孔装/敏捷套的近似基础伤害差 |
| 固伤公式 | `/formula` | 7 流派公式、分灵/聚伤、阵法、法修速查 |
| 关于 | `/about` | 数据来源、准确性说明、隐私说明 |

## 快速开始

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm test       # 25 个 golden tests
pnpm lint
pnpm build
pnpm preview
```

要求 Node 22+（本项目在 Node 26 上开发）。

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS 4 + shadcn 风格组件（Radix UI）
- Zustand（localStorage 持久化）
- Zod（导入数据校验）
- Vitest + Testing Library
- ESLint + Prettier + pnpm
- GitHub Actions（CI + GitHub Pages 部署）

## 准确性

计算内核按 xlsx 的公式实现，并用 **Excel 重算后的数值** 做逐项对照。已覆盖：

- 113 级固伤计算样例（7 流派）
- 175 级队长样例（7 流派）
- 从马面开始的 1/2 秒样例（7 流派）
- 五开 175 样例 5 人主/备总输出
- 抗性 9、实际秒数 6 的错误分支

详细公式、查表数据和已知源表差异见 [`docs/计算规格与数据字典.md`](docs/计算规格与数据字典.md)。

### 已知源表差异

- 抗性计算 `C17` 原公式引用了 `B6` 而不是 `B3`，本工程按技能等级实现。
- 固伤计算 `T19/U19` 的分灵引用疑似互换，本工程按门派正确下限实现（普陀 0.55、无底洞 0.6）。
- Excel 只给了 **175 级**怪物抗性表；Web 版默认不内置怪物种类和抗性数值，在“抗性配置”页先添加怪物，再按等级（默认 113/175 空表）录入，怪物选择会按计算页当前等级读取。
- 宝石提升/细节提升原表存在硬编码和过期单元格，本工程用同一套内核做通用的“提升前 → 提升后”差值。
- 验收以 Excel 重新计算后的结果为准，不以旧缓存值为准。

## 目录结构

```
src/
  domain/            计算内核（纯 TS，无 React）
    calc/            角色、队伍、抗性、装备、提升、腰鞋
    data/            门派、符石、敏捷套、怪物、宝石、系数
    defaults.ts      空白默认配置与 Excel 对照样例
    schema.ts        Zod 导入校验
    __tests__/       golden tests
  components/        UI 组件（CharacterForm、ResultTable、AppShell 等）
  pages/             9 个功能页 + 对比入口/关于
  store/             Zustand + localStorage
  lib/               工具函数
docs/                计算规格与数据字典
```

## 数据与隐私

- 所有配置只保存在当前浏览器的 `localStorage`，没有账号、后端或统计脚本。
- “数据与备份”支持导出/导入 JSON；换设备时手动迁移。
- 导入会用 Zod 校验，格式不合法会给出字段错误。

## 部署

仓库已包含：

- `.github/workflows/ci.yml`：push/PR 跑 lint、test、build。
- `.github/workflows/deploy.yml`：main 分支构建并发布到 GitHub Pages。

`vite.config.ts` 使用 `base: './'`，构建产物可直接放到任意静态托管。路由使用 `HashRouter`，静态托管无需额外的 404 回退配置。

## 说明

- 赞赏码页不复刻，改为关于页。
- “细节提升/宝石提升”保留原表用途，但不逐格复刻其单元格写法；如果你希望严格对齐某处特殊算法，把单元格或截图发来即可调整。
