import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Toolbar, Tooltip } from "../src";
import { BoldIcon, ItalicIcon, LinkIcon, PlusIcon } from "./icons";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip.Popup,
} satisfies Meta<typeof Tooltip.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The trigger keeps an `aria-label` matching the tooltip. */
export const Default: Story = {
  render: () => (
    <Tooltip.Root>
      <Tooltip.Trigger
        render={<Button intent="secondary" iconOnly aria-label="New todo" />}
      >
        <PlusIcon />
      </Tooltip.Trigger>
      <Tooltip.Popup>New todo</Tooltip.Popup>
    </Tooltip.Root>
  ),
};

/** In a Provider, moving along the bar opens each one straight away. */
export const InAToolbar: Story = {
  render: () => (
    <Tooltip.Provider>
      <Toolbar.Root aria-label="Formatting">
        {[
          { label: "Bold", icon: <BoldIcon /> },
          { label: "Italic", icon: <ItalicIcon /> },
          { label: "Link", icon: <LinkIcon /> },
        ].map(({ label, icon }) => (
          <Tooltip.Root key={label}>
            <Tooltip.Trigger
              render={<Toolbar.Button iconOnly aria-label={label} />}
            >
              {icon}
            </Tooltip.Trigger>
            <Tooltip.Popup side="bottom">{label}</Tooltip.Popup>
          </Tooltip.Root>
        ))}
      </Toolbar.Root>
    </Tooltip.Provider>
  ),
};
