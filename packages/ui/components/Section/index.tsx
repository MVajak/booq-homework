import type { ReactNode } from 'react';

import { cn } from '../../utils';

interface SectionProps {
  title: string;
  /** Right-aligned slot in the section header (e.g. an action button). */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Section({ title, action, className, children }: SectionProps) {
  return (
    <section data-slot="section" className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-foreground text-title-small-bold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
