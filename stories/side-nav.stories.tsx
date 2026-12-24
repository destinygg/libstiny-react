import type { Meta, StoryObj } from "@storybook/react-vite";
import { SideNav } from "../src";
import { MessageIcon, SettingsIcon, UserIcon } from "./icons";

const meta = {
  title: "Components/SideNav",
  component: SideNav.Root,
  decorators: [(Story) => <div className="w-60">{Story()}</div>],
} satisfies Meta<typeof SideNav.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <SideNav.Root aria-label="Account">
      <SideNav.Item href="#" active icon={<UserIcon />}>
        Overview
      </SideNav.Item>
      <SideNav.Item href="#" icon={<MessageIcon />}>
        Messages
      </SideNav.Item>
      <SideNav.Item href="#" icon={<SettingsIcon />}>
        Settings
      </SideNav.Item>
    </SideNav.Root>
  ),
};

/**
 * Groups are flat sections under a label, always open. Items without
 * an `icon` get a small circle, so their labels still line up.
 */
export const Groups: Story = {
  render: () => (
    <SideNav.Root aria-label="Settings">
      <SideNav.Group>
        <SideNav.GroupLabel>Chat</SideNav.GroupLabel>
        <SideNav.Item href="#" active>
          Emotes
        </SideNav.Item>
        <SideNav.Item href="#">Filters</SideNav.Item>
        <SideNav.Item href="#">Highlights</SideNav.Item>
      </SideNav.Group>
      <SideNav.Group>
        <SideNav.GroupLabel>Account</SideNav.GroupLabel>
        <SideNav.Item href="#">Profile</SideNav.Item>
        <SideNav.Item href="#">Subscriptions</SideNav.Item>
        <SideNav.Item href="#">Connections</SideNav.Item>
      </SideNav.Group>
    </SideNav.Root>
  ),
};
