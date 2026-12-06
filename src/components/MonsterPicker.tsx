import { MONSTERS, MONSTER_GROUPS } from '@/domain/data/monsters';
import { Select } from '@/components/ui/select';
import * as React from 'react';

export interface MonsterPickerProps {
  onPick: (resistance: number) => void;
  className?: string;
}

export function MonsterPicker({ onPick, className }: MonsterPickerProps) {
  const [selected, setSelected] = React.useState('');

  return (
    <div className={className}>
      <Select
        value={selected}
        aria-label="按怪物选择抗性"
        onChange={(event) => {
          const key = event.target.value;
          setSelected(key);
          const monster = MONSTERS.find((item) => `${item.group}|${item.name}` === key);
          if (monster?.resistance !== undefined) {
            onPick(monster.resistance);
          }
        }}
      >
        <option value="">按怪物选择抗性…</option>
        {MONSTER_GROUPS.map((group) => (
          <optgroup key={group} label={group}>
            {MONSTERS.filter((monster) => monster.group === group).map((monster) => {
              const value = `${monster.group}|${monster.name}`;
              const label =
                monster.resistance === undefined
                  ? `${monster.name}（抗性不明）`
                  : `${monster.name}（${monster.resistance}${monster.subResistance !== undefined ? ` / 副 ${monster.subResistance}` : ''}）`;
              return (
                <option
                  key={value}
                  value={value}
                  disabled={monster.resistance === undefined}
                  title={monster.note}
                >
                  {label}
                </option>
              );
            })}
          </optgroup>
        ))}
      </Select>
    </div>
  );
}
