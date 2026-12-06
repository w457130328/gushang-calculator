import { Link } from 'react-router-dom';
import { Select } from '@/components/ui/select';
import { getMonsterLevel } from '@/domain/data/monsterConfig';
import { useAppStore } from '@/store/useAppStore';

export interface MonsterPickerProps {
  level: number;
  onPick: (resistance: number) => void;
  className?: string;
}

export function MonsterPicker({ level, onPick, className }: MonsterPickerProps) {
  const config = useAppStore((state) => state.monsterConfig);
  const levelTable = getMonsterLevel(config, level);
  const groups = [...new Set(config.monsters.map((monster) => monster.group))];

  if (config.monsters.length === 0) {
    return (
      <div className={className}>
        <Select disabled aria-label="按怪物选择抗性">
          <option>还没有怪物种类</option>
        </Select>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          去{' '}
          <Link to="/monster-config" className="text-accent underline-offset-2 hover:underline">
            抗性配置
          </Link>{' '}
          添加怪物和抗性。
        </p>
      </div>
    );
  }

  if (!levelTable) {
    return (
      <div className={className}>
        <Select disabled aria-label="按怪物选择抗性">
          <option>该等级还没有抗性表</option>
        </Select>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          去{' '}
          <Link to="/monster-config" className="text-accent underline-offset-2 hover:underline">
            抗性配置
          </Link>{' '}
          添加 {level} 级并录入数值。
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <Select
        key={level}
        defaultValue=""
        aria-label="按怪物选择抗性"
        onChange={(event) => {
          const monster = config.monsters.find((item) => item.id === event.target.value);
          if (!monster) return;
          const value = levelTable.values[monster.id];
          if (value?.resistance !== undefined) {
            onPick(value.resistance);
          }
        }}
      >
        <option value="">按怪物选择抗性…</option>
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {config.monsters
              .filter((monster) => monster.group === group)
              .map((monster) => {
                const value = levelTable.values[monster.id];
                const resistance = value?.resistance;
                const label =
                  resistance === undefined
                    ? `${monster.name}（未填）`
                    : `${monster.name}（${resistance}${value?.subResistance !== undefined ? ` / 副 ${value.subResistance}` : ''}）`;
                return (
                  <option
                    key={monster.id}
                    value={monster.id}
                    disabled={resistance === undefined}
                    title={monster.note}
                  >
                    {label}
                  </option>
                );
              })}
          </optgroup>
        ))}
      </Select>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        当前 {level} 级表 ·{' '}
        <Link to="/monster-config" className="text-accent underline-offset-2 hover:underline">
          维护抗性
        </Link>
      </p>
    </div>
  );
}
