import { useMemo } from 'react';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { UsersIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@booq/ui';

import type { Member } from '../../types';
import { getMembersColumns } from './columns';

interface MembersTableProps {
  data: Member[];
  /** When provided, each row gets a delete-action column. */
  onRemove?: (member: Member) => void;
}

export function MembersTable({ data, onRemove }: MembersTableProps) {
  const { t } = useTranslation();
  const columns = useMemo(() => getMembersColumns(t, { onRemove }), [t, onRemove]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-28 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <UsersIcon className="size-5" />
                <span className="text-body-small">{t('projectDetail.members.empty')}</span>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
