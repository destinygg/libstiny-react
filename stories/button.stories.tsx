import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../src";
import { PlusIcon, TrashIcon } from "./icons";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Button" },
  argTypes: {
    intent: {
      control: "inline-radio",
      options: ["primary", "secondary", "tertiary", "danger"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Intents: Story = {
  render: (args) => (
    <div className="flex gap-4">
      <Button {...args} intent="primary">
        Primary
      </Button>
      <Button {...args} intent="secondary">
        Secondary
      </Button>
      <Button {...args} intent="tertiary">
        Tertiary
      </Button>
      <Button {...args} intent="danger">
        Danger
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} size="sm">
        <PlusIcon />
        Small
      </Button>
      <Button {...args} size="md">
        <PlusIcon />
        Default
      </Button>
      <Button {...args} size="lg">
        <PlusIcon />
        Large
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} iconOnly size="sm" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button {...args} iconOnly aria-label="Add">
        <PlusIcon />
      </Button>
      <Button {...args} iconOnly intent="danger" size="lg" aria-label="Delete">
        <TrashIcon />
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: function Render(args) {
    const [loading, setLoading] = useState(false);
    return (
      <div className="flex items-center gap-4">
        <Button
          {...args}
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 2000);
          }}
        >
          Save changes
        </Button>
        <Button {...args} intent="secondary" loading>
          Secondary
        </Button>
        <Button {...args} intent="danger" size="sm" loading>
          <TrashIcon />
          Delete
        </Button>
        <Button {...args} iconOnly loading aria-label="Add">
          <PlusIcon />
        </Button>
      </div>
    );
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const AsLink: Story = {
  name: "As a link",
  args: {
    intent: "secondary",
    nativeButton: false,
    render: <a href="#" />,
    children: "Go somewhere",
  },
};

/**
 * `iconOnly="mobile"` shows just the icon below 640px, keeping the text as
 * the name. Narrow the preview to see it.
 */
export const IconOnlyOnMobile: Story = {
  render: () => (
    <Button iconOnly="mobile">
      <PlusIcon />
      New todo
    </Button>
  ),
};
