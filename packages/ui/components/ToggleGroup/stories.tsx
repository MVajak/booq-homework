import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ToggleGroup, ToggleGroupItem } from './';

const meta = {
  component: ToggleGroup,
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const INDUSTRIES = ['All', 'Logistics', 'Manufacturing', 'Software', 'Healthcare'];

export const IndustryFilter: Story = {
  render: () => {
    const [value, setValue] = useState('All');
    return (
      <ToggleGroup type="single" value={value} onValueChange={(v) => v && setValue(v)}>
        {INDUSTRIES.map((industry) => (
          <ToggleGroupItem key={industry} value={industry}>
            {industry}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    );
  },
};

export const GlassAnimated: Story = {
  render: () => {
    const [value, setValue] = useState('All');
    return (
      <ToggleGroup type="single" variant="glass" animated value={value} onValueChange={(v) => v && setValue(v)}>
        {INDUSTRIES.slice(0, 3).map((industry) => (
          <ToggleGroupItem key={industry} value={industry}>
            {industry}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    );
  },
};
