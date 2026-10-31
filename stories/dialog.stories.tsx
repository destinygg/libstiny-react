import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Dialog, Field, Input } from "../src";

const meta = {
  title: "Components/Dialog",
  component: Dialog.Root,
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger render={<Button />}>Change username</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Header>
          <Dialog.Title>Change username</Dialog.Title>
          <Dialog.Description>
            You can change it once every 30 days.
          </Dialog.Description>
        </Dialog.Header>
        <Field.Root>
          <Field.Label>New username</Field.Label>
          <Input />
        </Field.Root>
        <Dialog.Actions>
          <Dialog.Close render={<Button intent="secondary" />}>
            Cancel
          </Dialog.Close>
          <Dialog.Close render={<Button />}>Save</Dialog.Close>
        </Dialog.Actions>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

export const WithCloseButton: Story = {
  name: "With a close button",
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger render={<Button intent="secondary" />}>
        Settings
      </Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Header>
          <Dialog.Title>
            Chat settings, with a title long enough to wrap before the button
          </Dialog.Title>
          <Dialog.Description>Changes save as you go.</Dialog.Description>
        </Dialog.Header>
        <Field.Root>
          <Field.Label>Flair</Field.Label>
          <Input />
        </Field.Root>
        <Dialog.CloseButton />
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

export const Small: Story = {
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger render={<Button intent="danger" />}>
        Delete message
      </Dialog.Trigger>
      <Dialog.Popup size="sm">
        <Dialog.Header>
          <Dialog.Title>Delete message?</Dialog.Title>
          <Dialog.Description>This can't be undone.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Actions>
          <Dialog.Close render={<Button intent="secondary" />}>
            Cancel
          </Dialog.Close>
          <Dialog.Close render={<Button intent="danger" />}>
            Delete
          </Dialog.Close>
        </Dialog.Actions>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

export const Tall: Story = {
  name: "Taller than the screen",
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger render={<Button intent="secondary" />}>
        Read the rules
      </Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Header>
          <Dialog.Title>Chat rules</Dialog.Title>
        </Dialog.Header>
        <ol className="m-0 flex flex-col gap-4 pl-5 text-body-300">
          {Array.from({ length: 30 }, (_, i) => (
            <li key={i}>Rule number {i + 1}. Be excellent to each other.</li>
          ))}
        </ol>
        <Dialog.Actions>
          <Dialog.Close render={<Button />}>Got it</Dialog.Close>
        </Dialog.Actions>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};
