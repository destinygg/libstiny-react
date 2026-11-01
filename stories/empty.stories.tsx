import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Empty } from "../src";
import { MessageIcon, SearchIcon } from "./icons";

const meta = {
  title: "Components/Empty",
  component: Empty.Root,
} satisfies Meta<typeof Empty.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Empty.Root>
      <Empty.Icon>
        <MessageIcon />
      </Empty.Icon>
      <Empty.Title>No mentions yet</Empty.Title>
      <Empty.Description>
        When someone writes your name in chat, it shows up here.
      </Empty.Description>
      <Empty.Action>
        <Button intent="secondary" size="sm">
          Open chat
        </Button>
      </Empty.Action>
    </Empty.Root>
  ),
};

/** `fill` takes the spare height of a flex parent and centers in it. */
export const Fill: Story = {
  render: () => (
    <div className="flex h-96 w-[30rem] flex-col rounded-xl border border-border bg-surface">
      <Empty.Root fill>
        <Empty.Icon>
          <SearchIcon />
        </Empty.Icon>
        <Empty.Title>No results</Empty.Title>
        <Empty.Description>Try a shorter search.</Empty.Description>
      </Empty.Root>
    </div>
  ),
};
