import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slider } from "../src";

const meta = {
  title: "Components/Slider",
  component: Slider.Root,
  args: { disabled: false },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof Slider.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Slider.Root {...args} defaultValue={60}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      <Slider.Control />
    </Slider.Root>
  ),
};

/** Two Thumbs pick a range. */
export const Range: Story = {
  render: (args) => (
    <Slider.Root
      {...args}
      defaultValue={[5, 50]}
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
    >
      <Slider.Label>Donation</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Thumb index={0} aria-label="Minimum" />
        <Slider.Thumb index={1} aria-label="Maximum" />
      </Slider.Control>
    </Slider.Root>
  ),
};
