import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toggle, ToggleGroup } from "../src";
import { BoldIcon, ItalicIcon, LinkIcon } from "./icons";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  args: { size: "md", disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Toggle {...args} iconOnly aria-label="Bold" defaultPressed>
      <BoldIcon />
    </Toggle>
  ),
};

export const WithText: Story = {
  render: (args) => <Toggle {...args}>Show timestamps</Toggle>,
};

/** Several can be pressed with `multiple`; otherwise one at a time. */
export const Group: Story = {
  render: (args) => (
    <ToggleGroup aria-label="Style" multiple defaultValue={["bold"]}>
      <Toggle {...args} value="bold" iconOnly aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle {...args} value="italic" iconOnly aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle {...args} value="link" iconOnly aria-label="Link">
        <LinkIcon />
      </Toggle>
    </ToggleGroup>
  ),
};
