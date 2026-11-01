import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeader } from "../src";

const meta = {
  title: "Components/SectionHeader",
  component: SectionHeader,
  args: { children: "Upcoming streams", level: 2 },
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
