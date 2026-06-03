import type { Meta, StoryObj } from '@storybook/react';

import { Spinner } from './';

const meta = {
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div className="flex items-center gap-3 text-muted-foreground">
      <Spinner />
      <span className="text-body-default">Loading projects…</span>
    </div>
  ),
};
