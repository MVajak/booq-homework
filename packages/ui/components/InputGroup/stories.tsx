import type { Meta, StoryObj } from '@storybook/react';
import { MailIcon, SearchIcon, XIcon } from 'lucide-react';

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from './';

const meta = {
  component: InputGroup,
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithInlineStartIcon: Story = {
  render: () => (
    <InputGroup className="max-w-xs">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <SearchIcon className="size-4" />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput type="search" placeholder="Search by project or client…" />
    </InputGroup>
  ),
};

export const WithInlineEndIcon: Story = {
  render: () => (
    <InputGroup className="max-w-xs">
      <InputGroupInput type="email" placeholder="name@company.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>
          <MailIcon className="size-4" />
        </InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithInlineEndButton: Story = {
  render: () => (
    <InputGroup className="max-w-xs">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <SearchIcon className="size-4" />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput type="search" defaultValue="Helios" placeholder="Search…" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Clear search">
          <XIcon className="size-4" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithError: Story = {
  render: () => (
    <InputGroup className="max-w-xs">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <MailIcon className="size-4" />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput type="email" placeholder="name@company.com" aria-invalid />
    </InputGroup>
  ),
};
