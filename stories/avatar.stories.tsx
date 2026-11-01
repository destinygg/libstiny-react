import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "../src";
import alien from "./assets/profile-photo-alien.webp";
import dan from "./assets/profile-photo-dan.webp";
import doc from "./assets/profile-photo-doc.webp";
import mmmm from "./assets/profile-photo-mmmm.webp";
import steve from "./assets/profile-photo-steve.webp";
import temmie from "./assets/profile-photo-temmie.webp";
import troll from "./assets/profile-photo-troll.webp";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { size: "lg", src: troll },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg", "xl", "inline"],
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Without a photo, or when one fails to load, an Avatar shows buddy. */
export const Fallback: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="lg" />
      <Avatar size="lg" src="/does-not-exist.png" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <Avatar key={size} size={size} src={temmie} />
      ))}
    </div>
  ),
};

/** The profile photos destiny.gg users choose from. */
export const ProfilePhotos: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {[undefined, alien, mmmm, steve, temmie, troll, dan, doc].map((src) => (
        <Avatar key={src ?? "buddy"} size="xl" src={src} />
      ))}
    </div>
  ),
};

/** `size="inline"` sizes it to the text around it. */
export const Inline: Story = {
  render: () => (
    <p className="m-0 text-body-300 text-foreground-muted">
      Gifted by <Avatar size="inline" src={steve} />{" "}
      <span className="font-semibold text-foreground">Steve</span> to{" "}
      <Avatar size="inline" />{" "}
      <span className="font-semibold text-foreground">newbie</span>
    </p>
  ),
};
