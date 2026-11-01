import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Popover } from "../src";

const meta = {
  title: "Components/Popover",
  component: Popover.Popup,
  args: { side: "bottom", arrow: true },
  argTypes: {
    side: {
      control: "inline-radio",
      options: ["top", "bottom", "left", "right"],
    },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
  },
  render: (args) => (
    <Popover.Root>
      <Popover.Trigger render={<Button intent="secondary" />}>
        What's this?
      </Popover.Trigger>
      <Popover.Popup {...args}>
        <Popover.Title>Subscriber flair</Popover.Title>
        <Popover.Description>
          Shown next to your name in chat for as long as you're subscribed.
        </Popover.Description>
        <Popover.CloseButton />
      </Popover.Popup>
    </Popover.Root>
  ),
} satisfies Meta<typeof Popover.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sides: Story = {
  render: () => (
    // A compass, so each popover opens into empty space.
    <div className="grid grid-cols-3 place-items-center gap-x-48 gap-y-32 p-16">
      {(
        [
          ["top", "col-start-2"],
          ["left", "col-start-1"],
          ["right", "col-start-3"],
          ["bottom", "col-start-2"],
        ] as const
      ).map(([side, column]) => (
        <div key={side} className={column}>
          <Popover.Root defaultOpen>
            <Popover.Trigger render={<Button intent="secondary" />}>
              {side}
            </Popover.Trigger>
            <Popover.Popup side={side} className="w-36">
              <Popover.Description>Opens on the {side}.</Popover.Description>
            </Popover.Popup>
          </Popover.Root>
        </div>
      ))}
    </div>
  ),
};

export const WithoutArrow: Story = { args: { arrow: false } };

export const Flip: Story = {
  name: "Flips when there's no room",
  decorators: [
    (Story) => (
      <div className="flex h-[90vh] items-end">
        <Story />
      </div>
    ),
  ],
};
