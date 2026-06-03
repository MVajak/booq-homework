import type { Meta, StoryObj } from '@storybook/react';

import { Input } from './';

const meta = {
  component: Input,
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Search by project or client…',
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: 'Project Helios',
  },
};

export const WithError: Story = {
  args: {
    placeholder: 'name@company.com',
    'aria-invalid': true,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled',
    disabled: true,
  },
};
