import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, Input } from "../src";

const meta = {
  title: "Components/Field",
  component: Field.Root,
  args: { disabled: false, invalid: false },
  render: (args) => (
    <Field.Root {...args} className="w-80">
      <Field.Label>Username</Field.Label>
      <Input placeholder="destiny" />
      <Field.Description>
        Shown next to your messages in chat.
      </Field.Description>
      <Field.Error match={args.invalid ? true : undefined}>
        That username is taken.
      </Field.Error>
    </Field.Root>
  ),
} satisfies Meta<typeof Field.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Invalid: Story = {
  args: { invalid: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const NativeValidation: Story = {
  name: "Native validation",
  render: () => (
    <Field.Root validationMode="onBlur" className="w-80">
      <Field.Label>Email</Field.Label>
      <Input type="email" required placeholder="you@example.com" />
      <Field.Error match="valueMissing">Enter your email.</Field.Error>
      <Field.Error match="typeMismatch">
        That isn't an email address.
      </Field.Error>
    </Field.Root>
  ),
};
