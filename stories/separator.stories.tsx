import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, Separator } from "../src";

const meta = {
  title: "Components/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card.Root className="w-96 gap-0">
      <p className="m-0 text-body-200 text-foreground-muted">
        Chat flair shows next to your name in chat.
      </p>
      <Separator {...args} className="my-4" />
      <p className="m-0 text-body-200 text-foreground-muted">
        Subscribers can pick one flair at a time.
      </p>
    </Card.Root>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="flex items-center gap-3 text-body-200 text-foreground-muted">
      <a href="#profile" className="text-inherit no-underline">
        Profile
      </a>
      <Separator {...args} />
      <a href="#settings" className="text-inherit no-underline">
        Settings
      </a>
      <Separator {...args} />
      <a href="#log-out" className="text-inherit no-underline">
        Log out
      </a>
    </div>
  ),
};
