import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, Button } from "../src";
import { InfoIcon } from "./icons";

const meta = {
  title: "Components/Alert",
  component: Alert.Root,
  args: { intent: "neutral" },
  argTypes: {
    intent: {
      control: "inline-radio",
      options: ["neutral", "primary", "success", "danger"],
    },
  },
  decorators: [(Story) => <div className="w-[40rem]">{Story()}</div>],
  render: (args) => (
    <Alert.Root {...args}>
      <Alert.Content>
        <Alert.Title>Your subscription ends in 3 days</Alert.Title>
        <Alert.Description>
          Renew it to keep your flair and emotes.
        </Alert.Description>
      </Alert.Content>
      <Alert.Actions>
        <Button intent="secondary" size="sm">
          Renew
        </Button>
      </Alert.Actions>
    </Alert.Root>
  ),
} satisfies Meta<typeof Alert.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Intents: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["neutral", "primary", "success", "danger"] as const).map((intent) => (
        <Alert.Root key={intent} intent={intent}>
          <InfoIcon />
          <Alert.Content>
            <Alert.Title>Scheduled maintenance tonight</Alert.Title>
            <Alert.Description>
              Chat will be down from 2 to 3 AM UTC.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ))}
    </div>
  ),
};

/** `Alert.CloseButton` adds an ×; removing the banner is up to you. */
export const Dismissible: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true);
    return open ? (
      <Alert.Root intent="primary">
        <InfoIcon />
        <Alert.Content>
          <Alert.Title>New: gift subs to the whole chat</Alert.Title>
          <Alert.Description>Find it on the subscribe page.</Alert.Description>
        </Alert.Content>
        <Alert.CloseButton onClick={() => setOpen(false)} />
      </Alert.Root>
    ) : (
      <Button intent="secondary" onClick={() => setOpen(true)}>
        Show again
      </Button>
    );
  },
};
