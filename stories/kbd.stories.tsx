import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd } from "../src";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "⌘K" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InText: Story = {
  render: () => (
    <p className="m-0 text-body-200 text-foreground-muted">
      Press <Kbd>Tab</Kbd> to complete an emote, or <Kbd>⌘</Kbd> <Kbd>K</Kbd> to
      search.
    </p>
  ),
};
