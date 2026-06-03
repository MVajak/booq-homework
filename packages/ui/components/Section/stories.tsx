import type { Meta, StoryObj } from '@storybook/react';
import { PlusIcon } from 'lucide-react';

import { Button } from '../Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../Table';
import { Section } from './';

const meta = {
  component: Section,
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

function ExampleTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Sara De Smet</TableCell>
            <TableCell>Owner</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Tom Janssens</TableCell>
            <TableCell>Member</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <Section title="Entities">
      <ExampleTable />
    </Section>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Section
      title="Members"
      action={
        <Button size="sm" iconLeft={<PlusIcon />}>
          Add member
        </Button>
      }
    >
      <ExampleTable />
    </Section>
  ),
};
