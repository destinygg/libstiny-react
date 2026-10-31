import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Field, Input, Switch } from "../src";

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

export const WithControls: Story = {
  name: "Checkbox and Switch",
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Field.Root {...args}>
        <Field.Label>
          <Checkbox />
          Email me about new streams
        </Field.Label>
      </Field.Root>
      <Field.Root {...args}>
        <Field.Label>
          <Switch size="sm" />
          Show timestamps
        </Field.Label>
      </Field.Root>
    </div>
  ),
};
