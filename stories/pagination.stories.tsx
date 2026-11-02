import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination } from "../src";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 5, pageCount: 20 },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pages as buttons, with `onPageChange`. */
export const Default: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
};

/** Pages as links, with `getHref`. */
export const Links: Story = {
  args: { getHref: (page) => `#page-${page}` },
};

export const FewPages: Story = {
  args: { page: 2, pageCount: 4, getHref: (page) => `#page-${page}` },
};
