import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, Fieldset, Label, Radio, RadioGroup } from "../src";

const meta = {
  title: "Components/Radio",
  component: RadioGroup,
  args: { disabled: false, defaultValue: "md" },
  render: (args) => (
    <RadioGroup aria-label="Size" {...args}>
      <Label>
        <Radio value="sm" />
        Small
      </Label>
      <Label>
        <Radio value="md" />
        Medium
      </Label>
      <Label>
        <Radio value="lg" />
        Large
      </Label>
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

/** A Fieldset legend names the group, and the Field submits its value. */
export const InAForm: Story = {
  render: () => (
    <Field.Root name="notifications">
      <Fieldset.Root render={<RadioGroup defaultValue="mentions" />}>
        <Fieldset.Legend>Notify me about</Fieldset.Legend>
        <Field.Item>
          <Field.Label>
            <Radio value="all" />
            All messages
          </Field.Label>
        </Field.Item>
        <Field.Item>
          <Field.Label>
            <Radio value="mentions" />
            Mentions only
          </Field.Label>
          <Field.Description>
            When someone writes your name in chat.
          </Field.Description>
        </Field.Item>
        <Field.Item disabled>
          <Field.Label>
            <Radio value="none" />
            Nothing
          </Field.Label>
        </Field.Item>
      </Fieldset.Root>
    </Field.Root>
  ),
};
