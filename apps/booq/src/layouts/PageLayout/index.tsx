import type { ReactNode } from 'react';

interface PageLayoutProps {
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned slot (e.g. detail page back-link / actions). */
  actions?: ReactNode;
  children: ReactNode;
}

export function PageLayout({ title, description, actions, children }: PageLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-5 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-foreground text-title-default-bold">{title}</h1>
          {description ? <p className="text-body-small text-muted-foreground">{description}</p> : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>
      {children}
    </div>
  );
}
