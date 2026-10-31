import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "../src";

const meta = {
  title: "Components/Tabs",
  component: Tabs.Root,
  args: { defaultValue: "chat", orientation: "horizontal" },
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
  },
  render: (args) => (
    <Tabs.Root {...args} className="w-[28rem] gap-4">
      <Tabs.List>
        <Tabs.Tab value="chat">Chat</Tabs.Tab>
        <Tabs.Tab value="emotes">Emotes</Tabs.Tab>
        <Tabs.Tab value="moderation">Moderation</Tabs.Tab>
        <Tabs.Tab value="billing" disabled>
          Billing
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="chat">Chat settings.</Tabs.Panel>
      <Tabs.Panel value="emotes">Emote settings.</Tabs.Panel>
      <Tabs.Panel value="moderation">Moderation settings.</Tabs.Panel>
    </Tabs.Root>
  ),
} satisfies Meta<typeof Tabs.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

export const Overflowing: Story = {
  name: "More tabs than fit",
  render: (args) => (
    <Tabs.Root {...args} className="w-72 gap-4">
      <Tabs.List>
        {["Chat", "Emotes", "Moderation", "Subscriptions", "Billing"].map(
          (name) => (
            <Tabs.Tab key={name} value={name.toLowerCase()}>
              {name}
            </Tabs.Tab>
          ),
        )}
      </Tabs.List>
      <Tabs.Panel value="chat">Scroll the tabs sideways.</Tabs.Panel>
    </Tabs.Root>
  ),
};
