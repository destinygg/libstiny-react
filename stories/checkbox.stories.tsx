import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../src";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { disabled: false, indeterminate: false },
  render: (args) => (
    <label className="flex items-center gap-2 text-body-200 font-medium select-none has-data-disabled:text-foreground-subtle">
      <Checkbox {...args} />
      Remember me
    </label>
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
