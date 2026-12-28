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

const adminPages = {
  Users: ["Accounts", "Bans", "Roles", "Flairs", "Gifts"],
  Chat: ["Moderation", "Emotes", "Filters", "Highlights", "Bots"],
  Money: ["Subscriptions", "Donations", "Payouts", "Refunds"],
  Site: ["Pages", "Navigation", "Settings", "Audit log"],
};

/**
 * `SideNav.Search` filters a long nav as you type, matching labels and
 * `keywords`: try "mute", which finds Moderation. Enter opens the first
 * match and Escape clears.
 */
export const Search: Story = {
  // Top-aligned like a real sidebar, so the box stays put as the list shrinks.
  parameters: { layout: "padded" },
  render: () => (
    <SideNav.Root aria-label="Admin">
      <SideNav.Search />
      {Object.entries(adminPages).map(([group, pages]) => (
        <SideNav.Group key={group}>
          <SideNav.GroupLabel>{group}</SideNav.GroupLabel>
          {pages.map((page) => (
            <SideNav.Item
              key={page}
              href="#"
              active={page === "Emotes"}
              keywords={page === "Moderation" ? ["ban", "mute"] : undefined}
            >
              {page}
            </SideNav.Item>
          ))}
        </SideNav.Group>
      ))}
    </SideNav.Root>
  ),
};
