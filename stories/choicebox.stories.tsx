import type { Meta, StoryObj } from "@storybook/react-vite";
import { Choicebox, RadioGroup } from "../src";

const meta = {
  title: "Components/Choicebox",
  component: Choicebox,
  args: {
    value: "tier1",
    title: "Tier I",
    description: "Emotes and a flair in chat",
  },
  render: () => (
    <RadioGroup
      aria-label="Subscription tier"
      defaultValue="tier2"
      className="grid w-[40rem] grid-cols-2"
    >
      <Choicebox
        value="tier1"
        title="Tier I"
        description="Emotes and a flair in chat"
      />
      <Choicebox
        value="tier2"
        title="Tier II"
        description="Everything in Tier I, plus a colored name"
      />
      <Choicebox
        value="tier3"
        title="Tier III"
        description="Everything in Tier II, plus priority in queues"
      />
      <Choicebox
        value="tier4"
        title="Tier IV"
        description="Not available right now"
        disabled
      />
    </RadioGroup>
  ),
} satisfies Meta<typeof Choicebox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Anything passed as children goes below the description. */
export const WithExtraContent: Story = {
  render: () => (
    <RadioGroup aria-label="Billing" defaultValue="monthly" className="w-80">
      <Choicebox value="monthly" title="Monthly" description="Cancel anytime">
        <span className="mt-2 text-display-100 font-semibold text-foreground">
          $5
        </span>
      </Choicebox>
      <Choicebox value="yearly" title="Yearly" description="Two months free">
        <span className="mt-2 text-display-100 font-semibold text-foreground">
          $50
        </span>
      </Choicebox>
    </RadioGroup>
  ),
};
