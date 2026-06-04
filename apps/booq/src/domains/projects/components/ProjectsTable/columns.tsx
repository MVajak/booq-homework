import { createColumnHelper } from '@tanstack/react-table';
import { ChevronRightIcon } from 'lucide-react';

import type { TFunction } from '@booq/i18n';
import { Badge } from '@booq/ui';

import { projectStatusBadgeVariant } from '../../constants';
import type { Project } from '../../types';
import { memberCount } from '../../utils';

const helper = createColumnHelper<Project>();

/** Column definitions for the projects table. Factory so headers can be translated. */
export function getProjectsColumns(t: TFunction) {
  return [
    helper.accessor('project_name', {
      header: t('projects.columns.project'),
      cell: (info) => (
        <div className="flex items-center gap-2">
          <span className="text-body-default-bold text-foreground">{info.getValue()}</span>
          {info.row.original.status === 'archived' ? (
            <Badge variant={projectStatusBadgeVariant.archived}>{t('projects.status.archived')}</Badge>
          ) : null}
        </div>
      ),
    }),
    helper.accessor('client_name', {
      header: t('projects.columns.client'),
      cell: (info) => info.getValue(),
    }),
    helper.accessor('target_name', {
      header: t('projects.columns.target'),
      cell: (info) => info.getValue(),
    }),
    helper.accessor('industry', {
      header: t('projects.columns.industry'),
      cell: (info) => <Badge variant="secondary">{info.getValue()}</Badge>,
    }),
    helper.accessor((row) => memberCount(row), {
      id: 'members',
      header: () => <div className="text-right">{t('projects.columns.members')}</div>,
      cell: (info) => <div className="text-right font-mono tabular-nums">{info.getValue()}</div>,
    }),
    helper.display({
      id: 'chevron',
      header: () => null,
      cell: () => (
        <ChevronRightIcon className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      ),
    }),
  ];
}
