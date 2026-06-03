import { createColumnHelper } from '@tanstack/react-table';

import type { TFunction } from '@booq/i18n';
import { Badge } from '@booq/ui';

import { roleBadgeVariant } from '../../constants';
import type { Member } from '../../types';

const helper = createColumnHelper<Member>();

/** Column definitions for the members table. Factory so headers can be translated. */
export function getMembersColumns(t: TFunction) {
  return [
    helper.accessor('name', {
      header: t('projectDetail.members.columns.name'),
      cell: (info) => <span className="text-body-default-bold text-foreground">{info.getValue()}</span>,
    }),
    helper.accessor('role', {
      header: t('projectDetail.members.columns.role'),
      cell: (info) => (
        <Badge variant={roleBadgeVariant[info.getValue()]}>
          {t(`addMember.roles.${info.getValue().toLowerCase()}`)}
        </Badge>
      ),
    }),
  ];
}
