import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Menu } from "../src";
import {
  ChevronDownIcon,
  LogOutIcon,
  SettingsIcon,
  TrashIcon,
  UserIcon,
} from "./icons";

const meta = {
  title: "Components/Menu",
  component: Menu.Root,
} satisfies Meta<typeof Menu.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Menu.Root {...args}>
      <Menu.Trigger render={<Button intent="secondary" />}>
        Account <ChevronDownIcon />
      </Menu.Trigger>
      <Menu.Popup>
        <Menu.LinkItem href="#profile">
          <UserIcon /> Profile
        </Menu.LinkItem>
        <Menu.LinkItem href="#settings">
          <SettingsIcon /> Settings
        </Menu.LinkItem>
        <Menu.Item disabled>
          <TrashIcon /> Delete account
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item intent="danger">
          <LogOutIcon /> Sign out
        </Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  ),
};

function Options() {
  const [timestamps, setTimestamps] = useState(true);
  const [emotes, setEmotes] = useState(true);
  const [fontSize, setFontSize] = useState("md");
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button intent="secondary" />}>
        Chat options <ChevronDownIcon />
      </Menu.Trigger>
      <Menu.Popup>
        <Menu.Group>
          <Menu.GroupLabel>Show</Menu.GroupLabel>
          <Menu.CheckboxItem
            checked={timestamps}
            onCheckedChange={setTimestamps}
          >
            Timestamps
          </Menu.CheckboxItem>
          <Menu.CheckboxItem checked={emotes} onCheckedChange={setEmotes}>
            Emotes
          </Menu.CheckboxItem>
        </Menu.Group>
        <Menu.Separator />
        <Menu.RadioGroup value={fontSize} onValueChange={setFontSize}>
          <Menu.GroupLabel>Font size</Menu.GroupLabel>
          <Menu.RadioItem value="sm">Small</Menu.RadioItem>
          <Menu.RadioItem value="md">Medium</Menu.RadioItem>
          <Menu.RadioItem value="lg">Large</Menu.RadioItem>
        </Menu.RadioGroup>
      </Menu.Popup>
    </Menu.Root>
  );
}

export const CheckboxAndRadio: Story = {
  name: "Checkbox and radio items",
  render: () => <Options />,
};

export const Submenu: Story = {
  render: (args) => (
    <Menu.Root {...args}>
      <Menu.Trigger render={<Button intent="secondary" />}>
        Moderate <ChevronDownIcon />
      </Menu.Trigger>
      <Menu.Popup>
        <Menu.Item>Delete message</Menu.Item>
        <Menu.SubmenuRoot>
          <Menu.SubmenuTrigger>Mute for</Menu.SubmenuTrigger>
          <Menu.SubmenuPopup>
            <Menu.Item>10 minutes</Menu.Item>
            <Menu.Item>1 hour</Menu.Item>
            <Menu.Item>1 day</Menu.Item>
          </Menu.SubmenuPopup>
        </Menu.SubmenuRoot>
        <Menu.Separator />
        <Menu.Item intent="danger">Ban</Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  ),
};
