import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, Card } from "../src";

const meta = {
  title: "Components/Card",
  component: Card.Root,
  args: { prominent: false },
  render: (args) => (
    <Card.Root {...args} className="w-96">
      <Card.Header>
        <Card.Title>Weekly debate</Card.Title>
        <Card.Description>Every Sunday at 8pm</Card.Description>
      </Card.Header>
      <Card.Content>
        Pick a side, bring sources, and keep it civil. Winners get a flair for
        the week.
      </Card.Content>
      <Card.Footer>
        <Badge intent="success">Open</Badge>
        <Badge intent="neutral">12 joined</Badge>
      </Card.Footer>
      <Card.Footer className="justify-end">
        <Button intent="secondary">Details</Button>
        <Button>Join</Button>
      </Card.Footer>
    </Card.Root>
  ),
} satisfies Meta<typeof Card.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Prominent: Story = {
  args: { prominent: true },
};

/** A card that's a link as a whole, with hover and focus styles. */
export const Interactive: Story = {
  render: () => (
    <div className="grid w-[40rem] grid-cols-2 gap-4">
      <Card.Root interactive render={<a href="#" />}>
        <Card.Header>
          <Card.Title>Debate VOD</Card.Title>
          <Card.Description>3 hours · Yesterday</Card.Description>
        </Card.Header>
      </Card.Root>
      <Card.Root interactive prominent render={<a href="#" />}>
        <Card.Header>
          <Card.Title>Live now</Card.Title>
          <Card.Description>Started 20 minutes ago</Card.Description>
        </Card.Header>
      </Card.Root>
    </div>
  ),
};
