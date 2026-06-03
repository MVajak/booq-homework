import type { Meta, StoryObj } from '@storybook/react';

import { Input } from '../Input';
import { Field, FieldDescription, FieldError, FieldLabel } from './';

const meta = {
  component: Field,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input id="name" placeholder="Full name" />
    </Field>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <FieldDescription>We'll only use this to invite the member.</FieldDescription>
      <Input id="email" type="email" placeholder="name@company.com" />
    </Field>
  ),
};

export const WithError: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="email-error">Email</FieldLabel>
      <Input id="email-error" type="email" placeholder="name@company.com" aria-invalid />
      <FieldError>Enter a valid email address</FieldError>
    </Field>
  ),
};

export const FormExample: Story = {
  render: () => (
    <form className="flex w-80 flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="form-name">Name</FieldLabel>
        <Input id="form-name" placeholder="Full name" />
      </Field>
      <Field>
        <FieldLabel htmlFor="form-email">Email</FieldLabel>
        <Input id="form-email" type="email" placeholder="name@company.com" aria-invalid />
        <FieldError>Email is required</FieldError>
      </Field>
    </form>
  ),
};
