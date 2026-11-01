import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb } from "../src";
import { ArrowLeftIcon } from "./icons";

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb.Root,
} satisfies Meta<typeof Breadcrumb.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A single step back, with an arrow. */
export const Default: Story = {
  render: () => (
    <Breadcrumb.Root>
      <Breadcrumb.Link href="#">
        <ArrowLeftIcon />
        Back to Auction
      </Breadcrumb.Link>
      <Breadcrumb.Current>Submit a Design</Breadcrumb.Current>
    </Breadcrumb.Root>
  ),
};

export const Nested: Story = {
  render: () => (
    <Breadcrumb.Root>
      <Breadcrumb.Link href="#">
        <ArrowLeftIcon />
        Auction
      </Breadcrumb.Link>
      <Breadcrumb.Link href="#">History</Breadcrumb.Link>
      <Breadcrumb.Current>Design #42</Breadcrumb.Current>
    </Breadcrumb.Root>
  ),
};
