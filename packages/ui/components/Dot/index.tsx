import type * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils';

const dotVariants = cva('size-1.5 shrink-0 rounded-full', {
  variants: {
    variant: {
      default: 'bg-muted-foreground/40',
      success: 'bg-success',
      destructive: 'bg-destructive',
      warning: 'bg-accent-amber',
      primary: 'bg-primary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

/**
 * A small colored dot with an optional label. A lightweight visual signal — use
 * for at-a-glance row status (active/inactive), counts, or any enum marker where
 * a filled Badge would be too heavy.
 */
function Dot({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof dotVariants>) {
  return (
    <span
      data-slot="dot"
      className={cn('inline-flex items-center gap-1.5 text-body-small text-foreground', className)}
      {...props}
    >
      <span aria-hidden className={dotVariants({ variant })} />
      {children}
    </span>
  );
}

export { Dot, dotVariants };
