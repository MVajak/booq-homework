import { Link } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Button, cn } from '@booq/ui';

interface NotFoundLayoutProps {
  /** Defaults to the generic "page not found" copy. */
  title?: string;
  description?: string;
  className?: string;
}

/** Shared empty-route presenter — used for the global 404 and the unknown-project case. */
export function NotFoundLayout({ title, description, className }: NotFoundLayoutProps) {
  const { t } = useTranslation();
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 px-6 py-24 text-center', className)}>
      <div className="space-y-1">
        <p className="text-foreground text-title-small-bold">{title ?? t('notFound.title')}</p>
        <p className="max-w-sm text-body-small text-muted-foreground">{description ?? t('notFound.description')}</p>
      </div>
      <Button asChild variant="outline" size="sm" iconLeft={<ArrowLeftIcon />}>
        <Link to="/projects">{t('notFound.back')}</Link>
      </Button>
    </div>
  );
}
