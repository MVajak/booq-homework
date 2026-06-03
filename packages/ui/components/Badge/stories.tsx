import { CheckIcon } from '@heroicons/react/24/outline';
import type { Meta, StoryObj } from '@storybook/react';

import { Badge } from './';

const meta = {
  component: Badge,
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="gradient">Gradient</Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    variant: 'success',
    children: (
      <>
        <CheckIcon className="size-3" /> Active
      </>
    ),
  },
};

export const StatusMarkers: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Badge variant="success">Active</Badge>
      <Badge variant="secondary">Archived</Badge>
    </div>
  ),
};

export const AsInteractive: Story = {
  args: {
    asChild: true,
    variant: 'outline',
    children: <button type="button">Clickable</button>,
  },
};
