import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, NumberField } from "../src";

const meta = {
  title: "Components/NumberField",
  component: NumberField,
  args: { size: "md", min: 1, max: 12, defaultValue: 1, disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  render: (args) => (
    <Field.Root className="w-48">
      <Field.Label>Months</Field.Label>
      <NumberField {...args} />
      <Field.Description>From 1 to 12.</Field.Description>
    </Field.Root>
  ),
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
