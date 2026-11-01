import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "../src";
import { ListIcon, TrophyIcon, UserIcon } from "./icons";

const meta = {
  title: "Components/SegmentedControl",
  component: SegmentedControl.Root,
  args: { defaultValue: "all", fullWidth: false, disabled: false },
  render: (args) => (
    <SegmentedControl.Root aria-label="Show" {...args}>
      <SegmentedControl.Item value="all">
        <ListIcon />
        All
      </SegmentedControl.Item>
      <SegmentedControl.Item value="mine">
        <UserIcon />
        Mine
      </SegmentedControl.Item>
      <SegmentedControl.Item value="winners" intent="accent">
        <TrophyIcon />
        Winners
      </SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
} satisfies Meta<typeof SegmentedControl.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An `accent` item reads in the brand color once chosen. */
export const AccentChosen: Story = {
  args: { defaultValue: "winners" },
};

export const TextOnly: Story = {
  render: (args) => (
    <SegmentedControl.Root aria-label="Period" {...args} defaultValue="week">
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
};

export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div className="w-[28rem]">{Story()}</div>],
};
