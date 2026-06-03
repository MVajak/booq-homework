import { useTranslation } from '@booq/i18n';
import { cn, Spinner } from '@booq/ui';

interface LoadingLayoutProps {
  label?: string;
  className?: string;
}

export function LoadingLayout({ label, className }: LoadingLayoutProps) {
  const { t } = useTranslation();
  return (
    <div
      className={cn('flex items-center justify-center gap-3 px-6 py-16 text-muted-foreground', className)}
      role="status"
    >
      <Spinner />
      <span className="text-body-default">{label ?? t('general.loading')}</span>
    </div>
  );
}
