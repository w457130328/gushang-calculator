import { Calculator, RotateCcw, Sparkles } from 'lucide-react';
import * as React from 'react';
import { CharacterForm } from '@/components/CharacterForm';
import { PageHeader } from '@/components/PageHeader';
import { ResultSummary } from '@/components/ResultSummary';
import { ResultTable } from '@/components/ResultTable';
import { SaveSchemeButton } from '@/components/SaveSchemeButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NumberField } from '@/components/ui/number-field';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { calcCharacter, calcCharacterWithTargets, isBlankCharacter } from '@/domain/calc/character';
import { getSchool, schoolsForSect, SECT_LABELS } from '@/domain/data/sects';
import {
  DEFAULT_ALT_TARGETS,
  DEFAULT_MAIN_TARGETS,
  EXCEL_SAMPLE_CHARACTER,
} from '@/domain/defaults';
import { useAppStore } from '@/store/useAppStore';

type TargetMode = 'max' | 'custom';

export function CalculatorPage() {
  const character = useAppStore((state) => state.character);
  const setCharacter = useAppStore((state) => state.setCharacter);
  const resetCharacter = useAppStore((state) => state.resetCharacter);
  const [mode, setMode] = React.useState<TargetMode>('max');
  const [mainTargets, setMainTargets] = React.useState(DEFAULT_MAIN_TARGETS);
  const [altTargets, setAltTargets] = React.useState(DEFAULT_ALT_TARGETS);

  const normalResult = React.useMemo(() => calcCharacter(character), [character]);
  const customResult = React.useMemo(
    () => calcCharacterWithTargets(character, mainTargets, altTargets),
    [character, mainTargets, altTargets],
  );
  const activeResult = mode === 'custom' ? customResult : normalResult;
  const selected = schoolsForSect(character.sect);

  const setMaxTargets = () => {
    setMainTargets(getSchool(selected.main).maxTargets(character.skill));
    setAltTargets(
      selected.alt ? getSchool(selected.alt).maxTargets(character.skill) : DEFAULT_ALT_TARGETS,
    );
  };

  return (
    <div>
      <PageHeader
        icon={Calculator}
        title="固伤计算"
        description="一套输入，实时算出 7 种流派的主秒、副秒与总输出。默认空白 113 级模板，可直接改数或用“载入 Excel 样例”核对。"
        actions={
          <>
            <SaveSchemeButton />
            <Button
              type="button"
              variant="outline"
              onClick={() => setCharacter(EXCEL_SAMPLE_CHARACTER)}
            >
              <Sparkles className="h-4 w-4" />
              载入 Excel 样例
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                if (window.confirm('恢复为空白默认配置？')) resetCharacter();
              }}
            >
              <RotateCcw className="h-4 w-4" />
              重置
            </Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_520px]">
        <Card className="min-w-0">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              角色配置
              <Badge variant="secondary">{SECT_LABELS[character.sect]}</Badge>
            </CardTitle>
            <span className="text-xs text-muted-foreground">改动即时重算</span>
          </CardHeader>
          <CardContent>
            <CharacterForm value={character} onChange={setCharacter} />
          </CardContent>
        </Card>

        <div className="min-w-0 space-y-4 xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:self-start xl:overflow-y-auto xl:pb-2 xl:pr-1 scrollbar-thin">
          {isBlankCharacter(character) ? (
            <Card className="border-dashed">
              <CardContent className="space-y-2 p-6 text-center text-sm leading-relaxed text-muted-foreground">
                <p className="font-medium text-foreground">当前是空白 113 级模板</p>
                <p>填写左侧的等级、技能、敏捷和装备后，这里会显示 7 流派结果。</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setCharacter(EXCEL_SAMPLE_CHARACTER)}
                >
                  载入 Excel 样例看看
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <ResultSummary result={activeResult} />

              <Card>
                <CardContent className="p-4">
                  <Tabs value={mode} onValueChange={(value) => setMode(value as TargetMode)}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="max">常规（最大秒数）</TabsTrigger>
                      <TabsTrigger value="custom">从马面开始</TabsTrigger>
                    </TabsList>
                    <TabsContent value="max">
                      <ResultTable result={normalResult} highlightSect={character.sect} />
                    </TabsContent>
                    <TabsContent value="custom">
                      <div className="mb-3 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <NumberField
                            label="主秒数"
                            value={mainTargets}
                            onChange={setMainTargets}
                            min={1}
                            hint="主流派（技/白/秒/普陀）"
                          />
                          <NumberField
                            label="副秒数"
                            value={altTargets}
                            onChange={setAltTargets}
                            min={1}
                            hint="备用流派（暗/黑/奶）"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setMainTargets(1);
                              setAltTargets(2);
                            }}
                          >
                            1 / 2
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setMainTargets(2);
                              setAltTargets(3);
                            }}
                          >
                            2 / 3
                          </Button>
                          <Button type="button" variant="outline" size="sm" onClick={setMaxTargets}>
                            按最大秒数
                          </Button>
                        </div>
                      </div>
                      <ResultTable result={customResult} highlightSect={character.sect} />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </>
          )}

          <Card className="border-border/70 bg-muted/30">
            <CardContent className="space-y-2 p-4 text-xs leading-relaxed text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">对照口径：</span>
                “常规”对应 Excel 的 7 流派总表；“从马面开始”对应原表 K4/K10
                的实际秒数，主秒数用于主流派，副秒数用于备用流派。
              </p>
              <p>
                出现<span className="font-medium text-destructive"> 错误 </span>
                表示实际秒数超过该门派技能上限；例如 113 级、125 技能时无底洞最多 4 个目标。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
