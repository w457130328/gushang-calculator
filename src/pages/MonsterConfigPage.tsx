import { Info, Plus, RotateCcw, Settings2, Trash2 } from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { monsterId } from '@/domain/data/monsterConfig';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/cn';

function ResistanceInput({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}) {
  return (
    <Input
      type="number"
      inputMode="decimal"
      className="h-8 w-20 text-right tabular-nums"
      placeholder="未填"
      value={value ?? ''}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => {
        const raw = event.target.value;
        onChange(raw === '' ? undefined : Number(raw));
      }}
    />
  );
}

function InlineTextInput({
  value,
  onCommit,
  placeholder,
  className,
}: {
  value: string;
  onCommit: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <Input
      className={cn('h-8', className)}
      defaultValue={value}
      placeholder={placeholder}
      onBlur={(event) => {
        const next = event.target.value.trim();
        if (!next) {
          event.target.value = value;
          return;
        }
        if (next !== value) onCommit(next);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur();
      }}
    />
  );
}

export function MonsterConfigPage() {
  const config = useAppStore((state) => state.monsterConfig);
  const character = useAppStore((state) => state.character);
  const addMonsterLevel = useAppStore((state) => state.addMonsterLevel);
  const removeMonsterLevel = useAppStore((state) => state.removeMonsterLevel);
  const copyMonsterLevelValues = useAppStore((state) => state.copyMonsterLevelValues);
  const clearMonsterLevel = useAppStore((state) => state.clearMonsterLevel);
  const addMonster = useAppStore((state) => state.addMonster);
  const updateMonster = useAppStore((state) => state.updateMonster);
  const removeMonster = useAppStore((state) => state.removeMonster);
  const setMonsterResistance = useAppStore((state) => state.setMonsterResistance);
  const resetMonsterConfig = useAppStore((state) => state.resetMonsterConfig);

  const levels = React.useMemo(
    () => [...config.levels].sort((a, b) => a.level - b.level),
    [config.levels],
  );
  const [selectedLevel, setSelectedLevel] = React.useState<number | null>(null);
  const activeLevel =
    selectedLevel !== null && levels.some((item) => item.level === selectedLevel)
      ? selectedLevel
      : levels.some((item) => item.level === character.level)
        ? character.level
        : (levels[levels.length - 1]?.level ?? null);
  const active = levels.find((item) => item.level === activeLevel);

  const [addLevelOpen, setAddLevelOpen] = React.useState(false);
  const [newLevel, setNewLevel] = React.useState('');
  const [copyFrom, setCopyFrom] = React.useState('');
  const [levelError, setLevelError] = React.useState('');

  const [addMonsterOpen, setAddMonsterOpen] = React.useState(false);
  const [newGroup, setNewGroup] = React.useState('');
  const [newName, setNewName] = React.useState('');
  const [newNote, setNewNote] = React.useState('');
  const [monsterError, setMonsterError] = React.useState('');

  const filledCount = active
    ? config.monsters.filter((monster) => active.values[monster.id]?.resistance !== undefined)
        .length
    : 0;

  const submitLevel = () => {
    const level = Number(newLevel);
    if (!Number.isInteger(level) || level <= 0 || level > 999) {
      setLevelError('请输入 1–999 的正整数等级');
      return;
    }
    if (levels.some((item) => item.level === level)) {
      setLevelError('这个等级已经存在');
      return;
    }
    addMonsterLevel(level, copyFrom ? Number(copyFrom) : undefined);
    setSelectedLevel(level);
    setAddLevelOpen(false);
    setNewLevel('');
    setCopyFrom('');
    setLevelError('');
  };

  const submitMonster = () => {
    const group = newGroup.trim();
    const name = newName.trim();
    if (!group || !name) {
      setMonsterError('分组和怪物名称都要填');
      return;
    }
    if (config.monsters.some((monster) => monster.id === monsterId(group, name))) {
      setMonsterError('这个分组 + 名称已经存在');
      return;
    }
    addMonster({ group, name, note: newNote.trim() || undefined });
    setAddMonsterOpen(false);
    setNewName('');
    setNewNote('');
    setMonsterError('');
  };

  return (
    <div>
      <PageHeader
        icon={Settings2}
        title="抗性配置"
        description="按人物等级维护怪物抗性。固伤计算、抗性计算和五开页的“按怪物选择”会自动读取当前等级的表；空白表示未录入。"
        actions={
          <>
            <Button type="button" variant="outline" onClick={() => setAddLevelOpen(true)}>
              <Plus className="h-4 w-4" />
              添加等级
            </Button>
            <Button type="button" variant="outline" onClick={() => setAddMonsterOpen(true)}>
              <Plus className="h-4 w-4" />
              添加怪物
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                if (window.confirm('恢复默认的抗性配置？会覆盖你已录入的所有等级和数值。')) {
                  resetMonsterConfig();
                  setSelectedLevel(null);
                }
              }}
            >
              <RotateCcw className="h-4 w-4" />
              恢复默认
            </Button>
          </>
        }
      />

      <Card className="mb-4 border-accent/25 bg-accent/[0.04]">
        <CardContent className="flex items-start gap-3 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p>
              当前人物 <span className="font-medium text-foreground">{character.level} 级</span>
              。默认 113/175 都是空表，不内置怪物种类和抗性数值；先在下面添加怪物，再录入你当前等级的数值。录入后，固伤计算页的“按怪物选择”就会按等级显示。
            </p>
            <p>
              如果你在 113 级，记得先把固伤计算页的等级改成 113，再点上面的“113 级”标签录入；怪物选择读的是计算页当前等级。
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary">等级 {levels.length} 个</Badge>
              <Badge variant="secondary">怪物 {config.monsters.length} 种</Badge>
              <Badge variant="secondary">
                当前等级已填 {filledCount}/{config.monsters.length}
              </Badge>
              <Badge variant="outline">空白 = 未填，选择时禁用</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {levels.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
            <p className="text-sm text-muted-foreground">还没有等级表，先添加一个等级。</p>
            <Button type="button" onClick={() => setAddLevelOpen(true)}>
              <Plus className="h-4 w-4" />
              添加等级
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            {levels.map((item) => {
              const count = config.monsters.filter(
                (monster) => item.values[monster.id]?.resistance !== undefined,
              ).length;
              const selected = item.level === activeLevel;
              return (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => setSelectedLevel(item.level)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-sm transition-colors',
                    selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  {item.level} 级
                  <span className="ml-1.5 text-xs text-muted-foreground">
                    {count}/{config.monsters.length}
                  </span>
                  {item.level === character.level ? (
                    <span className="ml-1 text-xs text-primary">当前</span>
                  ) : null}
                </button>
              );
            })}
            <Button type="button" variant="outline" size="sm" onClick={() => setAddLevelOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              添加等级
            </Button>
          </div>

          {active ? (
            <Card>
              <CardHeader className="flex-row flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle>{active.level} 级抗性表</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    主抗用于“按怪物选择”；副抗只作参考，主副不同时按需要手动调整。
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    key={active.level}
                    defaultValue=""
                    className="h-8 w-40 text-xs"
                    onChange={(event) => {
                      const from = Number(event.target.value);
                      if (from) {
                        copyMonsterLevelValues(from, active.level);
                        event.currentTarget.value = '';
                      }
                    }}
                  >
                    <option value="">从…复制数值</option>
                    {levels
                      .filter((item) => item.level !== active.level)
                      .map((item) => (
                        <option key={item.level} value={item.level}>
                          从 {item.level} 级复制
                        </option>
                      ))}
                  </Select>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (window.confirm(`清空 ${active.level} 级的所有抗性数值？`)) {
                        clearMonsterLevel(active.level);
                      }
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    清空本等级
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      if (window.confirm(`删除 ${active.level} 级整张表？`)) {
                        removeMonsterLevel(active.level);
                        setSelectedLevel(null);
                      }
                    }}
                  >
                    删除此等级
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {config.monsters.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    还没有怪物，先添加怪物种类。
                  </div>
                ) : (
                  <Table className="w-auto min-w-[820px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[120px]">分组</TableHead>
                        <TableHead className="w-[150px]">怪物</TableHead>
                        <TableHead>备注</TableHead>
                        <TableHead className="text-right">主抗</TableHead>
                        <TableHead className="text-right">副抗</TableHead>
                        <TableHead className="w-[50px]" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {config.monsters.map((monster) => {
                        const value = active.values[monster.id] ?? {};
                        return (
                          <TableRow key={monster.id}>
                            <TableCell>
                              <InlineTextInput
                                value={monster.group}
                                className="w-24"
                                onCommit={(group) => updateMonster(monster.id, { group })}
                              />
                            </TableCell>
                            <TableCell>
                              <InlineTextInput
                                value={monster.name}
                                className="w-28"
                                onCommit={(name) => updateMonster(monster.id, { name })}
                              />
                            </TableCell>
                            <TableCell>
                              <Input
                                className="h-8 w-44"
                                value={monster.note ?? ''}
                                placeholder="可选"
                                onChange={(event) =>
                                  updateMonster(monster.id, { note: event.target.value })
                                }
                              />
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end">
                                <ResistanceInput
                                  value={value.resistance}
                                  onChange={(resistance) =>
                                    setMonsterResistance(active.level, monster.id, { resistance })
                                  }
                                />
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end">
                                <ResistanceInput
                                  value={value.subResistance}
                                  onChange={(subResistance) =>
                                    setMonsterResistance(active.level, monster.id, {
                                      subResistance,
                                    })
                                  }
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`删除 ${monster.name}`}
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `删除怪物「${monster.name}」？所有等级里的这项抗性都会被删除。`,
                                    )
                                  ) {
                                    removeMonster(monster.id);
                                  }
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setAddMonsterOpen(true)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    添加怪物
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/calculator">回到固伤计算</Link>
                  </Button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  分组/名称/备注修改后按回车或点空白处生效；修改怪物名称会同步迁移各等级里已有的抗性。
                </p>
              </CardContent>
            </Card>
          ) : null}
        </>
      )}

      <Dialog
        open={addLevelOpen}
        onOpenChange={(open) => {
          setAddLevelOpen(open);
          if (!open) {
            setNewLevel('');
            setCopyFrom('');
            setLevelError('');
          }
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>添加等级</DialogTitle>
            <DialogDescription>
              新增一张空表；可以选一个已有等级复制数值，再在此基础上改。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="new-level">等级</Label>
              <Input
                id="new-level"
                type="number"
                inputMode="numeric"
                value={newLevel}
                placeholder="例如 113"
                onChange={(event) => setNewLevel(event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>复制数值自</Label>
              <Select value={copyFrom} onChange={(event) => setCopyFrom(event.target.value)}>
                <option value="">不复制（空白）</option>
                {levels.map((item) => (
                  <option key={item.level} value={item.level}>
                    复制 {item.level} 级
                  </option>
                ))}
              </Select>
            </div>
            {levelError ? <p className="text-sm text-destructive">{levelError}</p> : null}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setAddLevelOpen(false)}>
              取消
            </Button>
            <Button type="button" onClick={submitLevel}>
              添加
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={addMonsterOpen}
        onOpenChange={(open) => {
          setAddMonsterOpen(open);
          if (!open) {
            setNewGroup('');
            setNewName('');
            setNewNote('');
            setMonsterError('');
          }
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>添加怪物</DialogTitle>
            <DialogDescription>
              怪物列表是全局的；新增后会在每个等级表里出现一行，抗性值需要分别填。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="new-group">分组</Label>
              <Input
                id="new-group"
                value={newGroup}
                placeholder="例如 小鬼"
                onChange={(event) => setNewGroup(event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-name">怪物名称</Label>
              <Input
                id="new-name"
                value={newName}
                placeholder="例如 马面"
                onChange={(event) => setNewName(event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-note">备注</Label>
              <Input
                id="new-note"
                value={newNote}
                placeholder="可选，例如 主怪/小怪"
                onChange={(event) => setNewNote(event.target.value)}
              />
            </div>
            {monsterError ? <p className="text-sm text-destructive">{monsterError}</p> : null}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setAddMonsterOpen(false)}>
              取消
            </Button>
            <Button type="button" onClick={submitMonster}>
              添加
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
