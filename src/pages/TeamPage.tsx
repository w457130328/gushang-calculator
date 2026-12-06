import { Copy, PencilLine, Users } from 'lucide-react';
import * as React from 'react';
import { CharacterForm } from '@/components/CharacterForm';
import { PageHeader } from '@/components/PageHeader';
import { StatCard } from '@/components/StatCard';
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
import { Select } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { calcTeam } from '@/domain/calc/character';
import { SECT_LABELS, SECT_SHORT_LABELS } from '@/domain/data/sects';
import type { CharacterInput, TeamMemberResult } from '@/domain/types';
import { useAppStore } from '@/store/useAppStore';
import { formatNumber } from '@/lib/format';

function MemberCard({
  member,
  index,
  onEdit,
}: {
  member: TeamMemberResult;
  index: number;
  onEdit: () => void;
}) {
  const main = member.result.schools[member.result.mainSchool];
  const alt = member.result.altSchool
    ? member.result.schools[member.result.altSchool]
    : undefined;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between gap-2 border-b border-border/60 p-4">
        <div className="min-w-0">
          <CardTitle className="truncate text-sm">
            {member.input.name ?? `队员${index + 1}`}
          </CardTitle>
          <div className="mt-1 flex flex-wrap gap-1">
            <Badge variant="secondary">{SECT_SHORT_LABELS[member.input.sect]}</Badge>
            <Badge variant="outline">{member.input.level} 级</Badge>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          <PencilLine className="h-3.5 w-3.5" />
          编辑
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 p-4">
        <div>
          <div className="text-xs text-muted-foreground">主流派 · {main.label}</div>
          <div className="mt-1 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-[11px] text-muted-foreground">主秒</div>
              <div className="font-semibold tabular-nums">{formatNumber(main.main)}</div>
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground">副秒</div>
              <div className="font-semibold tabular-nums">{formatNumber(main.sub)}</div>
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground">总输出</div>
              <div className="font-semibold tabular-nums text-accent">
                {formatNumber(main.total)}
              </div>
            </div>
          </div>
        </div>
        {alt ? (
          <div className="border-t border-border/60 pt-3">
            <div className="text-xs text-muted-foreground">备用流派 · {alt.label}</div>
            <div className="mt-1 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[11px] text-muted-foreground">主秒</div>
                <div className="font-semibold tabular-nums">{formatNumber(alt.main)}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground">副秒</div>
                <div className="font-semibold tabular-nums">{formatNumber(alt.sub)}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground">总输出</div>
                <div className="font-semibold tabular-nums text-accent">
                  {formatNumber(alt.total)}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="border-t border-border/60 pt-3 text-xs text-muted-foreground">
            该门派没有备用流派。
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function TeamEditDialog({
  index,
  onClose,
}: {
  index: number;
  onClose: () => void;
}) {
  const team = useAppStore((state) => state.team);
  const setTeamMember = useAppStore((state) => state.setTeamMember);
  const copyTeamMember = useAppStore((state) => state.copyTeamMember);
  const applyToTeam = useAppStore((state) => state.applyToTeam);
  const member = team[index] as CharacterInput | undefined;
  const [copyTarget, setCopyTarget] = React.useState('');

  if (!member) return null;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>编辑 {member.name ?? `队员${index + 1}`}</DialogTitle>
          <DialogDescription>
            只改这个槽位。可以把通用字段应用到全部，或把整套配置复制到其他槽位。
          </DialogDescription>
        </DialogHeader>

        <CharacterForm
          value={member}
          onChange={(next) => setTeamMember(index, next)}
          compact
          showName
        />

        <DialogFooter className="justify-between gap-3 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                applyToTeam({
                  level: member.level,
                  skill: member.skill,
                  agility: member.agility,
                  weaponDamage: member.weaponDamage,
                  otherDamage: member.otherDamage,
                  fixedDamage: member.fixedDamage,
                  runeCombo: member.runeCombo,
                  formation: member.formation,
                  fixedRunes: member.fixedRunes,
                  magicTraining: member.magicTraining,
                  shenmu: member.shenmu,
                  guildTreasure: member.guildTreasure,
                  monsterResistance: member.monsterResistance,
                  otherDamageParts: member.otherDamageParts,
                  fixedDamageParts: member.fixedDamageParts,
                })
              }
            >
              <Copy className="h-3.5 w-3.5" />
              通用字段应用到全部
            </Button>
            <Select
              value={copyTarget}
              className="h-8 w-auto text-xs"
              onChange={(event) => {
                const target = Number(event.target.value);
                if (Number.isInteger(target) && target !== index) {
                  copyTeamMember(index, target);
                }
                setCopyTarget('');
              }}
            >
              <option value="">复制到…</option>
              {team.map((item, itemIndex) =>
                itemIndex === index ? null : (
                  <option key={itemIndex} value={itemIndex}>
                    {item.name ?? `队员${itemIndex + 1}`}
                  </option>
                ),
              )}
            </Select>
          </div>
          <Button type="button" onClick={onClose}>
            完成
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TeamPage() {
  const team = useAppStore((state) => state.team);
  const teamResult = React.useMemo(() => calcTeam(team), [team]);
  const [editing, setEditing] = React.useState<number | null>(null);

  const sectCount = new Set(team.map((member) => member.sect)).size;

  return (
    <div>
      <PageHeader
        icon={Users}
        title="五开固伤"
        description="固定 5 个槽位：队长 + 队员1–4。每个槽位独立配置门派和输入，汇总表同时显示主流派与备用流派的输出。"
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="团队主输出" value={teamResult.mainTotal} tone="primary" hint="5 人主流派总输出合计" />
        <StatCard label="团队备输出" value={teamResult.altTotal} tone="accent" hint="备用流派合计" />
        <StatCard label="成员" value={team.length} hint="固定 5 个槽位" />
        <StatCard label="门派数" value={sectCount} hint="当前队伍覆盖的门派" />
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {teamResult.members.map((member, index) => (
          <MemberCard
            key={member.input.name ?? index}
            member={member}
            index={index}
            onEdit={() => setEditing(index)}
          />
        ))}
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>五开汇总</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table className="min-w-[1000px]">
            <TableHeader>
              <TableRow>
                <TableHead>角色</TableHead>
                <TableHead>门派</TableHead>
                <TableHead>主流派</TableHead>
                <TableHead className="text-right">主秒</TableHead>
                <TableHead className="text-right">副秒</TableHead>
                <TableHead className="text-right">总输出</TableHead>
                <TableHead>备用流派</TableHead>
                <TableHead className="text-right">主秒</TableHead>
                <TableHead className="text-right">副秒</TableHead>
                <TableHead className="text-right">总输出</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamResult.members.map((member, index) => {
                const main = member.result.schools[member.result.mainSchool];
                const alt = member.result.altSchool
                  ? member.result.schools[member.result.altSchool]
                  : undefined;
                return (
                  <TableRow key={member.input.name ?? index}>
                    <TableCell className="font-medium">
                      {member.input.name ?? `队员${index + 1}`}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {SECT_LABELS[member.input.sect]}
                    </TableCell>
                    <TableCell>{main.label}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(main.main)}</TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatNumber(main.sub)}
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums text-accent">
                      {formatNumber(main.total)}
                    </TableCell>
                    <TableCell>{alt?.label ?? '—'}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(alt?.main)}</TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {formatNumber(alt?.sub)}
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums text-accent">
                      {formatNumber(alt?.total)}
                    </TableCell>
                  </TableRow>
                );
              })}
              <TableRow className="bg-muted/40 font-semibold">
                <TableCell colSpan={3}>团队合计</TableCell>
                <TableCell />
                <TableCell />
                <TableCell className="text-right tabular-nums text-accent">
                  {formatNumber(teamResult.mainTotal)}
                </TableCell>
                <TableCell />
                <TableCell />
                <TableCell />
                <TableCell className="text-right tabular-nums text-accent">
                  {formatNumber(teamResult.altTotal)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            五开按各角色最大秒数计算；需要自定义实际秒数时，用固伤计算页的“从马面开始”。
          </p>
        </CardContent>
      </Card>

      {editing !== null ? <TeamEditDialog index={editing} onClose={() => setEditing(null)} /> : null}
    </div>
  );
}
