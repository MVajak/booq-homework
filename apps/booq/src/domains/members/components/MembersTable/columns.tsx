import { createColumnHelper } from '@tanstack/react-table';
import { Trash2Icon } from 'lucide-react';

import type { TFunction } from '@booq/i18n';
import { Badge, Button } from '@booq/ui';

import { roleBadgeVariant } from '../../constants';
import type { Member } from '../../types';

const helper = createColumnHelper<Member>();

interface MembersColumnsOptions {
  /** When provided, renders a trailing delete-action column. */
  onRemove?: (member: Member) => void;
}

/** Column definitions for the members table. Factory so headers can be translated. */
export function getMembersColumns(t: TFunction, options?: MembersColumnsOptions) {
  const onRemove = options?.onRemove;

  const columns = [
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

  if (!onRemove) return columns;

  return [
    ...columns,
    helper.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('projectDetail.members.actions.remove')}</span>,
      cell: (info) => {
        const member = info.row.original;
        return (
          <div className="text-right">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={t('projectDetail.members.actions.remove')}
              // Constant transparent border + color-only transition: the ghost variant's
              // hover:border animates border-width (a layout prop), which reflows and looks janky.
              className="size-8 border border-transparent px-0 text-muted-foreground transition-colors hover:border-border hover:text-destructive"
              iconLeft={<Trash2Icon />}
              onClick={() => onRemove(member)}
            />
          </div>
        );
      },
    }),
  ];
}
