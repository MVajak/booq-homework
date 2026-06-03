import type { Meta, StoryObj } from '@storybook/react';

import { Badge } from '../Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './';

const meta = {
  component: Table,
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const PROJECTS = [
  { project: 'Project Helios', client: 'Acme Capital', industry: 'Logistics', members: 3 },
  { project: 'Project Atlas', client: 'Bregman Partners', industry: 'Manufacturing', members: 1 },
  { project: 'Project Mercury', client: 'Crest Equity', industry: 'Software', members: 0 },
];

export const Default: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Industry</TableHead>
          <TableHead className="text-right">Members</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {PROJECTS.map((p) => (
          <TableRow key={p.project}>
            <TableCell className="text-body-default-bold">{p.project}</TableCell>
            <TableCell>{p.client}</TableCell>
            <TableCell>
              <Badge variant="secondary">{p.industry}</Badge>
            </TableCell>
            <TableCell className="text-right font-mono tabular-nums">{p.members}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const Empty: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Industry</TableHead>
          <TableHead className="text-right">Members</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
            No projects match
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
