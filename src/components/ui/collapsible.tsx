import { ChevronDown } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/cn';

export interface CollapsibleProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  summaryClassName?: string;
}

export function Collapsible({
  title,
  children,
  defaultOpen = false,
  className,
  summaryClassName,
}: CollapsibleProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <details
      className={cn('group rounded-lg border border-border/80 bg-muted/25', className)}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        className={cn(
          'flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden',
          summaryClassName,
        )}
      >
        <span>{title}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-border/70 px-3 py-3">{children}</div>
    </details>
  );
}
