import type { Meta, StoryObj } from '@storybook/react';

import { Dot } from './';

const meta = {
  component: Dot,
} satisfies Meta<typeof Dot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-2">
      <Dot variant="default">Inactive</Dot>
      <Dot variant="success">Active</Dot>
      <Dot variant="destructive">Failed</Dot>
      <Dot variant="warning">Pending</Dot>
      <Dot variant="primary">Primary</Dot>
    </div>
  ),
};

export const DotOnly: Story = {
  args: {
    variant: 'success',
  },
};
