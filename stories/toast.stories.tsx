import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, ToastProvider, useToastManager } from "../src";

const meta = {
  title: "Components/Toast",
  component: ToastProvider,
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function Types() {
  const toastManager = useToastManager();
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        intent="secondary"
        onClick={() =>
          toastManager.add({
            title: "Settings saved",
            description: "Your changes apply next time you open chat.",
          })
        }
      >
        Neutral
      </Button>
      <Button
        intent="secondary"
        onClick={() =>
          toastManager.add({
            type: "info",
            title: "Stream starting soon",
            description: "Destiny goes live in 5 minutes.",
          })
        }
      >
        Info
      </Button>
      <Button
        intent="secondary"
        onClick={() =>
          toastManager.add({
            type: "success",
            title: "Subscription renewed",
            description: "Thanks for supporting the stream.",
          })
        }
      >
        Success
      </Button>
      <Button
        intent="secondary"
        onClick={() =>
          toastManager.add({
            type: "error",
            title: "Couldn't send message",
            description: "You're sending messages too quickly.",
          })
        }
      >
        Error
      </Button>
    </div>
  );
}

/** Add a few to see them stack. Hover the stack to fan it out. */
export const Default: Story = {
  render: () => <Types />,
};

function Undo() {
  const toastManager = useToastManager();
  return (
    <Button
      intent="secondary"
      onClick={() => {
        const id = toastManager.add({
          title: "Message deleted",
          timeout: 8000,
          actionProps: {
            children: "Undo",
            onClick: () => toastManager.close(id),
          },
        });
      }}
    >
      Delete message
    </Button>
  );
}

export const WithAction: Story = {
  render: () => <Undo />,
};

function Upload() {
  const toastManager = useToastManager();
  return (
    <div className="flex gap-2">
      {[true, false].map((succeeds) => (
        <Button
          key={String(succeeds)}
          intent="secondary"
          onClick={() =>
            void toastManager
              .promise(
                new Promise((resolve, reject) =>
                  setTimeout(succeeds ? resolve : reject, 2000),
                ),
                {
                  loading: { title: "Uploading emote…" },
                  success: { title: "Emote uploaded" },
                  error: {
                    title: "Upload failed",
                    description: "The file is larger than 256 KB.",
                  },
                },
              )
              .catch(() => {})
          }
        >
          {succeeds ? "Upload" : "Upload (fails)"}
        </Button>
      ))}
    </div>
  );
}

/** `promise()` shows a spinner, then turns into a success or error toast. */
export const WithPromise: Story = {
  render: () => <Upload />,
};

/** `position="top-center"` keeps toasts clear of a chat input. */
export const TopCenter: Story = {
  decorators: [
    (Story) => (
      <ToastProvider position="top-center">
        <Story />
      </ToastProvider>
    ),
  ],
  render: () => <Types />,
};
