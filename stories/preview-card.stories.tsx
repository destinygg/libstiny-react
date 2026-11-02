import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, Badge, PreviewCard } from "../src";
import steve from "./assets/profile-photo-steve.webp";

const meta = {
  title: "Components/PreviewCard",
  component: PreviewCard.Popup,
} satisfies Meta<typeof PreviewCard.Popup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover the username. The card repeats what the profile page shows. */
export const Default: Story = {
  render: () => (
    <p className="m-0 text-body-300 text-foreground-muted">
      Gifted by{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger
          href="#"
          className="font-semibold text-foreground underline-offset-4 hover:underline"
        >
          Steve
        </PreviewCard.Trigger>
        <PreviewCard.Popup>
          <div className="flex items-center gap-3">
            <Avatar size="lg" src={steve} />
            <div className="flex flex-col gap-1">
              <span className="text-body-300 font-semibold text-foreground">
                Steve
              </span>
              <Badge intent="accent" size="sm">
                Tier III
              </Badge>
            </div>
          </div>
          <p className="m-0">Subscribed for 14 months. Joined in 2019.</p>
        </PreviewCard.Popup>
      </PreviewCard.Root>
    </p>
  ),
};
