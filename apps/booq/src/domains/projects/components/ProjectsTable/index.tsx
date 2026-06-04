import { type KeyboardEvent, useMemo } from 'react';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { SearchXIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@booq/ui';

import type { Project } from '../../types';
import { getProjectsColumns } from './columns';

interface ProjectsTableProps {
  data: Project[];
  onRowClick?: (project: Project) => void;
  emptyMessage?: string;
}

export function ProjectsTable({ data, onRowClick, emptyMessage }: ProjectsTableProps) {
  const { t } = useTranslation();

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, project: Project): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick?.(project);
    }
  };

  const columns = useMemo(() => getProjectsColumns(t), [t]);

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
            <TableRow
              key={row.id}
              className="group cursor-pointer"
              tabIndex={0}
              onClick={() => onRowClick?.(row.original)}
              onKeyDown={(event) => handleRowKeyDown(event, row.original)}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-28 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <SearchXIcon className="size-5" />
                <span className="text-body-small">{emptyMessage ?? t('projects.empty.title')}</span>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
