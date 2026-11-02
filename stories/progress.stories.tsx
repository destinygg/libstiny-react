import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "../src";

const meta = {
  title: "Components/Progress",
  component: Progress.Root,
  args: { value: 40 },
  argTypes: { value: { control: { type: "range", min: 0, max: 100 } } },
  decorators: [(Story) => <div className="w-96">{Story()}</div>],
  render: (args) => (
    <Progress.Root {...args}>
      <Progress.Label>Uploading emote</Progress.Label>
      <Progress.Value />
      <Progress.Track />
    </Progress.Root>
  ),
} satisfies Meta<typeof Progress.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Complete: Story = { args: { value: 100 } };

/** With `value={null}`, a bar slides along the track. */
export const Indeterminate: Story = { args: { value: null } };
