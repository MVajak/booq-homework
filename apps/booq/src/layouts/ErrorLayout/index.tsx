import { AlertTriangleIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Button, cn } from '@booq/ui';

interface ErrorLayoutProps {
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorLayout({ title, description, retryLabel, onRetry, className }: ErrorLayoutProps) {
  const { t } = useTranslation();
  return (
    <div
      className={cn('flex flex-col items-center justify-center gap-3 px-6 py-16 text-center', className)}
      role="alert"
    >
      <AlertTriangleIcon className="size-6 text-destructive" />
      <div className="space-y-1">
        <p className="text-body-default-bold text-foreground">{title ?? t('general.error.title')}</p>
        <p className="max-w-sm text-body-small text-muted-foreground">
          {description ?? t('general.error.description')}
        </p>
      </div>
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry}>
          {retryLabel ?? t('general.retry')}
        </Button>
      ) : null}
    </div>
  );
}
