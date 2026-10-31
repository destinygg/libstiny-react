import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Label } from "../src";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { disabled: false, indeterminate: false },
  render: (args) => (
    <Label>
      <Checkbox {...args} />
      Remember me
    </Label>
  ),
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};
