import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AlertDialog, Button } from "../src";

const meta = {
  title: "Components/AlertDialog",
  component: AlertDialog.Root,
} satisfies Meta<typeof AlertDialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <AlertDialog.Root {...args}>
      <AlertDialog.Trigger render={<Button intent="danger" />}>
        Ban user
      </AlertDialog.Trigger>
      <AlertDialog.Popup>
        <AlertDialog.Header>
          <AlertDialog.Title>Ban this user?</AlertDialog.Title>
          <AlertDialog.Description>
            They won't be able to chat until the ban ends.
          </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Actions>
          <AlertDialog.Close render={<Button intent="secondary" />}>
            Cancel
          </AlertDialog.Close>
          <AlertDialog.Close render={<Button intent="danger" />}>
            Ban
          </AlertDialog.Close>
        </AlertDialog.Actions>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  ),
};

function AsyncConfirm() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger render={<Button intent="danger" />}>
        Delete account
      </AlertDialog.Trigger>
      <AlertDialog.Popup>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete your account?</AlertDialog.Title>
          <AlertDialog.Description>
            This deletes your messages and subscriptions. It can't be undone.
          </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Actions>
          <AlertDialog.Close
            render={<Button intent="secondary" />}
            disabled={deleting}
          >
            Cancel
          </AlertDialog.Close>
          <Button
            intent="danger"
            loading={deleting}
            onClick={() => {
              setDeleting(true);
              setTimeout(() => {
                setDeleting(false);
                setOpen(false);
              }, 2000);
            }}
          >
            Delete
          </Button>
        </AlertDialog.Actions>
      </AlertDialog.Popup>
    </AlertDialog.Root>
  );
}

export const Async: Story = {
  name: "Waiting on the action",
  render: () => <AsyncConfirm />,
};
