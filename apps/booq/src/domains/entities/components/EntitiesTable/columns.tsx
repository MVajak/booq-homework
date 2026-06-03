import { createColumnHelper } from '@tanstack/react-table';

import type { useFormat } from '@booq/format';
import type { TFunction } from '@booq/i18n';
import { Badge } from '@booq/ui';

import type { Entity } from '../../types';

type Formatter = ReturnType<typeof useFormat>;

const helper = createColumnHelper<Entity>();

/** Column definitions for the entities table. `fmt` formats the ISO dates via Intl. */
export function getEntitiesColumns(t: TFunction, fmt: Formatter) {
  return [
    helper.accessor('name', {
      header: t('projectDetail.entities.columns.name'),
      cell: (info) => <span className="text-body-default-bold text-foreground">{info.getValue()}</span>,
    }),
    helper.accessor('currency', {
      header: t('projectDetail.entities.columns.currency'),
      cell: (info) => <Badge variant="secondary">{info.getValue()}</Badge>,
    }),
    helper.display({
      id: 'dateRange',
      header: t('projectDetail.entities.columns.dateRange'),
      cell: ({ row }) => (
        <span className="text-muted-foreground tabular-nums">
          {fmt.date(row.original.start_date)} → {fmt.date(row.original.end_date)}
        </span>
      ),
    }),
    helper.accessor('is_active', {
      header: t('projectDetail.entities.columns.status'),
      cell: (info) =>
        info.getValue() ? (
          <Badge variant="success">{t('projectDetail.entities.active')}</Badge>
        ) : (
          <Badge variant="secondary">{t('projectDetail.entities.inactive')}</Badge>
        ),
    }),
  ];
}
