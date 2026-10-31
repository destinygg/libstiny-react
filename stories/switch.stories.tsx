import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label, Switch } from "../src";

const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  render: (args) => (
    <Label>
      <Switch {...args} />
      Show timestamps
    </Label>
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
