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
      <SideNav.Item href="#" active>
        <UserIcon />
        Overview
      </SideNav.Item>
      <SideNav.Item href="#">
        <MessageIcon />
        Messages
      </SideNav.Item>
      <SideNav.Item href="#">
        <SettingsIcon />
        Settings
      </SideNav.Item>
    </SideNav.Root>
  ),
};

/** Categories collapse from their heading, and start open. */
export const Categories: Story = {
  render: () => (
    <SideNav.Root aria-label="Settings">
      <SideNav.Category>
        <SideNav.CategoryTrigger>
          <MessageIcon />
          Chat
        </SideNav.CategoryTrigger>
        <SideNav.CategoryPanel>
          <SideNav.Item href="#" active>
            Emotes
          </SideNav.Item>
          <SideNav.Item href="#">Filters</SideNav.Item>
          <SideNav.Item href="#">Highlights</SideNav.Item>
        </SideNav.CategoryPanel>
      </SideNav.Category>
      <SideNav.Category defaultOpen={false}>
        <SideNav.CategoryTrigger>
          <UserIcon />
          Account
        </SideNav.CategoryTrigger>
        <SideNav.CategoryPanel>
          <SideNav.Item href="#">Profile</SideNav.Item>
          <SideNav.Item href="#">Subscriptions</SideNav.Item>
          <SideNav.Item href="#">Connections</SideNav.Item>
        </SideNav.CategoryPanel>
      </SideNav.Category>
    </SideNav.Root>
  ),
};
