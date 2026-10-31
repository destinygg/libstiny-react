import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Badge" },
  argTypes: {
    intent: {
      control: "inline-radio",
      options: ["primary", "accent", "success", "danger", "neutral"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Intents: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge intent="primary">Primary</Badge>
      <Badge intent="accent">Accent</Badge>
      <Badge intent="success">Success</Badge>
      <Badge intent="danger">Danger</Badge>
      <Badge intent="neutral">Neutral</Badge>
    </div>
  ),
};
