import { useTranslation } from '@booq/i18n';
import { Card } from '@booq/ui';

import type { Project } from '../../types';

interface ProjectMetaProps {
  project: Project;
}

export function ProjectMeta({ project }: ProjectMetaProps) {
  const { t } = useTranslation();

  const items = [
    { label: t('projectDetail.metadata.client'), value: project.client_name },
    { label: t('projectDetail.metadata.target'), value: project.target_name },
    { label: t('projectDetail.metadata.industry'), value: project.industry },
    { label: t('projectDetail.metadata.fteBucket'), value: project.details.fte_bucket },
    { label: t('projectDetail.metadata.revenueBucket'), value: project.details.revenue_bucket },
  ];

  return (
    <Card>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <dt className="text-body-small text-muted-foreground">{item.label}</dt>
            <dd className="text-body-default text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
