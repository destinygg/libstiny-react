import type { Meta, StoryObj } from "@storybook/react-vite";
import { Menu, Textarea, Toolbar } from "../src";
import {
  BoldIcon,
  ChevronDownIcon,
  ItalicIcon,
  LinkIcon,
  TrashIcon,
} from "./icons";

const meta = {
  title: "Components/Toolbar",
  component: Toolbar.Root,
} satisfies Meta<typeof Toolbar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Tab into the bar once, then use the arrow keys. */
export const Default: Story = {
  render: () => (
    <div className="flex w-[30rem] flex-col gap-2">
      <Toolbar.Root aria-label="Formatting">
        <Toolbar.Group aria-label="Style">
          <Toolbar.Button iconOnly aria-label="Bold">
            <BoldIcon />
          </Toolbar.Button>
          <Toolbar.Button iconOnly aria-label="Italic">
            <ItalicIcon />
          </Toolbar.Button>
          <Toolbar.Button iconOnly aria-label="Link" disabled>
            <LinkIcon />
          </Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Menu.Root>
          <Menu.Trigger render={<Toolbar.Button />}>
            Emotes
            <ChevronDownIcon />
          </Menu.Trigger>
          <Menu.Popup>
            <Menu.Item>PepeLaugh</Menu.Item>
            <Menu.Item>OMEGALUL</Menu.Item>
          </Menu.Popup>
        </Menu.Root>
        <Toolbar.Separator />
        <Toolbar.Button iconOnly aria-label="Clear">
          <TrashIcon />
        </Toolbar.Button>
      </Toolbar.Root>
      <Textarea aria-label="Message" placeholder="Write a message" />
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Toolbar.Root aria-label="Formatting" orientation="vertical">
      <Toolbar.Button iconOnly aria-label="Bold">
        <BoldIcon />
      </Toolbar.Button>
      <Toolbar.Button iconOnly aria-label="Italic">
        <ItalicIcon />
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button iconOnly aria-label="Clear">
        <TrashIcon />
      </Toolbar.Button>
    </Toolbar.Root>
  ),
};
