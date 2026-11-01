import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "../src";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A list row while it loads: an avatar, a name and a line of text. */
export const Default: Story = {
  render: () => (
    <div aria-busy className="flex w-80 flex-col gap-5">
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="w-1/3" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </div>
      ))}
    </div>
  ),
};
