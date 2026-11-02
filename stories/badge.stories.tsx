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
    size: { control: "inline-radio", options: ["sm", "md"] },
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

export const Small: Story = {
  name: "Small, as a count",
  render: () => (
    <div className="flex items-center gap-6">
      <span className="flex items-center gap-2 text-body-200 font-medium">
        Notifications <Badge size="sm">3</Badge>
      </span>
      <span className="flex items-center gap-2 text-body-200 font-medium">
        Reports{" "}
        <Badge size="sm" intent="danger">
          128
        </Badge>
      </span>
      <Badge size="sm" intent="neutral">
        Beta
      </Badge>
    </div>
  ),
};

/** A dot before the text, for a status. */
export const Dot: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge intent="danger" dot>
        Live
      </Badge>
      <Badge intent="success" dot size="sm">
        Online
      </Badge>
      <Badge intent="neutral" dot>
        Offline
      </Badge>
    </div>
  ),
};
