import type { Meta, StoryObj } from '@storybook/react';

import { Button } from '../Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './';

const meta = {
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>A simple card with content.</CardContent>
    </Card>
  ),
};

export const WithHeader: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Add member</CardTitle>
        <CardDescription>Invite someone to this project.</CardDescription>
      </CardHeader>
      <CardContent>Form fields go here.</CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Add member</CardTitle>
        <CardDescription>Invite someone to this project.</CardDescription>
      </CardHeader>
      <CardContent>Form fields go here.</CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button size="sm">Add</Button>
      </CardFooter>
    </Card>
  ),
};
