import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'sonner';

import { Button } from '../Button';
import { Toaster } from './';

const meta = {
  component: Toaster,
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={() => toast('Member added')}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success('Member added')}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Couldn't load projects")}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast('Saved', { description: 'Your changes were saved.' })}>
        With description
      </Button>
      <Toaster />
    </div>
  ),
};
