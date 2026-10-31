import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "../src";

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  render: (args) => (
    <label className="flex items-center gap-3 text-body-300 font-medium select-none">
      <Switch {...args} />
      Show timestamps
    </label>
  ),
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Small: Story = {
  args: { size: "sm", defaultChecked: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
