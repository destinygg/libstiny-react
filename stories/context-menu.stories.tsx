import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, ContextMenu, Kbd, Menu } from "../src";
import troll from "./assets/profile-photo-troll.webp";

const meta = {
  title: "Components/ContextMenu",
  component: ContextMenu.Popup,
} satisfies Meta<typeof ContextMenu.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Right-click the message, or long-press on touch. */
export const Default: Story = {
  render: () => (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="flex w-96 items-start gap-3 rounded-md p-3 hover:bg-neutral-2 data-popup-open:bg-neutral-2">
        <Avatar src={troll} />
        <p className="m-0 text-body-200 text-foreground-muted">
          <span className="font-semibold text-foreground">Troll</span> that take
          was absolutely wild
        </p>
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <Menu.Item>
          Mention
          <Kbd className="ml-auto">M</Kbd>
        </Menu.Item>
        <Menu.Item>
          Copy message
          <Kbd className="ml-auto">⌘C</Kbd>
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item>Ignore user</Menu.Item>
        <Menu.Item intent="danger">Ban</Menu.Item>
      </ContextMenu.Popup>
    </ContextMenu.Root>
  ),
};
