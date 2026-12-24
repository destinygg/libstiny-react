import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "../src";

const meta = {
  title: "Components/Stepper",
  component: Stepper.Root,
  decorators: [(Story) => <div className="w-[36rem]">{Story()}</div>],
} satisfies Meta<typeof Stepper.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stepper.Root aria-label="Submit a design">
      <Stepper.Step status="complete">Upload</Stepper.Step>
      <Stepper.Step status="current">Details</Stepper.Step>
      <Stepper.Step>Review</Stepper.Step>
      <Stepper.Step>Submit</Stepper.Step>
    </Stepper.Root>
  ),
};

/**
 * Below 28rem of its own width, it shows just the bars and a line for the
 * current step. Screen readers still get every step.
 */
export const Narrow: Story = {
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
  render: Default.render,
};
