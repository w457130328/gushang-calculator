import { cn } from '@/lib/cn';
import { Input } from './input';
import { Label } from './label';

export interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  className?: string;
  inputClassName?: string;
  disabled?: boolean;
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
  hint,
  className,
  inputClassName,
  disabled,
}: NumberFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <Label>{label}</Label>
        {suffix ? <span className="text-xs text-muted-foreground">{suffix}</span> : null}
      </div>
      <Input
        type="number"
        inputMode="decimal"
        className={inputClassName}
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => {
          const next = event.target.value;
          onChange(next === '' ? 0 : Number(next));
        }}
      />
      {hint ? <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
