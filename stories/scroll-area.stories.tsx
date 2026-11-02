import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, ScrollArea } from "../src";
import alien from "./assets/profile-photo-alien.webp";
import mmmm from "./assets/profile-photo-mmmm.webp";
import temmie from "./assets/profile-photo-temmie.webp";

const meta = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  args: { fade: true },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const people = [
  { name: "Alien", photo: alien },
  { name: "Mmmm", photo: mmmm },
  { name: "Temmie", photo: temmie },
];

/** Hover it to see the scrollbar. The edges fade while there's more. */
export const Chat: Story = {
  render: (args) => (
    <ScrollArea
      {...args}
      className="h-80 w-96 rounded-lg border border-border bg-surface"
      viewportProps={{ "aria-label": "Chat", tabIndex: 0 } as object}
    >
      <div className="flex flex-col gap-3 p-4">
        {Array.from({ length: 30 }, (_, i) => {
          const person = people[i % people.length]!;
          return (
            <div key={i} className="flex items-start gap-2">
              <Avatar size="sm" src={person.photo} />
              <p className="m-0 text-body-200 text-foreground-muted">
                <span className="font-semibold text-foreground">
                  {person.name}
                </span>{" "}
                message number {i + 1}
              </p>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  ),
};
